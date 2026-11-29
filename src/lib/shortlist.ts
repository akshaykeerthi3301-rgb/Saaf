import { locationRank, type ScoreBreakdown } from '@/match/score'
import { HIGH_PRECISION_MIN } from '@/lib/score-bands'

/**
 * How /today arranges a candidate's scored roles: which are new, which section
 * each lands in, the order within a section, the "Within reach" filter, and how
 * many cards are rendered. Pure — no database, no request — so it is tested on
 * its own (src/lib/__tests__/shortlist.test.ts). Moved verbatim out of
 * src/app/(app)/today/page.tsx on 2026-09-23 (TASK-093), which had no tests.
 *
 * The reasoning for each rule stays in the page beside the copy it produces;
 * this file is the arithmetic.
 */

/** Badges "seen in the last 7 days" rather than tracking each user's actual
 *  last-visit timestamp — simpler, no write-on-every-page-load. */
export const NEW_WITHIN_DAYS = 7
/** A role the employer posted longer ago than this is never "new", whenever we first showed it. */
export const NEW_POSTED_WITHIN_DAYS = 14

/** How many cards of a section are rendered before the "show more" link.
 *
 *  NOT a limit on what the candidate can see — every role stays one click away
 *  and every bucket states its full count above the cards, so nothing is
 *  hidden. It is a limit on what we make them download to find out.
 *
 *  Measured on a real 229-role list: rendering all of it produced 4.27MB of
 *  HTML (1.8MB markup and 2.4MB of hydration data for the same tree a second
 *  time) and took 6.8s to render, against 0.3s for the query that fed it. The
 *  page was slow because of how much of it existed, not because of the
 *  database. 20 a bucket is roughly what a person scans before deciding to
 *  narrow their search instead of scrolling further.
 *
 *  ~~20 a bucket~~ 12 since 2026-11-30 (TASK-339): measured on production, the cards ARE the page — 40 cards at
 *  4–8 KB each, sent twice (markup + hydration data), made /today 645 KB. 12 a bucket (≤24 cards) keeps the first
 *  screen full on a phone and a laptop while roughly halving what is downloaded and rendered. */
export const CARDS_PER_BUCKET = 12

/**
 * How many more a "Show more" click adds. Replaced "Show all" on 2026-09-23:
 * rendering all 338 of one section was 6.3 MB of HTML (436 KB compressed) for
 * a phone to parse at once (docs/QA-AUDIT.md QA-02). Every role is still
 * reachable and the section's full count is still stated above its cards.
 */
export const SHOW_MORE_STEP = 24  // ~~40~~ 2026-11-30, with CARDS_PER_BUCKET (TASK-339)

/**
 * The columns a row needs to be arranged — deliberately not the whole
 * breakdown. /today reads these two standings for every scored role and the
 * full breakdown only for the cards it renders (src/lib/services/shortlist.ts).
 */
export type ArrangeableRow = {
  id: string
  role_id: string
  score: number | null
  score_breakdown: Pick<ScoreBreakdown, 'location' | 'experience'> | null
}

export type SectionKey = 'near' | 'far'

export type ArrangedSection<T> = {
  key: SectionKey
  /** Filtered and ordered — what the section's count reports. */
  rows: T[]
  /** Before the Within-reach filter, so the hidden count can be stated. */
  all: number
  /** What is actually rendered. */
  visible: T[]
}

export type ArrangeOptions = {
  onlyNew: boolean
  byNewest: boolean
  clearsOnly: boolean
  /** The section a "Show more" link expanded, if any. */
  show?: string
  /** How many of that section to render; parsed from the URL, so untrusted. */
  shown?: number
  /** role_id → the board's posting date. Read only for the Newest view. */
  postedAt?: Map<string, string>
  /** "Pay stated first": roles with a stated annual rupee figure lead, highest first; the rest follow by score. */
  byPay?: boolean
  payOf?: Map<string, number>
  /** "Company A–Z": by the employer's name as shown, then by score. */
  byCompany?: boolean
  companyOf?: Map<string, string>
  now?: number
}

/**
 * What the page may say about how many roles it holds for the candidate.
 *
 * ⚠️ 500 IS A CAP, AND IT USED TO BE PRINTED AS A TOTAL. The scorer takes the
 * 500 roles whose titles rank closest to the candidate's search and scores
 * those (src/lib/score-candidate.ts). Measured 2026-09-23: 6 of 9 profiles sit
 * exactly at 500, and the founder's search matches 5,368. "Showing 500 roles
 * matched" read as the whole market (docs/QA-AUDIT.md QA-06), against a
 * locked decision that no role is silently hidden.
 *
 * `matched` is null when the count was not available in time; the page then
 * says the list is capped without inventing a number.
 */
export type HoldingLine =
  | { kind: 'complete'; scored: number }
  | { kind: 'capped'; scored: number; matched: number; unscored: number }
  | { kind: 'capped-unknown'; scored: number }

export function holdingLine(scored: number, cap: number, matched: number | null): HoldingLine {
  if (scored < cap) return { kind: 'complete', scored }
  if (matched === null) return { kind: 'capped-unknown', scored }
  // The index moves between the nightly score and this render; a count that
  // no longer exceeds the list is not a cap worth announcing.
  if (matched <= scored) return { kind: 'complete', scored }
  return { kind: 'capped', scored, matched, unscored: matched - scored }
}

/** The experience standings "Within reach" keeps. The page's comment on the
 *  control says why `short` and `over` count. */
export function withinReach(r: ArrangeableRow): boolean {
  const e = r.score_breakdown?.experience
  return e === 'meets' || e === 'unstated' || e === 'short' || e === 'over'
}

/**
 * How many cards of a section to render. The default unless this section was
 * expanded; an expanded count is clamped so a hand-edited URL can neither
 * shrink the section below its default nor ask for more than exists.
 */
export function cardsToShow(key: SectionKey, total: number, opts: Pick<ArrangeOptions, 'show' | 'shown'>): number {
  if (opts.show !== key) return Math.min(CARDS_PER_BUCKET, total)
  const asked = Number.isFinite(opts.shown) ? Math.floor(opts.shown as number) : CARDS_PER_BUCKET + SHOW_MORE_STEP
  return Math.min(total, Math.max(CARDS_PER_BUCKET, asked))
}

export function arrangeShortlist<T extends ArrangeableRow>(
  rows: T[],
  firstShownAt: Map<string, string>,
  opts: ArrangeOptions,
) {
  const newCutoff = (opts.now ?? Date.now()) - NEW_WITHIN_DAYS * 86_400_000
  // ⚠️ "NEW" IS NEW TO YOU AND NOT AN OLD POSTING. Until 2026-10-08 it meant only "first shown to this candidate
  // within a week". Raising the ceiling from 500 to 3,000 matches made 1,779 roles "new" in one night (MEASURED on
  // the founder's feed), most of them months old — so a role the employer posted more than NEW_POSTED_WITHIN_DAYS
  // ago is not new however recently we began showing it. A role with no posting date keeps the old rule.
  const postedCutoff = (opts.now ?? Date.now()) - NEW_POSTED_WITHIN_DAYS * 86_400_000
  const isNew = (r: T) => {
    const shown = firstShownAt.get(r.role_id)
    if (!shown || new Date(shown).getTime() < newCutoff) return false
    const posted = opts.postedAt?.get(r.role_id)
    const at = posted ? Date.parse(posted) : NaN
    return Number.isNaN(at) || at >= postedCutoff
  }

  const newCount = rows.filter(isNew).length
  const visibleRows = opts.onlyNew ? rows.filter(isNew) : rows
  const strong = rows.filter((r) => (r.score ?? 0) >= HIGH_PRECISION_MIN).length

  const near = visibleRows.filter((r) => locationRank(r.score_breakdown) <= 1)
  const far = visibleRows.filter((r) => locationRank(r.score_breakdown) > 1)

  /**
   * ⚠️ "NEWEST" IS NEWEST POSTED, WHERE THE BOARD SAID WHEN. It sorted by when
   * the role was first shown to this candidate, which was the only date we had
   * — until the card started printing "Posted 2 years ago" (TASK-086), and a
   * two-year-old posting could head the Newest list (docs/QA-AUDIT.md QA-11).
   * Dated roles lead, newest first; roles whose board gave no date follow in
   * first-shown order, rather than being slotted among dated ones by a date
   * that means something else. Compared as instants, not strings: boards write
   * offsets differently.
   */
  const posted = (r: T) => {
    const iso = opts.postedAt?.get(r.role_id)
    const t = iso ? Date.parse(iso) : NaN
    return Number.isNaN(t) ? null : t
  }
  const newest = (a: T, b: T) => {
    const pa = posted(a)
    const pb = posted(b)
    if (pa !== null && pb !== null && pa !== pb) return pb - pa
    if (pa !== null && pb === null) return -1
    if (pa === null && pb !== null) return 1
    if (pa === null && pb === null) {
      const byShown = (firstShownAt.get(b.role_id) ?? '').localeCompare(firstShownAt.get(a.role_id) ?? '')
      if (byShown) return byShown
    }
    return (b.score ?? 0) - (a.score ?? 0)
  }
  const payOf = (r: T) => opts.payOf?.get(r.role_id) ?? -1
  const companyOf = (r: T) => (opts.companyOf?.get(r.role_id) ?? '').toLowerCase()
  const order = (list: T[]) =>
    [...list].sort((a, b) =>
      opts.byPay
        ? payOf(b) - payOf(a) || (b.score ?? 0) - (a.score ?? 0)
        : opts.byCompany
          ? (companyOf(a) || '\uffff').localeCompare(companyOf(b) || '\uffff') || (b.score ?? 0) - (a.score ?? 0)
          : opts.byNewest
        ? newest(a, b)
        : (b.score ?? 0) - (a.score ?? 0) ||
          locationRank(a.score_breakdown) - locationRank(b.score_breakdown) ||
          // Freshness, as the LAST tie-break only: of two roles the score cannot tell apart, the
          // more recently posted leads; one with no posting date follows. It never moves a role
          // past one with a higher score, so the order always agrees with the numbers on the cards.
          (posted(b) ?? 0) - (posted(a) ?? 0),
    )

  const section = (key: SectionKey, list: T[]): ArrangedSection<T> => {
    const ordered = order(opts.clearsOnly ? list.filter(withinReach) : list)
    return { key, rows: ordered, all: list.length, visible: ordered.slice(0, cardsToShow(key, ordered.length, opts)) }
  }

  return {
    isNew,
    newCount,
    visibleCount: visibleRows.length,
    strong,
    farCount: far.length,
    sections: [section('near', near), section('far', far)],
  }
}

/** The feed's quick-filter pills (2026-09-23). See /today for why there is no salary pill. */
export type QuickPills = { min80: boolean; fresh: boolean; remote: boolean; easy: boolean }

/**
 * Narrow the list by the pills that are on. Pure, so it is tested; `now` is a
 * parameter so "posted in the last 24 hours" is testable too. A role with no
 * posting date never passes the freshness pill — we cannot claim it is new.
 */
export function applyQuickPills<R extends Pick<ArrangeableRow, 'role_id' | 'score' | 'score_breakdown'>>(
  rows: R[],
  pills: QuickPills,
  lookups: { postedAt?: Map<string, string>; isEasy?: (roleId: string) => boolean },
  now: number = Date.now(),
): R[] {
  const dayAgo = now - 86_400_000
  return rows.filter((r) => {
    if (pills.min80 && (r.score ?? 0) < 80) return false
    if (pills.remote && r.score_breakdown?.location !== 'remote') return false
    if (pills.fresh) {
      const at = lookups.postedAt?.get(r.role_id)
      if (!at || Date.parse(at) < dayAgo) return false
    }
    if (pills.easy && !lookups.isEasy?.(r.role_id)) return false
    return true
  })
}

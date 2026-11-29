/**
 * The public job search (F-1202, TASK-202): what a stranger's query may become.
 *
 * ⚠️ THE QUERY NEVER REACHES THE DATABASE AS TYPED. It becomes up to five plain word-tokens made only
 * of letters, digits, `+` and `#` (so "c++", "c#" and "node.js" → "node js" survive), and each is
 * matched against the title and the employer. Nothing with a comma, a bracket, a quote or a percent
 * sign can survive, which is what makes it safe to place inside PostgREST's `or(...)` filter.
 *
 * ⚠️ THE LIST IS DELIBERATELY SHALLOW: 20 a page, three pages. The job pages are public by the
 * founder's decision (2026-09-25), but a search that could be paged without end would hand over the
 * whole index in a loop — the exact thing that decision weighed. Sixty results is enough for a person
 * and tedious for a scraper.
 */
export const PAGE_SIZE = 20
export const MAX_PAGE = 3
const MAX_TOKENS = 5

export function searchTokens(raw: unknown): string[] {
  if (typeof raw !== 'string') return []
  return raw.slice(0, 120).toLowerCase()
    .split(/[^\p{L}\p{N}+#]+/u)
    .map((t) => t.replace(/^[+#]+/, '').slice(0, 30))
    .filter((t) => t.length >= 2)
    .slice(0, MAX_TOKENS)
}

/**
 * One search word as a PostgREST `or()` clause: the TITLE must contain it as a whole word (a plural "s" allowed), the
 * employer's name may contain it anywhere. Substring matching made "product" find "Production …" — 7 of 20 results
 * for "product analyst" on 2026-11-29 (TASK-328). The boundary is "not a letter or digit" rather than Postgres's \m/\M
 * because a token may end in + or # ("c++", "c#"), which are not word characters. Tokens hold only letters, digits,
 * + and # (searchTokens), so escaping + is the only regex work; the value is double-quoted because the pattern holds
 * PostgREST's reserved ( ) , : characters.
 */
export function wordClause(token: string): string {
  const body = token.replace(/\+/g, '[+]')
  return `title.imatch."(^|[^[:alnum:]])${body}s?([^[:alnum:]]|$)",company_name.ilike.%${token}%`
}

/** 1-based page, clamped to what the list allows. */
export function cleanPage(raw: unknown): number {
  const n = Number.parseInt(typeof raw === 'string' ? raw : '', 10)
  return Number.isFinite(n) ? Math.min(Math.max(n, 1), MAX_PAGE) : 1
}

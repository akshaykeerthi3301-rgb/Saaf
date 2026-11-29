# Referral Outreach — feature spec

**Status: PARKED 2026-11-30 by founder direction** — "keep this aside … once we have enough
research and funding we will take this up." Nothing in this spec is built beyond what §3 marks
as existing. ROADMAP Phase 22 (TASK-332–342). Teardown notes on the outside product that
prompted it: `docs/happpy-map/00-PLAN.local.md` (gitignored).

**Unpark when all three hold:** (1) the teardown (TASK-333) has OBSERVED the competitor's
signed-in product, (2) funding covers Google app verification and, if D1 is yes, a contact-data
licence, (3) the founder has answered D1–D3 (§9).

---

## 1. Problem

Recruiters are buried in applications, many AI-written. An application read first by an ATS
filter mostly goes unanswered. A referral from someone inside the company skips that pile.

Candidates know this but rarely ask, because finding the right person, writing a note that
does not sound needy, remembering to follow up, and answering the recruiter's screening
questions is slow and awkward.

**And Jobinko currently works against it.** "Apply for me" (PROJECT-STATE Stage AI) submits
straight away. Most referral systems issue the referrer's own apply link; once the candidate is
already in the employer's ATS for that role, most referrers can no longer put them forward. So
applying first can cost the candidate the referral.

## 2. Goal and non-goals

**Goal:** for every job worth applying to, Jobinko shows who the candidate could ask, writes the
ask, reminds them to follow up, helps answer the reply, and holds the application until the
candidate decides whether to wait for a referral link.

**Non-goals (held on law and honesty, not taste — see CLAUDE.md, PROJECT-STATE Stage AI):**

| Not doing | Why |
|---|---|
| Scraping LinkedIn for people at a company | LinkedIn user agreement; *hiQ v. LinkedIn* |
| Guessing strangers' emails (first.last@company patterns) | DPDP Act 2023; unverifiable, lands as spam |
| Automated LinkedIn messages or connection requests | LinkedIn user agreement forbids automation; users' accounts get restricted |
| Sending anything without the candidate seeing it first | The candidate's name is on it |
| Inventing reply rates, "referrers contacted", interview counts | No-invented-numbers rule |

## 3. What already exists (MEASURED from the repo, 2026-11-30)

| Piece | Where | State |
|---|---|---|
| Candidate's own contacts, three sources (`linkedin` — no email kept; `google`/Outlook export and `manual` — email kept, owner-only) | `supabase/migrations/0043_connection_sources.sql`, `src/lib/contacts.ts`, `src/lib/linkedin-connections.ts`, `src/components/features/connections-import.tsx` | Live |
| "N connections" chip on a job card | `src/components/features/role-card.tsx:117` | Live |
| People at this company, in the job panel | `ConnectionsAt` in `src/components/features/job-panel.tsx:493` | Live |
| Outreach drafts for a scored role | `src/app/(app)/outreach/page.tsx` (`OutreachStudio`, `outreachTemplates`) | Live, templates per role, not per person |
| Profile facts for answers (notice, relocation, pay) | Profile fields; extension `api/extension/answer`, `library`, `profile` | Live for application forms |
| Reminder delivery channel | `src/app/api/cron/digest` | Live |
| "Apply for me" | `extension/autoapply.js` | Live, no referral check |

## 4. Users and the moment that matters

Primary: an Indian candidate with 2–10 years' experience applying to mid-size and large
employers, who has some contacts (LinkedIn export, phone/Google contacts) but does not use them.

**The moment:** the candidate opens a strong match and Jobinko says, *"Priya at this company is
in your contacts. Ask her for a referral before you apply — here's the note."*

## 5. User stories

| # | As a candidate I want… | So that… |
|---|---|---|
| U1 | to see who I know at a company on every job | I know whether a referral is possible |
| U2 | to add a person I found myself (name, role, email or LinkedIn URL) | Jobinko can help with people it can't find |
| U3 | a draft written for that person's role (peer, hiring manager, recruiter) | I don't stare at a blank page |
| U4 | to send it from my own Gmail in one click | it comes from me, not a tool |
| U5 | to be stopped before "Apply for me" when a referral is possible | I don't lose the referral |
| U6 | to track who I asked and what happened | nothing falls through |
| U7 | reminders to follow up on days and hours I choose, with the follow-up drafted | I follow up without nagging |
| U8 | a drafted answer when a recruiter asks notice period, relocation or CTC | I answer fast and consistently |
| U9 | my application marked "via referral from X" when I apply through their link | I know which referrals turned into applications |

## 6. Feature specification

IDs match the teardown plan and ROADMAP Phase 22.

### P1 — "Who can refer you" (TASK-334)

Extends the existing `ConnectionsAt` panel.

- **Sources, in order:** (a) the candidate's contacts at this employer (existing company-name
  matching, `src/lib/company-name.ts`); (b) a recruiter or "send your CV to" email **printed in
  the job post itself** — extracted at ingest, shown with "from the job post"; (c) "Add someone
  you know" → a `manual` contact row, with company prefilled.
- **Per person shown:** name, title (if the source has it), source label, and a person-type
  guess (peer / hiring manager / recruiter) from the title. The type is editable; never shown
  as fact.
- **Empty state:** "You don't have anyone at {company} in your contacts yet." with Import
  contacts and Add someone. Never "0 referrers found".
- **Measure from day one:** share of viewed strong matches with ≥1 person. This number decides D1.

### P2 — One draft per person (TASK-335)

- Three templates by person type: **peer** (referral ask, includes job link, asks for their
  referral link), **hiring manager** (short note on fit, no ask to bypass process), **recruiter**
  (intro + availability).
- Grounded only in the candidate's résumé, the job description and the person's name/title.
  The existing "every draft grounded, degrade to a template" rule applies — no invented
  achievements or metrics.
- Under ~120 words; résumé attachment suggested, not automatic.
- The candidate edits before any use. Edits are saved per person × job.

### E1 — "Ask for a referral first" (TASK-336), extension

- On a supported job page, if P1 has ≥1 person for that employer, a card appears **above**
  "Apply for me": name(s), "Draft a note", and "Apply anyway".
- Choosing "Draft a note" puts that job into a **Waiting for referral** state: "Apply for me"
  skips it until the candidate presses "Apply anyway" or marks the referral as declined.
- No timer auto-applies. The waiting job is listed in the tracker (P3) with "Apply now".

### E4 — Open in Gmail, no permission (TASK-337)

- "Open in Gmail" builds a Gmail compose URL (to, subject, body) from the P2 draft; the
  candidate presses Send in Gmail. Fallback `mailto:` for other mail apps.
- Clicking marks the person × job as **Asked (unconfirmed)** — we cannot see whether it was sent.
- No Google permission requested.

### P3 — Outreach tracker (TASK-338)

States: `drafted → asked → replied → referred → interview`, plus `declined` and `no_reply`.
The candidate moves states by hand ("They replied", "They referred me"). Lives as a tab beside
the applications board, reusing its card and 6-second Undo pattern (`application-board.tsx`).

### P4 — Follow-up schedule (TASK-339)

- Candidate setting: follow-up days (default Tue–Thu) and hour window (default 10:00–11:30 IST);
  first follow-up after N days (default 3), at most 2 follow-ups per person.
- Delivered as an in-app item plus a line in the existing digest email, with the follow-up
  already drafted and an "Open in Gmail" button.
- Stops automatically once the person is marked replied, declined or referred.

### P5 — Reply helper (TASK-340)

- Candidate pastes the recruiter's message. Jobinko finds the questions it can answer from the
  profile (notice period, relocation, current/expected CTC, work authorisation, availability)
  and drafts a reply, each fact labelled "from your profile".
- A question the profile can't answer is left as a visible blank: never guessed (same rule as
  the extension's answer library).

### E2 — Referral-link tag (TASK-341), extension

When the candidate opens an apply link from a P3 person (pasted into the tracker, or opened from
an email the candidate forwards), the extension records the application as "via referral from
X" and moves the P3 row to `referred`.

### Gated — only after the founder's decisions (TASK-342)

| ID | Feature | Gate |
|---|---|---|
| P6 | Send and follow up from the candidate's Gmail | D2. Google OAuth `gmail.send` is a *sensitive* scope (Google app verification). Reading replies needs a *restricted* scope (annual third-party security assessment). Send-only first |
| P7 | Find work emails of people the candidate doesn't know | D1. Licensed B2B data provider + legal opinion under the DPDP Act |
| E3 | LinkedIn helper: draft into the message box on a profile the candidate opened | D3. The candidate presses Send; no automated sending under any answer |

## 7. Data model (sketch — finalise at build time)

Every new table: RLS owner-only (`user_id = auth.uid()`) from day one, deleted with the account.

```
outreach_threads
  id, user_id, role_id → roles, contact_id → connections (nullable),
  contact_snapshot jsonb   -- name/title/email at time of asking
  person_type  text check in ('peer','hiring_manager','recruiter')
  status       text check in ('drafted','asked','replied','referred','interview','declined','no_reply')
  draft        text, followups_sent int default 0, next_followup_at timestamptz,
  referral_link text null, created_at, updated_at

outreach_settings            -- one row per user
  user_id pk, followup_days int[], window_start time, window_end time,
  first_followup_after_days int default 3, max_followups int default 2

roles.posted_contact_email   -- P1(b), extracted at ingest; null when the post prints none
```

Extension "Waiting for referral" state: stored server-side on `outreach_threads` (status
`drafted`/`asked` with no `referral_link`), read by `api/extension/*` so it survives reinstalls.
New extension route(s) follow the existing guard in `lib/extension-session.ts`.

Mutations are Server Actions in `src/app/actions/` with `getUser()` and a Zod schema;
reads go through `src/lib/services/` (invariants 2, 3, 5).

## 8. Success measures

| Measure | Why | Source |
|---|---|---|
| % of viewed strong matches with ≥1 person (P1) | Decides whether D1 is needed at all | `connections` × views |
| Asks per active user per week (E4 clicks) | Adoption | Event log |
| Reply rate (`replied` ÷ `asked`), by person type | Which template works | `outreach_threads` |
| Referred → interview rate | The outcome that matters | `outreach_threads` |
| Jobs held by E1 that later got a referral link | Proves the "ask first" rule earns its friction | `outreach_threads` |

All self-reported by the candidate until P6 exists; label them so on any screen.

## 9. Decisions only the founder can make

| # | Question | Recommendation |
|---|---|---|
| D1 | Buy strangers' work emails from a licensed data provider? | Not until P1's coverage is measured and a lawyer has advised under the DPDP Act |
| D2 | Send (and later read replies) from the candidate's Gmail? | Send-only, after E4 shows use; budget for Google verification |
| D3 | LinkedIn: drafts only, or automated? | Drafts only, candidate sends. Recommend never automating |
| D4 | Paid-plan placement (e.g. P4/P6 paid, P1/P2/E1/E4 free)? | Decide with `docs/PAID-PLAN.md` |

## 10. Build order when unparked

1. **No permissions, no new legal ground:** P1, P2, E1, E4.
2. **Then:** P3, P4, P5, E2.
3. **Only after D1–D3:** P6, P7, E3.

## 11. Open questions

- How reliably does the existing company-name matching map a contact's employer to a job's
  employer (subsidiaries, "Amazon Development Centre India" vs "Amazon")? Measure before P1 ships.
- How many ingested job posts print a contact email? Measure at ingest before building P1(b).
- Should E1 also trigger when the candidate has no contacts but the post prints a recruiter email?
- Where does the tracker live on phones (same narrow-screen problem as TASK-330/331)?

# 01 — /qa-only on https://jobinko.in (public pages)

**Run:** 2026-11-29, gstack v1.104.5 `/qa-only`, Full mode, report-only. Driver: gstack's own headless browser (`browse`), no cookies, signed out. Aside (the user's real signed-in browser) deliberately not used: the run rules forbid signing in or using real sessions.
**Branch/revision of repo at time of run:** `main` @ `1be7d29` (what is deployed per HANDOFF: `dpl_EYUbu8UuBRMJ4RsdupFJe4hd9hUr`).

## Verdict (plain English)

The public site is in good shape. Every public page we opened loaded, none showed an error in the browser's error log, no page scrolls sideways, and all 111 internal links we collected from the jobs, roles, blog and compare pages answer normally. Pages are fast (the sign-in page fully loaded in about 0.07 s from cache-warm). The problems are small: the job search treats "product" as also meaning "production", so about a third of "product analyst" results are factory/operations jobs; a mistyped job link says "This role has closed" instead of "not found"; and the landing page says "Log in" where every other page says "Sign in". Nothing here blocks a visitor. Signed-in screens were not tested (by rule).

## Charters (written before probing)

| # | Contract | Risk | Entry | Exit condition |
|---|---|---|---|---|
| C1 | Every public route returns 200, has a title + one h1, no console errors, no sideways scroll | Broken page after the makeover deploy | 13 routes in `src/app/(marketing)` + `/signin` | All visited |
| C2 | Protected routes send a signed-out visitor to sign-in, not an error | Leaks or crashes | `/today`, `/start`, `/r/x` | Redirect seen |
| C3 | Internal links from listing pages all resolve | Dead links hurt trust + SEO | `/jobs`, `/roles`, `/blog`, `/compare` | Every link status checked |
| C4 | Job search returns relevant results, handles empty/hostile input | Bad results, script injection | `/jobs?q=…&city=…` (URL only, no typing into forms) | 5 queries |
| C5 | Bad ids give a clear 404 | Confusing dead ends | `/jobs/<bad>`, `/roles/zzz`, `/nonexistent` | 404 + sane copy |
| C6 | `/audit` matches its data endpoint | Public "proof" page shows wrong numbers | `/audit`, `/api/audit/today` | Numbers equal |

## Findings

| Sev | What's wrong | Where | Evidence | Suggested fix |
|---|---|---|---|---|
| Medium | Search matches word **prefixes**: "product" also hits "Production …". 7 of 20 results for `product analyst` are Production roles; with `city=Pune`, 4 of 8 | `https://jobinko.in/jobs?q=product+analyst` | OBSERVED: titles listed, e.g. "Senior Specialist, Production Services Infrastructure Support Analyst", "Lidar Production Analyst" | Match whole words (or rank exact-word title hits above prefix hits). Check the search service in `src/lib/services/` for a prefix (`:*`) text query |
| Low | A malformed job id says **"This role has closed"** (status 404). The role never existed; "closed" is misleading | `/jobs/abc`, `/jobs/00000000-…` | OBSERVED: h1 "This role has closed", title "Role closed" | Show "closed" only when the id exists with a closed status; otherwise the normal not-found page |
| Low | Landing page header says **"Log in"**; every other public page says **"Sign in"** | `/` vs `/jobs`, `/tools/ats-checker`, job pages | OBSERVED in screenshots | Use one label. DESIGN.md / copy should decide which |
| Low | Generic page titles on two public pages: `/audit` and `/signin` both use the site default "Jobinko — AI career copilot for India" | `/audit`, `/signin` | OBSERVED: `document.title` | Give `/audit` its own title ("Index audit — what we read today") for search and sharing |
| Low | `/compare/ats-resume-checkers` has no structured data while the blog post and job pages do | `/compare/ats-resume-checkers` | OBSERVED: 0 `application/ld+json` blocks (blog post 1, job page 1) | Add Article schema like the blog. Optional |
| Low | Job detail shows raw employer data: location "hosur road bangalore," (lowercase, trailing comma) in the company box; the posting's "-" separated duties render as one long bullet | `/jobs/0b377dca-2caf-4f4a-8deb-837a397fe745` | OBSERVED in screenshot | Tidy location strings at display time; split inline " - " lists into bullets |
| Low | `?page=9999` returns a normal full list rather than an "end of results" state | `/jobs?page=9999` | OBSERVED: 200 with roles | Clamp is fine; consider a "you've reached the end" line or 404 for out-of-range pages so search engines don't index duplicates |
| Info | `/audit/today` (named in the brief) is not a page; the page is `/audit`, its data is `/api/audit/today` | — | OBSERVED: numbers match exactly (36,293 roles, 1,735 boards, 36,284 / 22,541 / 18,398 / 1,379) | None |

### Passed (checked, nothing wrong)

- C1: 13 public routes + `/signin` + 404 page: all 200 (404 page returns 404), one h1 each, **0 console errors**, no sideways scroll at 1440 px. OBSERVED.
- C2: `/today`, `/start`, `/r/x` signed out → land on `/signin`. OBSERVED.
- C3: **111 of 111** internal links return 200. OBSERVED (status fetched per link).
- C4: empty result shows "No roles match that. Try fewer or simpler words."; `<script>` in the query is shown as text, nothing executed, no console error. OBSERVED.
- C5: `/roles/zzz`, `/nonexistent-xyz` → 404 with "We could not find that page". OBSERVED.
- C6: `/audit` numbers equal `/api/audit/today` (dated 2026-11-29, `stale:false`). OBSERVED.

## Not covered (limits)

- **Anything behind sign-in** (feed, résumé, tracker, extension) — by rule, no sign-in.
- **ATS checker results** — the upload/paste form was looked at, not submitted (rule: no forms on jobinko.in). Its layout renders; its output was not exercised.
- **Search was driven by URL parameters**, not by typing into the box, to avoid form submission.
- **Dark theme and phone width** — covered in `02-design-review.md`.
- Deviation from the skill: gstack's per-probe `exploration-NNN.json` checkpoint files and the 15-minute deadline tool were not used, because the run rules allow files only in this folder. Screenshots were kept outside the repo (session scratchpad).
- No test framework gap: the repo has Vitest; QA proposed tests below are not written.

## Proposed tests (not written)

- Search relevance: `q=product analyst` returns no title containing "Production" ahead of an exact "Product Analyst" title.
  Value: protects=search ranks whole-word title matches first; fails_when=prefix matching returns Production roles; why_new=no search ranking test found; seam=none; no_claim=live index contents
- Job page: unknown id renders not-found copy, closed id renders closed copy.
  Value: protects=honest dead-end copy; fails_when=any 404 says "closed"; why_new=none seen for this branch; seam=none; no_claim=none beyond protects

**Status: DONE_WITH_CONCERNS** — public surface healthy; signed-in surface and form results untested by rule.

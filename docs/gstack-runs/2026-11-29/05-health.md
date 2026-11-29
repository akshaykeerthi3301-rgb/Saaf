# 05 — /health on the Jobinko repo (read-only)

**Run:** 2026-11-29 ~22:40 IST, gstack `/health`, branch `main` @ `1be7d29`, Node v22.23.2. Nothing fixed, nothing installed, `CLAUDE.md` not touched.

## Verdict (plain English)

**The code itself is in good health: it builds type-clean, all 2,268 automated tests pass, and the linter reports no errors.** Two things outside "is the code tidy" need attention, and one is urgent. **(1) Two "critical" security warnings sit on libraries the live site uses**: the web framework (Next.js 16.3.8) and the error-reporting library (Sentry). Both have fixed versions available. The Next.js advisory names remote code execution through image handling and a way to overload the server through form actions. We have not proven the site is exposed, but upgrading is the safe move and is usually a small change. **(2) The "no database queries in pages" rule has slipped**: the rulebook allows 22 old exceptions and says "don't add a 23rd". There are now 25, across 17 files. Smaller: the records say the latest code is "not pushed", but GitHub already has it. GitLab is 131 commits behind.

## Dashboard

```
CODE HEALTH DASHBOARD
=====================
Project: jobmatch (Jobinko)   Branch: main   Date: 2026-11-29

Category      Tool              Score   Status      Duration   Details
----------    ----------------  -----   ---------   --------   -------
Type check    tsc --noEmit      10/10   CLEAN       5s         0 errors
Lint          eslint .           0/10   CRITICAL*   21s        exit 0; 0 errors, 46 warnings
Tests         vitest run        10/10   CLEAN       26s        2268/2268 passed, 180 files
Dead code     (knip)              —     SKIPPED     —          knip not installed / not in package.json
Shell lint    (shellcheck)        —     SKIPPED     —          shellcheck not on PATH (4 repo scripts *.sh)
GBrain        (gbrain)            —     SKIPPED     —          gbrain not installed

COMPOSITE SCORE: 7.4 / 10 — partial coverage (strict lint scoring)
                 10.0 / 10 if lint is scored on exit code alone
Coverage: 3/6 categories checked — typecheck, lint, test
Unavailable: deadcode (knip absent), shell (shellcheck absent), gbrain (absent)
Duration: 52s total
```

\* gstack's rubric scores lint by warning count (≥20 warnings → 0). ESLint exited 0 because every warning is a deliberate "warn" rule. 25 of the 46 are the known legacy database-access sites (CLAUDE.md invariant 3). Read the lint score as "21 real tidy-ups plus a rule that has drifted", not "broken".

`npm run typecheck` (which runs `next typegen` first and writes generated files) was **not** used. Plain `tsc --noEmit` was run instead to keep the run read-only.

## Findings

| Sev | What's wrong | Where | Evidence | Suggested fix |
|---|---|---|---|---|
| **High** | **Next.js 16.3.8 has two published advisories**, rated critical by npm: "Unauthenticated Remote Code Execution in Image Optimization API" and "Denial of Service in App Router using Server Actions". Fixed in `next@16.4.6` | `package.json` → `next` | OBSERVED: `npm audit --omit=dev` (critical, range 16.0.0-16.4.4). Exposure on jobinko.in is INFERRED, not tested; all 43 mutations are Server Actions, so the DoS item applies in principle | Upgrade `next` to ≥16.4.6 on a branch, run `npm test` + both benches + a production build, then deploy per RUNBOOK |
| **High** | **`@sentry/nextjs` advisory (critical): "Middleware Bypass when using Tunnel route"** | `package.json` → `@sentry/nextjs` (≤10.76.1) | OBSERVED (npm audit). The app uses its **own** tunnel route `/api/monitoring` (`sentry.client.config.ts:7`), not Sentry's `tunnelRoute` option, so exposure is INFERRED low | Upgrade with the Next.js bump; re-check `/api/monitoring` still forwards only to Saaf's own Sentry project |
| Medium | `zod` < 4.6.6 (high): memory exhaustion on oversized constrained collections. Zod guards every untrusted input (39 of 46 actions) | `package.json` → `zod` | OBSERVED (npm audit) | Bump `zod`; tests cover the schemas |
| Medium | **Database-access exceptions grew from 22 to 25** (17 files). CLAUDE.md: "Do not add a 23rd". New-looking sites include `api/extension/cover-letter`, `api/extension/library`, `auth/google`, `actions/report-refusal.ts`, `actions/tailor.ts` | `src/app/**`, rule `no-restricted-syntax` | OBSERVED: eslint output (25 warnings; the rule's own message says "24 call sites predate the rule — do not add a 25th") | Move the newest 3 into `src/lib/services/`; correct the counts in CLAUDE.md and `eslint.config.mjs` |
| Medium | Other moderate/low advisories: `dompurify`, `fast-uri`, `glob`, `minimatch`, Sentry bundler plugins (10 total: 2 critical, 1 high, 6 moderate, 1 low) | `package-lock.json` | OBSERVED (npm audit); a `dependabot/npm_and_yarn` branch exists on origin | `npm audit fix` (non-force) on a branch, then tests |
| Low | 21 unused-variable warnings, mostly in the browser extension and its test scripts; 3 in app code (`read-resume-file.ts`, `profile-personal.tsx`, `tailor-studio.tsx:43 resumeLabel`) | listed files | OBSERVED (eslint) | Remove the unused names |
| Low | **Records are stale about pushing.** HANDOFF (2026-11-10) says "not pushed — this computer holds the only copy of the last eight commits". `origin/main` (GitHub) equals local `main` (`1be7d29`, 0 commits ahead). `gitlab/main` is **131 commits behind** | `docs/HANDOFF.md` | OBSERVED: `git rev-list --count origin/main..main` = 0, `gitlab/main..main` = 131 (local remote-tracking refs; not fetched) | Correct HANDOFF; push GitLab if it is still meant to be the private mirror (founder) |
| Low | CLAUDE.md's measured counts are stale: 46 action files now (was 43), 38 call `getUser()` (was 35) | `CLAUDE.md` Architecture invariants | OBSERVED (`ls`, `grep -l`) | Re-measure and update, as CLAUDE.md itself asks |
| Info | **Zero `any` types** in `src/` and `ingest/` (the 4 grep hits are the English word in comments). Invariant 5 holds | — | OBSERVED | None |
| Info | Dead-code and shell-script checks could not run | — | Tools absent; installing was out of scope | Optional: `npx knip` and `brew install shellcheck` in a later session |

## Trend

First health check: no trend data yet. History was **not** written to `~/.gstack/projects/…/health-history.jsonl`, because the run rules limit writes to this folder.

## Skill questions and the choice made

- "Persist these tools to a `## Health Stack` section in CLAUDE.md?" → **C) Skip persistence** (editing CLAUDE.md is forbidden in this run).

**Status: DONE_WITH_CONCERNS** — 3 of 6 categories measured; dependency advisories need a founder-approved upgrade.

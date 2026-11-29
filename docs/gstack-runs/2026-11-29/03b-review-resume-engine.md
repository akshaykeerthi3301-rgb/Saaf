# 03b — /review of branch `resume-engine` (Phase 20 résumé parser)

**Run:** 2026-11-29, gstack `/review`, report-only (Fix-First refused). Branch used: **`resume-engine`** (exists; named in ROADMAP Phase 20, TASK-266).

## Verdict (plain English)

**There is nothing left to merge: `resume-engine` is already part of `main`.** Every commit on it is already in `main` (`git merge-base --is-ancestor resume-engine main` is true; the branch is 0 commits ahead and 36 behind). It was deployed on 2026-10-15 (`dpl_Ah1Rsucc…`) and is in the version live today. So the useful question is not "is it safe to merge" but "is what went live safe, and what is missing before the new reader becomes the main one". It is built to be safe. The new reader runs **beside** the old one on every upload ("shadow mode"), any failure in it is swallowed so an upload never breaks, and the only thing it logs is agree/disagree marks, never résumé text. It does change one thing users see: a scanned PDF that used to fail now gets read by text recognition on our own server. Three things are missing. (1) **Nobody has checked a scanned upload on the live site.** HANDOFF has asked for that since 15 October. (2) **The comparison log has never been read**, so after six weeks we still don't know whether the new reader is better. (3) The upload rate limit on text recognition only counts per server instance, so it is weaker than it looks. The flag ROADMAP describes as "the founder deploying it" was in fact deployed; the ROADMAP line for TASK-266 is stale on that point.

## Scope reviewed

The branch's own work on `main`: commits `dff0ace` (engine, 154 files, +10,241) and `d846547` (wiring into the upload action, 8 files, +283), plus `7a31523`/`cfa1df3` (deploy hygiene). Focus files: `src/app/actions/parse-resume.ts`, `src/lib/parse/engine-bridge.ts`, `src/lib/parse/engine.ts`, `src/lib/parse/ocr.ts`, `next.config.ts`.

## Findings

| Sev | What's wrong | Where | Evidence | Suggested fix |
|---|---|---|---|---|
| High (verification) | **Scanned-PDF upload never verified on production.** The text-recognition packages load files by path; the build includes them only for the `/start` route. HANDOFF item 3 (15 Oct) still asks the founder to upload `uw-law.pdf`; no record it happened | `next.config.ts` `outputFileTracingIncludes["/start"]`; `docs/HANDOFF.md:245` | OBSERVED (config + HANDOFF text); live behaviour unverified | Founder signs in, uploads one scanned PDF on `/start`. If it fails, set `RESUME_ENGINE=off` (HANDOFF already says so) |
| Medium | **Shadow log unread for ~6 weeks**, so the switch to `primary` (TASK-266 → 272) has no evidence. Meanwhile every upload pays for two reads | `parse-resume.ts` (`console.info(shadowLogLine(…))`) | OBSERVED: no PROJECT-STATE entry with shadow-log counts after 2026-10-15 | Pull `resume_engine_shadow` lines from Vercel logs, count verdicts per field, record in PROJECT-STATE; decide primary or off |
| Medium | **OCR rate limit is per server instance**, not global. `checkRateLimit` is an in-memory Map, so "3 scans per 10 minutes per user" becomes 3 per instance. Each scan is 3–10 s of CPU a page, ≤4 pages | `src/lib/rate-limit.ts:2-14` (its own warning), `PARSE_OCR_LIMIT` in `parse-resume.ts` | OBSERVED (file comment says "lives in the memory of ONE …") | Acceptable at current traffic; note it as a cost risk; move to a shared store when traffic grows (same as every other limit) |
| Medium | **"Shadow" is not purely shadow for scans.** In `shadow` mode, a PDF with under 50 characters of text is replaced by OCR text and the user sees the result. The blueprint's TASK-266 wording says "user sees old" | `parse-resume.ts` (the `rescuedByOcr` branch runs when `mode !== 'off'`) | OBSERVED in code; deliberate and documented in `engine-bridge.ts` header | Fine as a product choice; fix the ROADMAP/blueprint wording so nobody reads shadow as "no user-visible change" |
| Low | No time cap around OCR. Worst case ≈ worker start + 4 pages × ~10 s ≈ 45 s of a 300 s budget, with the candidate waiting | `ocr.ts` `recognise()`; `start/layout.tsx` `maxDuration = 300` | OBSERVED (code) ; timings from the code's own comment, not measured live | Add a timeout (e.g. 30 s) that falls back to the old "no text" message |
| Low | Every text upload is parsed twice in shadow mode (old reader + engine with OCR off). Extra latency not measured live | `parse-resume.ts` `tryEngine(buffer, { ocr: 'never' })` | OBSERVED; the `ms` field in the log line would measure it | Read `ms` from the shadow logs along with the verdicts |
| Low | ROADMAP Phase 20 header and TASK-266 say "wired on branch `resume-engine`, not deployed" / "What is missing is the founder deploying it"; both are superseded (merged and deployed 2026-10-15) | `docs/ROADMAP.md:1117`, TASK-266 | OBSERVED (`git merge-base --is-ancestor`) | Strike through and correct, per the repo's own rule |
| Info | `~/Desktop/projects/_worktree-rescue/full-files/jobmatch-funny-agnesi/src/lib/parse/sections.ts` (named in TASK-321 as "uncommitted résumé-parser edits") is **older** than main's copy: main has the bracket-comma guard, the one-line-project split and the extra Indian degrees; the rescue copy has none of them | rescue folder vs `src/lib/parse/sections.ts` | OBSERVED (`diff`) | Nothing to recover from it for the parser; safe to archive (founder's call) |

### What is done well (checked)

- **Can't break an upload:** `tryEngine` wraps the engine in `try/catch` and returns `null`; the old reader's answer stands. OBSERVED.
- **Privacy:** the log line holds only enums, counts and verdicts (`shadowLogLine`); OCR runs in-process with bundled English data, nothing sent out. OBSERVED.
- **Hostile files:** pixel cap (40 M) checked before the OCR worker sees an image; worker errors handled so a corrupt image can't crash the server; DOCX zip-bomb refusal (per TASK-257 notes and `hostile-files.test.ts`). OBSERVED in code/tests.
- **"0 years" guard:** `engineFields` never writes years when the basis is `unknown`. OBSERVED.
- **Tests:** `vitest run src/lib/parse src/app/actions/__tests__/parse-resume.test.ts` → **16 files, 158 tests, all pass** (2026-11-29, on `main`). OBSERVED.

## Pre-Landing Review: 0 critical, 6 informational — nothing to merge

- Specialists / red-team subagents: **not dispatched** (no diff exists against `main`; reviewing already-merged code inline). Adversarial pass inline: hostile files, crash paths, privacy of logs, cost abuse (found the per-instance limit). Codex outside voice: not run.
- Gate edits: none (no diff).
- Fix-First: refused (report-only).

**Status: DONE_WITH_CONCERNS** — merged and live; production behaviour for scans and the shadow comparison are both **unverified**.

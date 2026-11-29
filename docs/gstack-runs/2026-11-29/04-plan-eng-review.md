# 04 — /plan-eng-review: switching on the new résumé reader

**Run:** 2026-11-29, gstack `/plan-eng-review`, report-only. **Target (user-named):** `docs/RESUME-PARSING-BLUEPRINT.md` (531 lines, written 2026-10-14/15) + ROADMAP Phase 20 (TASK-255–272). Neither plan file was edited. Code read to check the plan against reality: `src/lib/parse/engine-bridge.ts`, `src/app/actions/parse-resume.ts`, `src/lib/parse/ocr.ts`.

## Verdict (plain English)

**The plan is careful, but it no longer describes the switch you would actually be flipping.** It promises a three-sprint system (an AI reads the résumé, code checks every word against the file, a 100-résumé test set, release gates on 30 hidden résumés) before the new reader is turned on. What is built and live is a smaller thing: a rules-only reader running quietly beside the old one, controlled by one switch (`RESUME_ENGINE`) for every user at once. The plan's rule for flipping that switch ("when the log shows the two agreeing where the old one was right") **cannot be answered from the log**, because the log records only "same / different", not which one was right. The log also lives in Vercel's short-lived logs, so six weeks of comparisons may already be gone. **Recommendation:** write a short "switch-on plan" for what exists: label the 26 résumés you already hold, store the comparison counts somewhere permanent, flip the switch for your account first (that needs a small code change, since today the switch is all-or-nothing), then everyone. Leave the AI reading step, the 100-résumé set and the skills dictionary as a later phase.

## Scope Challenge

| Question | Answer | Evidence |
|---|---|---|
| What is "switching on"? | Changing `RESUME_ENGINE` from `shadow` to `primary`, so the engine's **title, employer, years, city** replace the old reader's (`overlay()`) | OBSERVED `engine-bridge.ts` |
| What does the plan gate it on? | §3.3 release gates on **30 held-out labelled** résumés + two weekly canaries (TASK-271, 272) | OBSERVED blueprint §3.3, §4 Sprint 3 |
| Do those inputs exist? | **No.** 26 real/public docs with **no value labels**; 120 invented docs with answers; 0 volunteers; no held-out set; no canary | OBSERVED ROADMAP TASK-255, 267, 268, 272 |
| Is the plan's architecture what was built? | **Partly.** S0-S3 and S8 built (layout, DOCX XML, OCR, dates/experience). **S4 model read, S5 verifier, S6 reconciler, S7 taxonomy, S9 `resume_parses` table: not built** | OBSERVED ROADMAP 259-262, 264 open |
| Complexity verdict | Over-scoped for the decision at hand. 18 tasks, ~22-28 engineer-days + ~25 h labelling (INFERRED in the blueprint) stand between today and a flag flip that touches 4 fields | — |

**Recommended reduction (not applied, founder's call):** split Phase 20 into **20a "switch on what is built"** (TASK-255 on the 26, a persistent shadow counter, per-user flip, TASK-265 check chips) and **20b "model read + verifier + 100-set"** (TASK-259-262, 264, 267-271).

## Section 1 — Architecture

| Sev | Finding | Evidence | Recommendation |
|---|---|---|---|
| High | **Flip criterion is not measurable.** The shadow line holds `same/differ/only_old/only_new/neither` per field. "Agreeing where the old one was right" needs ground truth the log never has | OBSERVED `compareReads()`, `shadowLogLine()`; blueprint §3.4 "Rollout safety" | Gate the flip on the **labelled 26** (TASK-255 finished): engine wrong-answer rate ≤ old reader's on title/employer, years within ±12 months ≥ old. Use shadow counts only for coverage (`only_new` = gaps filled) |
| High | **Shadow evidence is probably not being kept.** It is a `console.info` line; Vercel runtime-log retention is short (hours to days by plan; CLAIMED, check the dashboard). No drain or table is configured in the repo | OBSERVED: no log-drain config or counter table in repo; INFERRED retention | Persist the same enum-only record (no résumé text) to a small table or a daily aggregate. Keeps the privacy promise; makes the decision possible |
| Medium | **"Founder-first, then everyone" is not supported by the code.** `RESUME_ENGINE` is one environment variable for all users | OBSERVED `engineMode()` reads `process.env.RESUME_ENGINE` only | Add an allow-list (e.g. `RESUME_ENGINE_PRIMARY_USERS`) or a per-profile flag. ~10 lines |
| Medium | **One switch for four fields.** Title, employer, years and city flip together; if years is good and employer is not, there is no partial switch | OBSERVED `engineFields()` | Per-field primary list, so the best field ships first |
| Medium | **Plan assumes a model + verifier that the live engine does not have.** §0 row 1 ("zero wrong values, right to abstain") rests on S5; the rules engine abstains only where its own rules fail | OBSERVED ROADMAP TASK-261/262 open | State in the blueprint that 20a ships rules-only, and that its wrong-answer rate is measured, not guaranteed |
| Low | `resume_parses` provenance table (TASK-260) is listed as a prerequisite of Sprint 2 but is not needed to flip 4 fields | — | Move to 20b |
| Low | Taxonomy import (ESCO, aliases, TASK-264) is a separate project with its own risks ("ESCO misses Indian terms: High") | blueprint §5 | Move to 20b or its own phase |

Design-twice (the two real shapes for the switch):

```
A) Gate on labels (recommended)          B) Gate on shadow agreement (current plan text)
   label 26 ─► score old vs engine           collect logs ─► count same/differ
   ─► per-field decision ─► founder flip      ─► ??? (cannot tell who was right)
   ─► everyone                                ─► flip all four fields for all users
   cost: ~6-8 h labelling                     cost: none now, decision undecidable
```

## Section 2 — Code quality (of what the plan will switch on)

- Good: the seam is pure functions (`engine-bridge.ts`), unit-tested (`engine-bridge.test.ts`), and the action can never fail because of the engine (`tryEngine` catches). OBSERVED.
- Medium: shadow mode already changes what users see for scanned PDFs (OCR rescue runs whenever mode is not `off`). The plan's TASK-266 text says "user sees old". Fix the wording, not the code. OBSERVED.
- Low: OCR has no time cap (≤4 pages, worker start + 3-10 s a page by the code's own estimate). Add one before "everyone". OBSERVED.

## Section 3 — Tests

Framework: Vitest (OBSERVED; `vitest run src/lib/parse …` → 16 files / 158 tests pass today).

```
parseResume(file)                                   covered by
├─ kind pdf/docx, text ≥ 50 chars
│   ├─ mode off      → old reader only               parse-resume.test.ts ('engine off')
│   ├─ mode shadow   → old answer + log line         engine-bridge.test.ts (log shape)
│   └─ mode primary  → overlay(old, engine)          parse-resume.test.ts ('primary … years') ── NO test on real labelled docs
├─ pdf, text < 50 chars (scan)
│   ├─ under OCR limit → OCR text replaces text      parse-resume.test.ts ('reads a scan … by local OCR')
│   └─ over limit      → old "no text" message       parse-resume.test.ts ('fourth scan')
└─ engine throws     → old answer stands             parse-resume.test.ts ('never breaks an upload')
GAPS: (1) no accuracy test comparing old vs engine on real résumés (TASK-255);
      (2) no test that `primary` never writes "0 years" end to end (unit-level only);
      (3) no live check of OCR on Vercel (HANDOFF item 3, open since 2026-10-15).
```

Required before the flip: (1) the 26-doc labelled comparison as a script that prints per-field wrong-answer rate for both readers; (2) the founder's live scanned upload.

## Section 4 — Performance

| Item | Finding | Evidence |
|---|---|---|
| Double parse | Every text upload is parsed twice in shadow; `primary` keeps that cost | OBSERVED |
| OCR | 3-10 s a page, ≤4 pages, inside a 300 s route budget; limit is per server instance (in-memory) | OBSERVED `ocr.ts`, `rate-limit.ts` |
| LLM tier ceiling | 8,000 tokens/min free Groq (blueprint §3.4) only matters for 20b, not for switching on the rules engine | OBSERVED (blueprint), INFERRED relevance |

## Outside Voice

Not run: Codex / second model not configured, and the run rules avoid third-party calls. Missing coverage, not a pass.

## NOT in scope (for the switch-on decision)

LLM structured read (TASK-261), verifier (262), taxonomy (264), 100-résumé set and volunteers (267-268), CI ratchet and prompt pin (270), `.doc`/image uploads (§6.5).

## Skill questions and the choice made

- Scope gate: target named by the caller → no menu.
- `/office-hours` prerequisite offer (no design doc found by gstack): **skipped** (report-only; the blueprint is the design doc).
- Complexity/scope-reduction decision: **not asked; recorded below as unresolved for the founder.**
- Review log (`gstack-review-log`) and TODOS.md updates: **not written** (report-only; only this folder may change).

## GSTACK REVIEW REPORT

| Review | Trigger | Why | Runs | Status | Findings |
|---|---|---|---|---|---|
| Eng review | user-named plan | Decide how to switch on the résumé engine | 1 | DONE_WITH_CONCERNS | 2 high, 5 medium, 3 low |
| Outside voice | default-on | Independent challenge | 0 | NOT RUN | missing coverage |

**VERDICT:** Plan is sound as a long-term target, unfit as the switch-on gate. Split it; gate the flip on the labelled 26 and a persistent shadow count; add a per-user flip.

**OUTSIDE COVERAGE / CROSS-MODEL:** none.

**PERSISTED:** report file only; review log not written (report-only rule).

**UNRESOLVED DECISIONS:**
- Split Phase 20 into 20a (switch on what is built) and 20b (model read, verifier, 100-set)? Recommended: yes.
- Gate the flip on the 26 labelled résumés instead of shadow agreement? Recommended: yes (≈6-8 h founder labelling).
- Store shadow counts permanently (enum-only table or daily aggregate)? Recommended: yes.
- Per-user and per-field switch before "everyone"? Recommended: yes.

# /plan-design-review — TASK-330: saved searches on narrow screens

Run: 2026-11-30, branch `main`, interactive. Scope gate D1 → TASK-330. Focus D2 → all 7 passes. Telemetry D3 → off.

## The plan under review (copied from `docs/ROADMAP.md:1332`)

> **TASK-330** — Saved searches are unreachable below the wide layout: the `/today` right sidebar that holds `SavedSearchesMenu` is hidden at 1024 px (and so on phones). Found 2026-11-29 while verifying TASK-321. Decide where the menu goes on narrow screens.

## Pre-review audit (OBSERVED, 2026-11-30)

| Fact | Receipt |
|---|---|
| The right column is hidden below `xl` (1280 px), not just on phones: `contextOnMobile="hide"` | `src/app/(app)/today/page.tsx:433-434`; `src/components/features/app-shell.tsx:73-74,187-197` |
| That column holds three things: ProfileChip, Saved searches, "Check your résumé" link | `src/app/(app)/today/page.tsx:351-362` |
| The menu already has states: not-stored (migration 0037 missing), empty ("Save the roles you are searching for now…"), switching ("Re-scoring your list for this search…"), limit ("You have 5 — delete one to add another"), error note (`role="status"`), busy spinners | `src/components/features/saved-searches-menu.tsx:57-122` |
| Trigger button `px-3 py-1.5 text-xs` ≈ 28 px tall; row buttons `py-1.5` ≈ 36 px; delete button `p-1.5` + 12 px icon ≈ 24 px | `saved-searches-menu.tsx:60,82,93` |
| Delete runs on one tap, no confirm, no undo | `saved-searches-menu.tsx:92` |
| Container is `role="menu"` but holds a text input and a form | `saved-searches-menu.tsx:67,103-110` |
| A sheet primitive exists | `src/components/ui/sheet.tsx` (also used by `JobSheet`) |
| DESIGN.md: "Don't put … a control under 44px on a phone"; "mobile is the primary surface"; min text 11 px | `docs/DESIGN.md` Do's and Don'ts, Layout & Spacing |

UI scope: yes (a control's placement, a sheet, states, touch and keyboard). DESIGN.md exists; all decisions are calibrated against it. Mockups: not generated — gstack designer has no image key (`No image API key found`); text-only.

## Step 0

**0A. Initial rating: 1/10.** The plan names the problem and nothing else: no placement, no screen widths, no states, no touch or keyboard behaviour. A 10 names the control and where it sits at 360, 768 and 1024 px; what opens and how it closes; every state; tap sizes; focus and screen-reader behaviour; and what happens to the other two hidden items.

**0B.** DESIGN.md exists — all decisions calibrated against it.

**0C. Reuse:** `SavedSearchesMenu` (all states and actions), `ui/sheet.tsx` (the sheet `JobSheet` already uses), the filter-pill style in `today/page.tsx:417-418`, the 44 px touch rule already applied on touch devices since TASK-323.

## Findings (pending until decided)

| ID | Pass | Finding | Status |
|---|---|---|---|
| PLACE-1 | 1 | Where saved searches live below 1280 px | **approved D5** — Searches button in the filter row; bottom panel <640 px, existing drop-down 640–1279 px |
| TOUCH-1 | 6 | Trigger ≈28 px, rows ≈36 px, delete ≈24 px — under the 44 px phone rule | **approved D8** — ≥44 px on touch devices; compact on fine pointers |
| DELETE-1 | 2/3 | One-tap delete, no undo, beside a 24 px target | **approved D6** — delete at once + ~5 s Undo |
| ARIA-1 | 6 | `role="menu"` holds a form and text input | **approved D9** — a labelled dialog: focus in, Escape/Close, focus back to the trigger, status announcements |
| RAIL-1 | 7 | ProfileChip and the résumé-check link are also hidden below 1280 px | **approved D11** — separate task for the résumé-check link (TASK-331); ProfileChip already reachable via the avatar popover (DESIGN.md Layout) |
| STYLE-1 | 5 | Trigger is a `rounded-full text-xs` capsule; the filter pills are `rounded-lg text-sm px-3 py-2` | **approved D7** — in the filter row it uses the filter-pill style |
| SHEET-1 | 7 | `ui/sheet.tsx` only slides from the right, full height (`sheet.tsx:43`) — no bottom variant exists | **approved D10** — add a bottom variant on the same Base UI Dialog, content-height, recorded in DESIGN.md |

Second opinion (D4): skipped by the founder; outside design voices not run (Codex not installed).

## The plan, as decided (replaces the one-line TASK-330)

**Where:** below 1280 px (`xl`), a **Searches** control joins the `/today` filter-pill row, after the existing pills. At ≥1280 px nothing changes: the menu stays in the right column.

```
360–639 px (phone)                         640–1279 px (tablet / laptop window)      ≥1280 px (unchanged)
┌──────────────────────────────┐           ┌───────────────────────────────────┐     ┌──────────┬─────────┐
│ Jobs                   (AK)  │           │ Jobs                        (AK) │     │ feed     │ profile │
│ Recommended  New  Saved ...  │           │ Recommended  New  Saved  Applied │     │          │ Searches│
│ [Date][Exp][Type][Remote]    │           │ [Date][Exp][Type][Remote]        │     │          │ résumé  │
│ [⧉ Product roles ▾] ←scroll  │           │ [⧉ Product roles ▾]              │     │          │         │
│ ┌ job card ───────── 82% ┐   │           │      └─ drop-down (existing,      │     └──────────┴─────────┘
│ └────────────────────────┘   │           │         left-anchored, TASK-321)  │
├──────────────────────────────┤           └───────────────────────────────────┘
│ Your saved searches      [×] │  ← bottom panel, content height, labelled dialog
│ ✓ Product roles      [🗑 44] │
│   Business analyst   [🗑 44] │
│ [ Save current search    ]   │
│ You can keep up to 8.        │
└──────────────────────────────┘
```

**Trigger (D7):** filter-pill style (`rounded-lg border px-3 py-2 text-sm`, the `pill()` classes at `today/page.tsx:417-418`), Layers icon, label = active search name or "Searches", chevron. ≥44 px tall on touch devices.

**Container (D9, D10):** phones <640 px: a bottom panel built on the same Base UI Dialog as `ui/sheet.tsx` (new `side="bottom"` variant, content height, max 80vh, top corners from the `--radius` scale, backdrop `bg-primary/25` as today), titled "Your saved searches", with a Close button. 640–1279 px: the existing drop-down, re-labelled as a dialog (not `role="menu"`). Both: focus moves into it on open, Escape and Close shut it, focus returns to the trigger; switching and deleting announce through the existing `role="status"` line.

**Touch (D8):** on coarse pointers (the TASK-323 touch rule), every row, delete button, the Save button and the name field are ≥44 px. Fine pointers keep today's compact sizes.

**Delete (D6):** delete at once; show "Deleted ‘<name>’ · Undo" in the status line for ~5 s; Undo restores the same name, roles and keywords. If Undo fails, say so in the status line.

### Interaction states (what the user sees)

| Feature | Loading | Empty | Error | Success | Partial |
|---|---|---|---|---|---|
| Open panel | — (data is server-rendered) | "Save the roles you are searching for now, then keep a second set to switch to." + Save button (existing) | migration missing: existing 0037 notice | list with ✓ on the active one | — |
| Switch search | spinner on the row + "Re-scoring your list for this search…" (existing) | — | status line: the server's message, or "Check your connection." (existing) | panel closes; trigger shows the new name; list refreshes | — |
| Save current | Save button disabled while pending | — | status line message (existing) | new row appears; name field closes | at 5: "You have 5 — delete one to add another" (existing) |
| Delete | row disabled while pending | last one deleted → empty state | status line message | "Deleted ‘X’ · Undo" ~5 s | Undo fails → "Couldn't restore ‘X’." |

### Journey storyboard

| Step | User does | User feels | Plan specifies? |
|---|---|---|---|
| 1 | Opens Jobs on a phone, sees the wrong roles | mildly annoyed | Yes: Searches button in the filter row, named after the active search |
| 2 | Taps Searches | oriented | Yes: bottom panel within thumb reach |
| 3 | Taps "Business analyst" | in control | Yes: re-scoring message, panel closes, button renamed |
| 4 | Mis-taps delete | brief alarm | Yes: Undo for ~5 s |
| 5 | Comes back next week | trust | Yes: same place, same name on the button |

## Pass ratings

| Pass | Before | After | Remaining gap |
|---|---|---|---|
| 1 Information architecture | 1 | 9 | horizontal scroll of the pill row on 360 px is the existing pattern; not re-specified |
| 2 States | 7 | 9 | Undo hold time (~5 s) is a default, not measured |
| 3 Journey | 8 | 8 | no issue raised |
| 4 AI-slop risk | 9 | 9 | no issue (App UI; no hard rejections; litmus: cards not used, one job per element) |
| 5 Design system | 7 | 9 | DESIGN.md must gain the bottom-panel entry (task T3) |
| 6 Responsive & a11y | 4 | 9 | screen-reader check must be done by hand (task T6) |
| 7 Decisions | — | 2 resolved (SHEET-1, RAIL-1), 0 deferred | — |

## NOT in scope
- Résumé-check link below 1280 px — **separate task TASK-331** (D11).
- ProfileChip below 1280 px — already reachable via the avatar popover (DESIGN.md Layout & Spacing).
- Mockups — the gstack designer has no image key.

## What already exists
`SavedSearchesMenu` with all states (`saved-searches-menu.tsx`); `ui/sheet.tsx` (Base UI Dialog: focus trap, Escape, focus return, scroll lock); the filter `pill()` style (`today/page.tsx:417`); the TASK-323 touch-size rule; the TASK-321 left-anchored drop-down.

## TODOS.md updates
None proposed: the one out-of-scope item became TASK-331 by the founder's D11.

## Implementation Tasks
Synthesized from this review's findings. Each task derives from a specific finding above. Run with Claude Code or Codex; checkbox as you ship.

- [ ] **T1 (P1, human: ~3h / CC: ~20min)** — today feed — Show a Searches control in the filter-pill row below 1280 px, styled as a filter pill
  - Surfaced by: Pass 1 PLACE-1 (D5), Pass 5 STYLE-1 (D7)
  - Files: `src/app/(app)/today/page.tsx`, `src/components/features/saved-searches-menu.tsx`
  - Verify: open `/today` signed in at 360, 768, 1024, 1280 px; control visible below 1280, right column unchanged at 1280
- [ ] **T2 (P1, human: ~3h / CC: ~20min)** — ui/sheet — Add a bottom variant (content height, max 80vh) on the same Base UI Dialog
  - Surfaced by: Pass 7 SHEET-1 (D10)
  - Files: `src/components/ui/sheet.tsx`
  - Verify: existing right-side sheets unchanged (JobSheet, review drawer); bottom panel opens at 360 px
- [ ] **T3 (P2, human: ~20min / CC: ~5min)** — docs — Record the bottom panel in DESIGN.md Components
  - Surfaced by: Pass 5 / SHEET-1
  - Files: `docs/DESIGN.md`
  - Verify: entry names when to use bottom vs right
- [ ] **T4 (P1, human: ~2h / CC: ~15min)** — saved searches — Replace `role="menu"` with a labelled dialog; focus in, Escape/Close, focus back to the trigger
  - Surfaced by: Pass 6 ARIA-1 (D9)
  - Files: `saved-searches-menu.tsx`
  - Verify: keyboard-only run: Tab to trigger, Enter, Tab through rows, Escape returns focus
- [ ] **T5 (P1, human: ~1h / CC: ~10min)** — saved searches — ≥44 px rows, delete, Save and name field on touch devices
  - Surfaced by: Pass 6 TOUCH-1 (D8)
  - Files: `saved-searches-menu.tsx`
  - Verify: measured heights at 360 px with touch emulation ≥44 px
- [ ] **T6 (P1, human: ~2h / CC: ~15min)** — saved searches — Delete with ~5 s Undo; Undo failure message
  - Surfaced by: Pass 2 DELETE-1 (D6)
  - Files: `saved-searches-menu.tsx`, `src/app/actions/saved-searches.ts` (a new `restoreSearch` action with a Zod schema and `getUser()`: `saveSearch` only saves the *current* search, `saved-searches.ts:18,29`, so it cannot restore a deleted one)
  - Verify: delete → Undo restores the same search; a unit test for restore; screen reader hears "Deleted … Undo"
- [ ] **T7 (P2, human: ~15min / CC: ~5min)** — roadmap — Open TASK-331: the résumé-check link below 1280 px
  - Surfaced by: Pass 7 RAIL-1 (D11)
  - Files: `docs/ROADMAP.md`
  - Verify: task present

## Design Review Completion Summary

```
  +====================================================================+
  |         DESIGN PLAN REVIEW — COMPLETION SUMMARY                    |
  +====================================================================+
  | System Audit         | DESIGN.md present; UI scope: /today <1280px |
  | Step 0               | 1/10 initial; all 7 passes                  |
  | Pass 1  (Info Arch)  | 1/10 → 9/10 after fixes                    |
  | Pass 2  (States)     | 7/10 → 9/10 after fixes                    |
  | Pass 3  (Journey)    | 8/10 → 8/10 after fixes                    |
  | Pass 4  (AI Slop)    | 9/10 → 9/10 after fixes                    |
  | Pass 5  (Design Sys) | 7/10 → 9/10 after fixes                    |
  | Pass 6  (Responsive) | 4/10 → 9/10 after fixes                    |
  | Pass 7  (Decisions)  | 2 resolved, 0 deferred                     |
  +--------------------------------------------------------------------+
  | NOT in scope         | written (3 items)                           |
  | What already exists  | written                                     |
  | TODOS.md updates     | 0 items proposed                            |
  | Approved Mockups     | 0 generated, 0 approved (no image key)      |
  | Decisions made       | 7 added to plan                             |
  | Decisions deferred   | 0                                           |
  | Overall design score | 1/10 → 8/10                                 |
  +====================================================================+
```
Plan is design-complete. Run /design-review after implementation for visual QA.

## Unresolved Decisions
None.

## Engineering review (/plan-eng-review, 2026-11-30)

Target: this file (the TASK-330 design), fixed. Report file: this file.

**Scope record:** feature answers: none (no cuts proposed); structure: A "Original arrangement" (eng D1, 2026-11-30); accepted scope: the D5–D11 design as written, ≈9 files, 1 new server action; pending remedies: UNDO-1, POPOVER-1. Scope Challenge result: scope accepted as-is.

### Scope Challenge findings

1. [INFORMATIONAL] (confidence: 10/10) `src/lib/saved-searches.ts:10` `export const MAX_SEARCHES = 8` — the design text says "up to 5" in the mockup brief and state table. **Factual correction applied below (no behaviour change):** the limit is 8; the UI already prints `MAX_SEARCHES`.
2. [INFORMATIONAL] (confidence: 9/10) `src/lib/services/saved-searches.ts:52-60` — saved searches are one JSON list on `profiles.saved_searches`, rewritten whole on every delete (`update({ saved_searches: list })`). A server-side Undo must re-append to that list; it lands at the end, not in its old position. → UNDO-1.
3. [INFORMATIONAL] (confidence: 9/10) `src/components/features/saved-searches-menu.tsx:31-46` — positioning (`useLayoutEffect` translateX) and outside-click/Escape are hand-rolled; `@base-ui/react` (installed) ships `popover`, which does focus, Escape, outside-press and edge collision. → POPOVER-1.
4. [INFORMATIONAL] (confidence: 9/10) `src/components/features/job-panel.tsx:51-59` `useIsDesktop()` (`useSyncExternalStore`, `(min-width: 1280px)`, server snapshot `true`) — the phone switch (<640 px) reuses this pattern in the same file; server snapshot `false` (drop-down) so there is no flash before hydration, since the container only matters once opened.
5. [INFORMATIONAL] (confidence: 8/10) No browser test framework (`playwright.config.*` absent; no e2e script). Positioning regressions are covered today only by 2 unit tests with stubbed geometry (`saved-searches-menu.test.ts:42,50`).

## Decision ledger

### UNDO-1: how Undo restores a deleted saved search
Finding: 2, INFORMATIONAL, 9/10, `src/lib/services/saved-searches.ts:52-60`, reviewer: Claude (plan-eng-review)
Plan baseline: D6 approved "delete at once; ~5 s Undo restores the same name, roles and keywords; if Undo fails, say so" (design review D6, 2026-11-30)
Runtime evidence: delete rewrites the whole JSON list; no restore path exists; `saveSearch` only saves the *current* search (`actions/saved-searches.ts:29`)
Comparison grid:
| Commitment | Current | A | B |
|---|---|---|---|
| What the user sees on delete | gone at once | gone at once + Undo ~5 s | gone at once + Undo ~5 s |
| When the server deletes | immediately | immediately | after ~5 s, if not undone |
| How Undo works | — | new `restoreSearch` server action re-adds it (Zod-validated, getUser, limit 8) | cancel the pending delete; nothing to restore |
| Position after Undo | — | end of the list | unchanged |
| Tab closed within 5 s | — | stays deleted | delete never sent; search is still there next visit |
| Files | — | ≈9 (action + service + test) | ≈6 |
Question D2:
D2 — UNDO-1: How should Undo bring a deleted search back?
Project: Jobinko, main branch, engineering review of TASK-330.
ELI10: You approved "delete at once, with Undo for about 5 seconds". There are two ways to build it. A deletes on the server straight away; Undo then asks the server to add it back, which needs a new server action and a new test, and the search returns at the bottom of the list. B hides the search straight away but waits 5 seconds before telling the server; Undo just cancels. B is less code and keeps the order, but if someone closes the tab within those 5 seconds, the delete never happens and the search is back next time.
Stakes if we pick wrong: extra code and a new way to write data, or now and then a search someone deleted reappears.
Recommendation: B because it needs no new server action, keeps the list order, and its one failure is visible and harmless (explicit over clever, smallest clear diff).
Completeness: A=9/10, B=8/10
Net: an exact server-side restore with more code, or a delayed delete with less code and a rare harmless reappearance.
Header: Undo method
Options:
A) Restore on the server
Delete now; Undo calls a new restoreSearch action (Zod schema, signed-in check, 8-search limit) that re-adds it. Effort M (human: ~3h / CC: ~20min), risk low. ✅ The delete really happens even if the tab closes right away. ✅ Undo works the same whatever the timing. ❌ A new server action and test, and the restored search moves to the end of the list.
B) Delay the delete (recommended)
Hide at once; send the delete after ~5 s unless Undo is tapped. Effort S (human: ~1h / CC: ~10min), risk low. ✅ No new server action or data path: about 3 fewer files. ✅ Undo restores the exact list order. ❌ Closing the tab within ~5 s cancels the delete, so the search reappears next visit.

State: approved
Actual answer: A "Restore on the server" (eng D2, 2026-11-30; recommendation was B)
Accepted scope (SUPERSEDED by eng D7): delete runs on the server immediately; Undo (~5 s) calls a new `restoreSearch` server action (Zod schema for name/roles/keywords within `MAX_SEARCH_ROLES`/40-char limits, `getUser()`, refuses past `MAX_SEARCHES`, re-appends via `withSearch`), plus its test; the restored search lands at the end of the list; Undo failure shows "Couldn't restore ‘X’."
History: none

### POPOVER-1: how the 640–1279 drop-down becomes an accessible dialog
Finding: 3, INFORMATIONAL, 9/10, `saved-searches-menu.tsx:31-46` (hand-rolled `useLayoutEffect` translateX + document mousedown/keydown listeners), reviewer: Claude (plan-eng-review)
Plan baseline: D9 approved "a labelled dialog: focus moves in, Escape/Close, focus back to the trigger, status announcements" (design review D9)
Runtime evidence: `@base-ui/react/popover` installed (`node_modules/@base-ui/react/popover`); `ui/sheet.tsx:9-15` records that a hand-rolled `role="dialog"` once failed QA (Escape, focus trap) — QA-13
Comparison grid:
| Commitment | Current | A | B |
|---|---|---|---|
| Dialog behaviour (D9) | missing | from Base UI Popover | hand-written focus-in, focus-return, Escape |
| Keeps on screen near the right edge | hand-rolled translateX (TASK-321) | Popover's collision handling | existing translateX kept |
| TASK-321's 2 positioning unit tests | pass | obsolete (code removed); replaced per REG-1 | kept |
| Same component at ≥1280 (rail) | yes | yes | yes |
Question D3:
D3 — POPOVER-1: Build the drop-down's keyboard and screen-reader behaviour by hand, or use the ready-made pop-up from the UI library Jobinko already has?
Project: Jobinko, main branch, engineering review of TASK-330.
ELI10: You approved making the drop-down a proper dialog: focus moves in, Escape closes it, focus returns to the button. Jobinko's UI library (Base UI, already installed) has a ready-made pop-up that does all of that, and also keeps itself on screen. Using it means deleting the hand-written positioning code from last week's menu fix, and its two tests, then checking the on-screen behaviour another way (next question). Building by hand keeps that code, but this repo has already had one hand-built dialog fail an accessibility check.
Stakes if we pick wrong: a hand-built dialog that misses a keyboard case, or losing last week's tested positioning fix without checking its replacement.
Recommendation: A because the installed library already solves focus, Escape and edge positioning, and a hand-built dialog has failed here before (reuse ladder: installed dependency first).
Completeness: A=9/10, B=7/10
Net: library behaviour with a re-check of positioning, or keep hand-written code and write the accessibility parts by hand too.
Header: Pop-up build
Options:
A) Use Base UI Popover (recommended)
Replace the hand-written positioning and outside-click code with Base UI's Popover. Effort S (human: ~2h / CC: ~15min), risk low. ✅ Focus, Escape, outside-tap and staying on screen come built in. ✅ Less code of our own to maintain. ❌ Last week's two positioning tests become obsolete and need replacing.
B) Keep hand-written, add by hand
Keep the current positioning; write focus-in, focus-return and Escape ourselves. Effort S (human: ~2h / CC: ~15min), risk medium. ✅ Last week's tested positioning stays as it is. ✅ No change to a fix that just went live. ❌ Hand-built dialog behaviour, the kind that already failed QA once here.

State: approved
Actual answer: A "Use Base UI Popover" (eng D3, 2026-11-30)
Accepted scope: the drop-down (640–1279 px and the ≥1280 rail) uses `@base-ui/react/popover` with a title; the hand-written `useLayoutEffect` translateX and document listeners are removed; the 2 TASK-321 positioning tests are retired and replaced per REG-1.
History: none

### REG-1: regression coverage for "the drop-down stays fully on screen" (IRON RULE)
Finding: from POPOVER-1 A — removing TASK-321's code retires `saved-searches-menu.test.ts:42,50`; CRITICAL regression risk, confidence 9/10, reviewer: Claude (plan-eng-review)
Plan baseline: TASK-321 contract (live `dpl_AVkRhZcdzz332tR9pTRfwch5w1Tp`): the menu opens fully on screen, with ≥8 px to the right edge; measured 881–1169 at 1280 px and 1061–1349 at 1460 px on 2026-11-29
Runtime evidence: no browser test framework in the repo (finding 5); unit tests run in happy-dom, which has no layout
Comparison grid:
| Commitment | Current | A | B | C |
|---|---|---|---|---|
| Behaviour to preserve | on screen, 8 px margin | same | same | same |
| Automated check | 2 unit tests (stubbed geometry) | unit test: Popover gets `collisionPadding={8}` and `align="start"` | Playwright test measuring the box at 5 widths | none |
| Browser measurement before deploy | — | 360/768/1024/1280/1460 px, numbers recorded in ROADMAP | in the Playwright test | 360/768/1024/1280/1460 px, recorded |
| New tooling | — | none | Playwright + browsers + CI wiring | none |
Question D4:
D4 — REG-1: How do we prove the drop-down still stays on screen after switching to the library pop-up?
Project: Jobinko, main branch, engineering review of TASK-330.
ELI10: Last week's fix kept the menu from hanging off the screen, with two tests to prove it. Switching to the library pop-up removes that code and those tests, so something has to prove the menu still stays on screen. The repo's tests run without a real screen, so they can only check the pop-up is set up correctly. Only a real browser can measure where it lands.
Stakes if we pick wrong: the menu quietly slides off-screen again, the bug TASK-321 just fixed.
Recommendation: A because it pairs a cheap automated check of the settings with a real measurement at five widths before deploy, without adding a new test tool for one menu.
Completeness: A=8/10, B=10/10, C=5/10
Net: settings test plus a recorded browser measurement, a full browser-test setup, or a measurement only.
Header: Regression
Options:
A) Settings test + measured check (recommended)
A unit test asserts the pop-up keeps an 8 px edge margin and opens from the left; before deploy, measure it in a browser at 360/768/1024/1280/1460 px and record the numbers. Effort S (human: ~1h / CC: ~10min), risk low. ✅ Catches anyone removing the edge margin. ✅ No new tools. ❌ The real-screen check is manual each time.
B) Add browser tests (Playwright)
Install a browser-testing tool and write a test that measures the menu at five widths. Effort M (human: ~1 day / CC: ~1h), risk medium. ✅ Fully automatic, every run. ✅ Useful for later screens too. ❌ A new tool, browser downloads and setup for one menu.
C) Measure by hand only
No automated test; measure at five widths before deploy. Effort S (human: ~30min / CC: ~5min), risk medium. ✅ Least work. ✅ Still checks the real screen once. ❌ Nothing stops a later change from breaking it silently.

State: approved
Actual answer: A "Settings test + measured check" (eng D4, 2026-11-30)
Accepted scope: a unit test asserting the Popover positioner gets `align="start"` and `collisionPadding={8}`; before deploy, a browser measurement of the open drop-down's left/right edges at 360, 768, 1024, 1280 and 1460 px (each must satisfy left ≥ 0 and right ≤ width − 8), numbers recorded on the ROADMAP task. Retire `saved-searches-menu.test.ts:42,50` in the same change.
History: none

### Section 1: Architecture

```
 /today page.tsx (server)
   ├── ≥1280: JobRail → sidebar → <SavedSearchesMenu variant="rail">        (unchanged place)
   └── <1280: filter-pill row → <SavedSearchesMenu variant="pill">          (new place, D5/D7)
                 │
                 ├── useIsPhone() <640 ? ── yes ──► <Sheet side="bottom"> (Base UI Dialog, D10)
                 │                          no  ──► <Popover align="start" collisionPadding=8> (Base UI, POPOVER-1)
                 │
   actions ── switchSearch / saveSearch / removeSearch (existing)
           └─ restoreSearch (NEW, UNDO-1) ─► services.restoreSearch ─► withSearch → sanitizeSearches ─► profiles.saved_searches
```

Two shapes for the one new boundary (restoreSearch): **Shape 1 (picked):** the client sends back the deleted `{name, roles, keywords}`; the server validates with Zod, refuses a name that now exists, and re-appends through `withSearch` + `sanitizeSearches` (the same whitelist every stored search passes). **Shape 2:** the server keeps the last deleted search in a new `profiles.recently_deleted` column and restores by name only. Shape 2 trusts the client with less, but needs a database change for a 5-second feature. Shape 1 hides the rule (whitelist, limit, de-dupe) behind the existing `withSearch`/`sanitizeSearches`, and the client can only ever write data it could already save through `saveSearch`. Red flags: none, if restore reuses `withSearch` and `sanitizeSearches` (flag 6, "two ways to do one task", avoided).

Findings:
- [INFORMATIONAL] (confidence: 9/10) `src/lib/saved-searches.ts:67-70` `if (i >= 0) return list.map((s, j) => (j === i ? next : s))` — `withSearch` REPLACES a same-name search. A restore after the user has re-saved that name within the Undo window would overwrite their newer search. Accepted scope of UNDO-1 ("restores the same search") requires: restore refuses when the name exists ("A search called ‘X’ already exists.") rather than replacing. Treated as part of D2's contract; no new behaviour choice.
- [INFORMATIONAL] (confidence: 8/10) restoreSearch is a new public Server Action (CLAUDE.md invariant 2): `getUser()` first, Zod on input, bounded by `MAX_SEARCHES` (8) and `sanitizeSearches` caps. No rate limit needed beyond that bound: the worst a caller can do is write 8 entries to their own profile, as `saveSearch` already allows.
- Production failure: the database write fails on restore → user sees "Couldn't restore ‘X’." and the search stays deleted (D6 contract). Handled.

Dispositions: both findings carried as required detail of approved UNDO-1 (D2); no new question.

### Section 2: Code quality

- [INFORMATIONAL] (confidence: 8/10) The menu renders twice on `/today` (rail ≥1280 and pill <1280, CSS-hidden at the other width). Each instance has its own Undo timer; only the visible one can be clicked, so no double-restore. Acceptable; document in a code comment.
- [INFORMATIONAL] (confidence: 8/10) The Undo timer must be cleared on unmount and on a second delete (a second delete replaces the first Undo; the first stays deleted, already true on the server).
- `useIsPhone` sits beside `useIsDesktop` in `job-panel.tsx:51` with the same `useSyncExternalStore` shape (server snapshot `false`), not a new file. One owner for breakpoint hooks.

Dispositions: implementation detail of approved D5/D6/D10; no new question. "Two ways to do one task": avoided by reusing `withSearch`.

### Section 3: Tests

Framework: Vitest + happy-dom (`package.json` `"test": "vitest run"`; 181 files on 2026-11-29). No browser test tool.

```
CODE PATHS                                                   USER FLOWS
[+] actions/saved-searches.ts restoreSearch (NEW)             [+] Phone: tap Searches → bottom panel
  ├── [GAP] not signed in → error                               ├── [GAP] opens as dialog, focus inside (unit, useIsPhone=true)
  ├── [GAP] invalid shape (no roles / name > 40) → error        └── [GAP] Escape/Close returns focus to the pill
  ├── [GAP] name now exists → refused, list unchanged         [+] Delete with Undo
  ├── [GAP] list full (8) → refused                             ├── [GAP] delete → "Deleted ‘X’ · Undo" in status
  └── [GAP] ok → appended at end, sanitized                     ├── [GAP] Undo → restoreSearch called with the deleted search
[+] saved-searches-menu.tsx                                     ├── [GAP] Undo fails → "Couldn't restore ‘X’."
  ├── [GAP] Popover gets align="start", collisionPadding=8 (REG-1)  └── [GAP] timer ends → Undo gone, nothing called
  ├── [★★ TESTED] left-anchor + slide (TASK-321) — RETIRE per REG-1
  └── [GAP] touch: rows/delete/Save/name ≥44 px class on coarse pointer (D8)
[+] ui/sheet.tsx side="bottom"                                [+] ≥1280 rail unchanged
  └── [GAP] bottom variant classes; right variant unchanged     └── [manual] REG-1 browser measurement at 5 widths

COVERAGE (proposed): 0/16 new paths tested today | GAPS: 16 (0 E2E — no tool; REG-1 manual measurement instead)
```

Value cards (one per critical path):
- restoreSearch refuses an existing name — Value: protects=Undo never overwrites a search saved after the delete; fails_when=restore uses withSearch without an exists-check; why_new=no restore path exists; seam=none; no_claim=real Supabase write (service mocked; unit only)
- restoreSearch rejects bad input — Value: protects=only shapes saveSearch could make are stored; fails_when=Zod or sanitizeSearches is skipped; why_new=new public action; seam=none; no_claim=none beyond protects
- Undo calls restore with the deleted search — Value: protects=D6 Undo restores the same name/roles/keywords; fails_when=status Undo button wired to the wrong search or lost after timer; why_new=no Undo today; seam=fake timers only; no_claim=server round-trip (action mocked)
- Popover config — Value: protects=REG-1 8 px edge margin; fails_when=collisionPadding or align removed; why_new=replaces retired TASK-321 tests; seam=none; no_claim=real layout (happy-dom has none; covered by REG-1 measurement)
- Phone opens bottom sheet as dialog — Value: protects=D9/D10 dialog semantics on phones; fails_when=useIsPhone branch or Sheet side broken; why_new=no phone path today; seam=matchMedia stub; no_claim=real touch device

Tests made obsolete: `saved-searches-menu.test.ts:42` ("opens from the button's left edge") and `:50` ("slides left, keeping an 8 px margin") — retired by REG-1, replaced by the Popover config test plus the browser measurement.

Regression rule: the TASK-321 on-screen contract is preserved by REG-1 (D4). No other existing behaviour changes: switch/save/delete actions untouched.

Dispositions: all tests carry approved behaviour (D5–D11, D2–D4); no new verification choice.

### Section 4: Performance

- restoreSearch: one read + one write of a ≤8-item JSON list per Undo. Scale: at most a few per user per session. No issue.
- Second menu instance renders the same ≤8 rows: negligible.
- `useIsPhone` adds one matchMedia listener per mounted menu (2). No issue.

No issues found.

## Outside Voice — Claude subagent (native fallback; Codex not installed)

OUTSIDE VOICE (Claude subagent): 9 findings, VERDICT: FINDINGS. Checked by hand before use:

| # | Sev | Finding | Checked | Disposition |
|---|---|---|---|---|
| 1 | High | A delayed-delete Undo already exists: `application-board.tsx:60` `UNDO_MS = 6000`, `:185-221` hide → wait → send, `flush()` on unmount | **confirmed** | reopens UNDO-1 (D2 was asked without it) |
| 2 | Medium | 44 px on touch is already global: `globals.css:283-290` `@media (pointer: coarse)` sets min-height 44 on buttons, menu items, inputs and min-width 44 on buttons, unlayered | **confirmed** | **factual correction:** design D8's premise (rows ≈36 px, delete ≈24 px) read class names, not computed sizes. D8's outcome (≥44 px on touch) is already met; T5's code is dropped. No behaviour change |
| 3 | Medium | Undo lives inside the panel; closing removes it; focus goes to the popup, not Undo; `{note ? <p role="status">` mounts with text, unreliably announced | accepted (`saved-searches-menu.tsx:124`) | new row UNDO-A11Y |
| 4 | Medium | ≥1280 with a job open: `JobRail` shows AI tools, not the menu (`jobs-stage.tsx:56`) | **confirmed** | new row RAIL-2 |
| 5 | Medium | Bottom panel likely unnecessary: a Popover fits the 288 px panel at 360 px | accepted as evidence | reopens SHEET-1 (design D10) |
| 6 | Low | `useIsPhone` in `job-panel.tsx` couples a small menu to a heavy module; trigger swaps roots at hydration | accepted | moot if SHEET-1 drops the phone path; else hooks go in a small module |
| 7 | Low | REG-1: at 360 px the plan shows the sheet; config test mocks Popover and asserts its own props | accepted | REG-1 re-checked after SHEET-1 |
| 8 | Low | Filter row is `flex flex-wrap` (`today/page.tsx:445`), not a scroller | **confirmed** | factual correction: the pill wraps to a new line at 360 px; "←scroll" in the diagram and Pass 1 note are wrong |
| 9 | Low | T6 omits `services/saved-searches.ts` and the action mock at `saved-searches-menu.test.ts:14` | accepted | task list fix (if UNDO-1 stays A) |

### RAIL-2: show the Searches pill at every width?
Finding: OV-4, Medium, 9/10, `src/components/features/jobs-stage.tsx:56`, reviewer: Claude subagent (verified)
Plan baseline: design D5 "pill below 1280; ≥1280 unchanged (rail)"
Runtime evidence: at ≥1280 with a job open, the rail shows AI tools; saved searches unreachable
Question D5 (asked as shown in chat).
State: approved · Actual answer: A "Apply: button everywhere" (eng D5, 2026-11-30) · Accepted scope: the Searches pill sits in the filter row at every width; the rail copy and its "Your saved searches" heading are removed from `today/page.tsx:351-358` · History: supersedes design D5's "≥1280 unchanged"

### SHEET-1 (reopened): phone bottom panel or one pop-up everywhere?
Finding: OV-5, Medium, 7/10, `ui/sheet.tsx:43`; panel `w-72` = 288 px fits a 360 px screen
Plan baseline: design D10 "bottom panel on phones, new sheet variant"
Question D6: Keep the bottom panel on phones, or use the same pop-up at every width? A) Apply — one Popover everywhere; no sheet variant, no phone hook, no DESIGN.md entry. B) Keep D10's bottom panel. C) Investigate. D) Defer.
State: approved · Actual answer: A "Apply: one pop-up everywhere" (eng D6, 2026-11-30) · Accepted scope: one Base UI Popover at every width; no `side="bottom"` sheet variant, no `useIsPhone`, no DESIGN.md entry · History: design D10 answered A (bottom panel) without OV-5's evidence; superseded

### UNDO-1 (reopened): reuse the board's delayed delete?
Finding: OV-1, High, 9/10, `application-board.tsx:60,185-221`
Plan baseline: eng D2 "Restore on the server" (asked without OV-1's evidence)
Question D7: A) Apply — reuse the board's pattern: hide, wait 6 s, then delete; Undo cancels; flush the delete when the panel closes or the page unmounts. B) Keep D2's server restore. C) Investigate. D) Defer.
State: approved · Actual answer: A "Apply: reuse the board's Undo" (eng D7, 2026-11-30) · Accepted scope: delete hides the row at once, sends `removeSearch` after 6 s (`UNDO_MS`, as `application-board.tsx:60`) unless Undo; pending delete flushed on close/unmount; no `restoreSearch` action, no service change · History: eng D2 answered A (server restore) without OV-1's evidence; superseded. Note: like the board, a tab killed mid-wait does not flush, so the search reappears next visit

### UNDO-A11Y: Undo reachable, focused and announced
Finding: OV-3, Medium, 8/10, `saved-searches-menu.tsx:124`
Question D8: A) Apply — status line always mounted (announced reliably); focus moves to Undo after a delete; closing the panel ends the Undo window (delete is sent). B) Keep the plan as written. C) Investigate. D) Defer.
State: approved · Actual answer: A "Apply all three" (eng D8, 2026-11-30) · Accepted scope: `role="status"` element always mounted; focus moves to Undo after a delete; closing the pop-up flushes the pending delete · History: none

REG-1 after D6: one pop-up at every width, so the 360 px measurement now measures the real pop-up (OV-7 first half resolved). OV-7 second half (the config test mocks Popover and asserts its own props) is a fair limit: the test only catches someone deleting `align`/`collisionPadding`; the browser measurement is the real proof. REG-1's approved scope stands unchanged.

Considered and not proposed: a shared `useUndoableDelete` hook for the board and the menu. Two callers, about 15 lines each, different targets and copy; extraction saves little and couples two screens (shared-code rubric). Mirror the board's constant and comment instead.

## The plan, as built (supersedes "The plan, as decided" where they differ)

```
 filter row (flex-wrap, every width)
 [Date posted][Experience][Job type][Remote][Match 80+][⧉ Product roles ▾]   ← pill wraps to a new line on narrow phones
                                                        │ Base UI Popover, align="start", collisionPadding=8, titled
                                                        ▼
                                       ┌ Your saved searches ─────────── ┐
                                       │ ✓ Product roles            [×] │  ← 44 px on touch already (globals.css:283)
                                       │   Business analyst         [×] │
                                       │ [Save current search]          │
                                       │ status: "Deleted ‘X’ · [Undo]"  │  ← always mounted, focus → Undo, 6 s
                                       └────────────────────────────────┘
 delete ─► hide row ─► 6 s ─┬─► removeSearch()        (timer ends, pop-up closes, or unmount → flush)
                            └─► Undo ─► row back in place, nothing sent
```

| Item | Decision |
|---|---|
| Where | Searches pill in the filter row at every width (eng D5); filter-pill style (design D7); rail copy removed |
| Container | One Base UI Popover everywhere (eng D6, POPOVER-1 D3), a titled dialog (design D9) |
| Touch | Already ≥44 px via `globals.css:283-290` (design D8 met; no code) |
| Delete | Delayed delete, 6 s, Undo cancels, flush on close/unmount (eng D7) |
| Undo access | Always-mounted status, focus to Undo, close = delete sent (eng D8) |
| On-screen check | Config unit test + browser measurement at 360/768/1024/1280/1460 px (eng D4) |

Files: `src/app/(app)/today/page.tsx`, `src/components/features/saved-searches-menu.tsx`, `src/components/features/__tests__/saved-searches-menu.test.ts` (3; was ≈9).

### Interaction states (updated)
| Feature | Loading | Empty | Error | Success | Partial |
|---|---|---|---|---|---|
| Delete | row hidden at once | last one hidden → empty-state copy | `removeSearch` fails after 6 s → row returns + status "That did not save. Try again in a moment." | after 6 s, gone for good | Undo within 6 s → row back in place, nothing sent |

### Failure modes
| Path | Failure | Test | User sees |
|---|---|---|---|
| Delayed delete | `removeSearch` fails | unit (mock returns `ok:false`) | row returns + message |
| Delayed delete | tab killed within 6 s | none (same as board) | search reappears next visit — visible, harmless |
| Popover | edge collision regresses | config test + REG-1 measurement | menu partly off-screen — caught pre-deploy |
| Undo focus | focus not moved | unit (activeElement is Undo) | keyboard user misses Undo |
No critical gap (every row is either handled+tested or visible).

## Implementation Tasks
Synthesized from this review's findings. Each task derives from a specific finding above. Run with Claude Code or Codex; checkbox as you ship. Supersedes design tasks T1–T7.

- [ ] **T1 (P1, human: ~1h / CC: ~10min)** — today feed — Put the Searches pill in the filter row at every width; remove the rail copy and heading
  - Surfaced by: eng D5 (RAIL-2), design D7
  - Files: `src/app/(app)/today/page.tsx`
  - Verify: `/today` signed in, pill visible at 360/1024/1460, with and without a job open
- [ ] **T2 (P1, human: ~2h / CC: ~15min)** — saved searches — Rebuild the menu on Base UI Popover (titled, `align="start"`, `collisionPadding={8}`); remove the hand-written positioning and listeners
  - Surfaced by: eng D3 (POPOVER-1), D6 (SHEET-1), design D9
  - Files: `src/components/features/saved-searches-menu.tsx`
  - Verify: keyboard run: Tab → Enter opens, Escape closes, focus back on the pill
- [ ] **T3 (P1, human: ~1h / CC: ~10min)** — saved searches — Delayed delete (6 s), Undo, always-mounted status, focus to Undo, flush on close/unmount
  - Surfaced by: eng D7 (UNDO-1), D8 (UNDO-A11Y), design D6
  - Files: `src/components/features/saved-searches-menu.tsx`
  - Verify: unit tests below; screen reader hears "Deleted … Undo"
- [ ] **T4 (P1, human: ~1h / CC: ~10min)** — tests — Replace the 2 TASK-321 positioning tests; add: Popover config, Undo cancels (no `removeSearch`), timer sends once, close flushes, failure returns the row, focus lands on Undo
  - Surfaced by: eng D4 (REG-1), Section 3
  - Files: `src/components/features/__tests__/saved-searches-menu.test.ts`
  - Verify: `npm test` green
- [ ] **T5 (P1, human: ~30min / CC: ~10min)** — verification — Measure the open pop-up's edges at 360/768/1024/1280/1460 px before deploy (left ≥ 0, right ≤ width − 8); record numbers on TASK-330
  - Surfaced by: eng D4 (REG-1)
  - Files: `docs/ROADMAP.md`
  - Verify: five rows of numbers recorded
- [ ] **T6 (P3, human: ~15min / CC: ~5min)** — roadmap — TASK-331 (résumé-check link below 1280 px) already opened; no further action here
  - Surfaced by: design D11
  - Files: none
  - Verify: present in ROADMAP

Worktree parallelization: sequential implementation, no parallelization opportunity (one module).

## Engineering Review Completion Summary
- Step 0: Scope Challenge — scope accepted as-is (structure A, eng D1); later reduced by approved decisions D5–D7 from ≈9 to 3 files
- Reality rows: see below
- Architecture Review: 2 issues found (name-collision on restore — moot after D7; new public action — moot after D7)
- Code Quality Review: 2 issues found (double mount — resolved by D5; Undo timer lifecycle — in T3)
- Test Review: diagram produced, 16 gaps identified (reduced by D6/D7 to the 6 tests in T4 + the REG-1 measurement)
- Performance Review: 0 issues found
- NOT in scope: written (TASK-331; shared undo hook not proposed)
- What already exists: written (`application-board.tsx` Undo, `globals.css` touch rule, Base UI Popover)
- TODOS.md updates: 0 items proposed
- Failure modes: 0 critical gaps flagged
- Unresolved decisions: 0 in this review
- Outside voice: Codex not installed; native Claude subagent completed, 9 findings (2 corrections of this review's own errors), all dispositioned — native, not outside coverage
- Parallelization: 1 lane, sequential
- Lake Score: 5/6 answers picked the 10/10 or highest-scored option (D2 chose 9/10 over 8/10 recommendation; later reopened)

REALITY: premise-table pass 5 premises with receipts, unverified=0 src/lib/saved-searches.ts:10
REALITY: already-done pass no commits since TASK-321 touch saved-searches-menu.tsx beyond 9c85deb src/components/features/saved-searches-menu.tsx:1
REALITY: surface-check finding this review's 44 px and "no undo pattern" claims were wrong; corrected src/app/globals.css:283
REALITY: binding-decisions pass design D5–D11 honoured or explicitly reopened with new evidence (D6, D7) docs/gstack-runs/2026-11-29/08-plan-design-review-task330.md:1
REALITY: numbers pass MAX_SEARCHES 8 (not 5), UNDO_MS 6000, w-72 = 288 px re-read from source src/components/features/application-board.tsx:60
REALITY: deferred-asks pass no linked issue; TASK-330 text fully covered docs/ROADMAP.md:1332
REALITY: pr-count pass pr_count default 1; single sequential change, 1 PR docs/gstack-runs/2026-11-29/08-plan-design-review-task330.md:1

Approval readiness: PASS — eng D1 (structure A), D2→superseded by D7, D3 (POPOVER-1 A), D4 (REG-1 A), D5 (RAIL-2 A), D6 (SHEET-1 A, supersedes design D10), D7 (UNDO-1 A), D8 (UNDO-A11Y A); design D5–D9, D11 carried; design D8 met by existing CSS (factual correction).

## GSTACK REVIEW REPORT

| Review | Trigger | Why | Runs | Status | Findings |
|--------|---------|-----|------|--------|----------|
| CEO Review | `/plan-ceo-review` | Scope & strategy | 1 | ISSUES OPEN | mode: HOLD_SCOPE, 0 critical gaps (paid plan, a different plan) |
| Outside Review | native Claude subagent (Codex not installed) | Independent 2nd opinion | 2 | unavailable | 9 findings (native, this plan); 9 resolved; 0 unresolved; no completed external review |
| Eng Review | `/plan-eng-review` | Architecture & tests (required) | 1 | ISSUES OPEN | 4 issues, 0 critical gaps |
| Design Review | `/plan-design-review` | UI/UX gaps | 1 | CLEAR | score: 1/10 → 8/10, 7 decisions (D8 met by existing CSS; D10 superseded by eng D6) |
| DX Review | `/plan-devex-review` | Developer experience gaps | 0 | — | — |

- **OUTSIDE COVERAGE:** codex, plan-review, unavailable (not installed); native Claude subagent completed with 9 findings — native, not outside coverage. Design outside voices skipped (design D4).
- **VERDICT:** DESIGN CLEARED; ENG ISSUES OPEN only as mapped work (all 4 issues have approved remedies in T1–T5) — ready to implement.

**UNRESOLVED DECISIONS:**
- + 5 unresolved from prior reviews

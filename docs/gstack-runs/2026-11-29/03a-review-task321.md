# 03a — /review of branch `claude/angry-hugle-118105` (TASK-321, the Saved Searches menu fix)

**Run:** 2026-11-29, gstack `/review`, report-only (Fix-First step refused). Base: `main` @ `1be7d29`. Branch: 1 commit, `e5cbd65` (2026-10-08), forked from `872b31d`; **main is 112 commits ahead of the fork point.**
**Diff:** 4 files, +80 / −4 — `src/components/features/saved-searches-menu.tsx` (+16/−4), a new test file (+55), `docs/ROADMAP.md`, `docs/HANDOFF.md`.

## Verdict (plain English)

**The code is safe to merge; the paperwork is not.** The fix itself is small and correct: the "Searches" menu on your feed now opens from the button's left side and slides back onto the screen if it would spill off the right. I applied it to today's `main` in a throwaway copy: the code file merges cleanly with the UI makeover (it keeps the new blue Save button), its two tests pass, the linter is clean and the type check passes. What will break is the two record files: `docs/ROADMAP.md` and `docs/HANDOFF.md` **conflict**, because the branch writes the work up as "TASK-222", a number that already belongs to a different task on main. The right merge takes only the two code files from the branch and records the work under TASK-321. After merging it still has to be deployed before anyone sees it, and nobody has looked at it on the live site.

## Findings

| Sev | What's wrong | Where | Evidence | Suggested fix |
|---|---|---|---|---|
| High (process) | **Records conflict on merge** and the branch labels itself TASK-222, which on `main` is "Score every matching job". This number collision is how the fix got lost for 7 weeks (ROADMAP TASK-321 says so) | `docs/ROADMAP.md`, `docs/HANDOFF.md` on the branch | OBSERVED: `git merge-tree --write-tree main claude/angry-hugle-118105` → `CONFLICT (content)` in both docs; `src/…/saved-searches-menu.tsx` auto-merges | Bring over only the code, on a new branch from `main`: `git cherry-pick -n e5cbd65`, then `git checkout HEAD -- docs/`, then write TASK-321 up by hand. Do **not** `git checkout <branch> -- saved-searches-menu.tsx`: that would drop main's makeover change to the same file. The cherry-pick route is exactly what was tested below |
| Medium | Not checked in a real browser on top of the makeover. The branch's measurements (menu 116–404 px at 1460, 20–308 px at 375) were taken on the October layout, before the 2026-11-10 makeover changed the sidebar and header | `/today` | INFERRED: the layout around the button changed in 112 commits; no screenshot since | After merging, open `/today` signed in at 1460, 1024 and 375 px, open "Searches", confirm the menu's left edge clears the sidebar (84 px then; re-measure now) |
| Low | Menu position is computed once when it opens; rotating a phone or resizing the window while it is open can leave it off-screen until it is reopened | `saved-searches-menu.tsx` (the `useLayoutEffect` keyed on `[open]`) | OBSERVED in code | Acceptable; or close the menu on `resize` |
| Low | The sibling **Sort** menu (`pill-menu.tsx`, `align="right"`) has the same right-pinned design. The branch measured it on-screen and left it alone, with a note | `src/components/…/pill-menu.tsx` | OBSERVED (commit notes); not re-measured | Re-measure after the makeover; apply the same pattern only if it overflows |
| Info | The test stubs the menu's geometry (happy-dom has no layout), so it proves the logic, not the pixels | new test file | OBSERVED | Fine as is; the browser check above covers the pixels |

### Verified (what I actually ran)

| Check | Result | How |
|---|---|---|
| Code merges onto today's `main` | Clean for both code files; docs conflict | `git merge-tree`; then `git cherry-pick -n e5cbd65` in a temporary worktree (removed afterwards) |
| Makeover change preserved | Yes: merged file has `left-0`, `useLayoutEffect` **and** main's `bg-brand text-brand-foreground` Save button | grep of merged file |
| New tests | 2 / 2 pass on the merged code | `vitest run …/saved-searches-menu.test.ts` |
| Lint on the changed file | 0 errors, 0 warnings | `eslint src/components/features/saved-searches-menu.tsx` |
| Type check, whole project, merged | exit 0 | `tsc --noEmit -p .` |
| Architecture rules (CLAUDE.md) | No database access in the component, no `any`, no new colours or sizes, test beside the component | static read |

## Pre-Landing Review: 1 issue (0 critical, 1 informational) — plus 1 merge-process blocker

- Specialists: **not dispatched** (diff is 80 lines, under the skill's small-diff threshold for most specialists; subagents also avoided to keep this a single read-only pass). Adversarial pass done inline by the reviewer ("think like an attacker and a chaos engineer"): no user input reaches the transform; worst case is a mis-placed menu, no data path. Codex outside voice: not run (not set up; no third-party calls).
- Gate edits: none detected (1 test file **added**, no test removed or loosened).
- Step 5 Fix-First (auto-fix + commit): **refused** under report-only rules.

**Safe to merge?** Yes, the code. Merge it by cherry-picking the code only, record it as TASK-321, then deploy and look at `/today` on the live site. **Status: DONE_WITH_CONCERNS.**

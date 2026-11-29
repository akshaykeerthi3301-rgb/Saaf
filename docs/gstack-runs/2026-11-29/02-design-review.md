# 02 — /design-review on https://jobinko.in (public pages, light + dark, desktop + phone)

**Run:** 2026-11-29, gstack `/design-review`, Standard depth, **audit only (Phases 1-6); the fix loop (Phases 7-11) was refused** per run rules. Driver: gstack headless browser, signed out. Pages: `/`, `/tools/ats-checker`, `/jobs`, a job page (`/jobs/0b377dca-…`), `/audit`, `/signin`, a blog post. Themes: light (default) and dark (set via the site's own `saaf.theme=dark` preference in the test browser; `<html class="dark">` and `color-scheme: dark` confirmed). Widths: 1440 desktop, 360 phone, plus a Pixel 5 emulation (393 px, touch, coarse pointer) for tap-size checks. Yardstick: `docs/DESIGN.md` ("First light", TASK-323), not gstack's own taste.

## Verdict (plain English)

**The dark theme works on the live site.** That was the open worry in HANDOFF, and it is now checked: every public page we opened renders correctly in dark, with no sideways scrolling at phone width, and the colours match the rulebook's dark values. The new look follows its own rulebook closely: one font family, one blue, no gradients, glows or glass. The real issues are about consistency and one rule the landing page breaks. **The landing page shows an "86% Strong match" with no reason next to it**, and DESIGN.md says a score must never appear without its reason, anywhere. The logo is dark navy on the landing and ATS pages but blue on the jobs pages. On a phone, job titles in the jobs list squeeze into half the width and wrap to four or five lines, and several tappable things (the logo, each job title) are smaller than the rulebook's 44-pixel minimum. **Design score: B. AI-slop score: B** (one template-looking section on the landing page).

## Findings

| Sev | What's wrong | Where | Evidence | DESIGN.md rule | Suggested fix |
|---|---|---|---|---|---|
| High | Example card shows **"86% STRONG MATCH" with no reason line** | `/` hero card, both themes, all widths | OBSERVED (screenshots, light + dark) | "Don't render a score without its reason, anywhere — that is the exact failure the product exists to correct." Also "Keep the reason line adjacent to the score." | Add the one-line reason under the title, e.g. "Matches your 4 years in B2B SaaS · Bengaluru", in the role-card's reason style |
| Medium | **Logo badge colour differs by page**: ink/navy on `/` and `/tools/ats-checker`, brand blue on `/jobs` and job pages (dark: near-white vs light blue) | Site header | OBSERVED: computed badge bg `lab(94…)` on `/` vs `lab(72 … -37)` on `/jobs` in dark; screenshots in light | `brand` token: "The action colour: Apply, Send, the active tab, **the logo badge**" | Use `bg-brand` on the marketing header badge too (or amend DESIGN.md if navy was intended there) |
| Medium | **Header differs between public pages**: landing/ATS header has no divider and a wider container; jobs/job-page header has a hairline and a narrower one; landing says "Log in", others "Sign in" | `/`, `/tools/ats-checker` vs `/jobs`, `/jobs/[id]` | OBSERVED (screenshots) | "Reach for an existing shell before inventing a layout." | One public header component for every signed-out page |
| Medium | **Phone: job titles squeezed** in the jobs list. The "Your match — sign in" pill keeps its full width, so titles wrap to 4-5 lines in ~145 px ("Senior Revenue Recognition Coordinator I – (OTC Contract Setup, Billing)" takes 5 lines) | `/jobs` at 360 px, both themes | OBSERVED (360 px screenshots) | 360-px phone is the stated design target ("legible on a 360-pixel-wide phone") | Below `sm`, drop the pill to its own line under the meta, or shrink it to a lock icon with an `aria-label` (DESIGN.md: "a repeated control is an icon with a title and an aria-label") |
| Medium | **Tap targets under 44 px on a phone**: header logo link 89×32 on every page; job-title links in `/jobs` list 144×22; "Sign in" text link in the jobs footer 39×14; "More at Bosch Group" links 303×40; "Get started with Jobinko" link on ATS page 160×16 | `/`, `/jobs`, `/jobs/[id]`, `/tools/ats-checker` | OBSERVED (Pixel 5 emulation, `pointer: coarse` true; measured bounding boxes) | "≥ 44×44 CSS px under @media (pointer: coarse) — … nav links, links drawn as controls" | Make the whole job row the link (it already looks like one), and give the logo link `min-h-11`. Inline prose links are arguably exempt |
| Medium | **Hero example card truncates its own title** at phone width: "Customer Succ…" | `/` at 360 px | OBSERVED (360 px dark screenshot) | Showpiece should read cleanly at 360 px | Stack the score panel under the details below `sm`, or allow two lines |
| Low | **Radius outside the scale**: `rounded-2xl` (23.04 px = 1.44rem) on the landing example card, the three feature cards and the jobs list container | `/`, `/jobs` | OBSERVED (computed `border-radius`) | "Don't add a radius outside the `--radius` scale" (scale tops out at xl 1.12rem); role-card spec is `radius.xl` | Use `rounded-xl` |
| Low | **Three-card feature row** (icon in a tinted circle + bold title + one line, ×3) is the most recognisable generated-site layout | `/` below the hero | OBSERVED | Brand & Style: "This must not look like a generic AI product" | Replace with one real product moment (a reason line, an Insights snippet) or cut it; the hero card already sells the idea |
| Low | Phone header on `/` hides the "ATS checker" link (only "Log in" remains); on `/jobs` it stays | `/` at 360 px | OBSERVED | Shell consistency | Keep the free tool reachable from the phone header; it is the no-sign-up entry point |
| Low | Raw employer data in the company box: "hosur road bangalore, Bengaluru, coimbatore, Sanand, telengana" (duplicate city, lowercase, misspelling) | `/jobs/0b377dca-…` | OBSERVED | Content quality | Normalise and de-duplicate cities before display |
| Info | Phone job page has a sticky bottom bar ("My match score" / "Apply") | `/jobs/[id]` at 360 px | OBSERVED, works as intended | — | None |

### Passed (checked against DESIGN.md)

- **Dark theme renders on production** on all 7 pages, no sideways scroll at 360 px. Body background ≈ `#091018`, matching the dark `background` token. OBSERVED.
- **Fonts:** only Public Sans (+ JetBrains Mono on `/`), as specified. OBSERVED.
- **No gradient, glow, glass or orb** anywhere on public pages, either theme. OBSERVED.
- **One accent hue**; green appears only on the score ring. Primary button inverts (ink on light, near-white on dark) exactly as the `primary` token says. OBSERVED.
- **Copy honesty:** ATS page states "No sign-up, no email, ₹0" and "Nothing is stored" in the rail rather than per field, per the "explanation belongs once in the rail" rule. OBSERVED.

## Scores

| Category | Grade | Why |
|---|---|---|
| Visual hierarchy | B | Clear single CTA; hero card is the anchor |
| Typography | A | One family, consistent tracked headings |
| Spacing & layout | C | Off-scale radius, two header shells, squeezed phone list |
| Colour & contrast | B | Tokens followed; logo colour inconsistent. Contrast ratios not re-measured here: `theme-contrast.test.ts` covers 42 pairs per theme |
| Interaction states | B | Focus and hover not exhaustively probed (no forms used) |
| Responsive | C | No overflow, but tap sizes and title squeeze |
| Content | C | Score without reason (a product rule, not taste) |
| AI slop | B | Feature-card triplet only |
| **Design score** | **B** | |

## Skill steps refused or skipped

- **Clean-tree gate** (skill wanted to commit or stash the founder's uncommitted doc edits before starting): refused. Chose "abort the fix path, audit only". Logged here.
- **Fix loop, commits, TODOS.md update, DESIGN.md export offer**: refused (report-only).
- **impeccable detector install offer / cross-project learnings question / Codex outside voice**: not run; safest option (no install, no config change, no third-party call).
- Screenshots stored outside the repo (session scratchpad), so this report has no image links.

**Status: DONE_WITH_CONCERNS** — signed-in screens (the feed, résumé, tracker) still unchecked in dark on production; they need the founder signed in.

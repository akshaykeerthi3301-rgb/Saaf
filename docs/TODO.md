# Jobinko to-do list

Last updated 2026-11-30. Tick a box when it's done. Detailed engineering records stay in `docs/ROADMAP.md`. This page is the short list.

## Only you can do these

### Now
- [ ] **Push to GitLab.** GitHub is up to date; GitLab is behind. Run: `git push gitlab main`
- [ ] **Try saved searches on your phone.** Sign in at jobinko.in, open the jobs feed, tap **Searches**. It went live today (TASK-330), but nobody has looked at it signed in on the live site yet.
- [ ] **Upload one scanned-PDF résumé on the live site.** This has been waiting since 15 Oct. Nobody has checked that the new résumé reader handles a scan.
- [ ] **Turn on two-factor login for Vercel**, the company that hosts the site: https://vercel.com/account/settings/authentication

### The paid-plan test (decided in the CEO review, 30 Nov), in this order
- [ ] **1. Ask Razorpay** whether they'll take you as an individual, and **ask an accountant** about GST. You have no registered company yet. This blocks everything below.
- [ ] **2. Move Vercel to its Pro plan** (about $20 a month). Its free plan doesn't allow commercial use, and a paid offer counts. Check their current terms first.
- [ ] **3. Set the goal and the stop date**, for example "5 payers in 60 days, otherwise stop".
- [ ] **4. Send the ₹299 founding-member pre-order link** to your 5–8 users, with a full refund if the plan never launches. Note every reply in `docs/LAUNCHES.md`.

### Résumé reader (TASK-329)
- [ ] **Apply database update 0056** (`supabase/migrations/0056_resume_engine_shadow.sql`) in the Supabase SQL editor — or tell Claude "apply 0056" and it will do it with you signed in. Until then, the reader comparisons are not being kept.
- [ ] **Write down the right answers for your test résumés** (job title, employer, years, city for each). Without them nobody can say whether the new reader is better than the old one.

### Decisions waiting on you
- [ ] **Where should the "Check your résumé" link go on narrower screens?** (TASK-331) It disappears on anything under 1280 pixels wide, the same problem saved searches had.
- [ ] **Funding:** the KSUM and Startup India session (plan in `docs/FUNDING-READINESS.md`).

### Parked: referral outreach (spec `docs/REFERRAL-OUTREACH-SPEC.md`) — only when research and funding are ready
- [ ] **Decide D1–D3:** buy strangers' work emails? send from users' Gmail? LinkedIn drafts only (recommended) or automated?
- [ ] **Find and save HAPPPY's Terms and Privacy Policy** (their /terms page is missing; likely shown at sign-up).
- [ ] **Decide whether to buy the $6.99 trial** — with a spare Google and LinkedIn account only, never your real ones.

### Optional
- [ ] Update Apple's developer tools so Homebrew works again: `sudo xcode-select --install`
- [ ] Give gstack an image key so its design reviews can draw mockups: `~/.claude/skills/gstack/design/dist/design setup --provider gemini`

## Claude can do these when you say go

### Referral outreach (Phase 22) — PARKED; when unparked, no decisions needed for these four
- [ ] **TASK-334/335/336/337:** "Who can refer you" on each job, one draft per person, the extension's "Ask for a referral first" card, one-click Gmail draft.

### Small fixes found by the gstack checks
- [ ] **TASK-329, second half:** once your right answers exist, build the comparison that says which reader is more often right, then switch on.
- [ ] **TASK-331, résumé-check link:** build it once you've picked a place for it (see above).

### Paid plan, after you've done the steps above
- [ ] Draft the pre-order offer, refund promise and goal with you (paid-plan task T3).
- [ ] Add a test that two credit spends at the same moment can't both use the last credit (T5).
- [ ] Refresh the out-of-date facts in `docs/PAID-PLAN.md` (T6).

### Only if the pre-order test hits its goal
These were parked on purpose (CEO review decision D12):
- [ ] Decide the free monthly limit on AI writing.
- [ ] Decide on a paid AI account for payers.
- [ ] Add checks against people making many fake accounts with typed email addresses.
- [ ] Define what the ₹299 monthly plan actually includes.

### Housekeeping
- [ ] Upgrade Sentry, the error-reporting tool, to its next major version. It clears 5 remaining moderate warnings that only affect the build, not the live site.

## Done recently
- [x] Résumé reader comparisons are now kept permanently (code live 30 Nov; needs database update 0056 applied)
- [x] Search finds whole words, so "product" no longer finds "Production" (TASK-328); landing score shows its reason and the logo is one colour (TASK-327), live (30 Nov)
- [x] Header logo and job titles big enough to tap on phones (TASK-327), live (30 Nov)
- [x] gstack installed and its checks run on Jobinko (29 Nov)
- [x] Security update live: Next.js 16.4.6, Sentry, Zod (29 Nov)
- [x] Searches menu fix, TASK-321, live (29 Nov)
- [x] CEO review of the paid plan, and design and engineering reviews of TASK-330 (30 Nov)
- [x] Saved searches reachable on every screen size, TASK-330, live (30 Nov)
- [x] Everything pushed to GitHub (30 Nov)

# Handoff — what Saaf still needs from you

---

## ✅ 2026-11-30 — TASK-329 code is LIVE (`dpl_2srgqQfLWZfYokozTJLiJdEqxdTk`); database update 0056 APPLIED the same day (~~NOT applied~~)

The résumé-reader comparisons now get saved permanently, but only once `supabase/migrations/0056_resume_engine_shadow.sql` is run in the Supabase SQL editor. Until then the save is skipped and nothing breaks. Check afterwards with `npm run report:shadow`.

---

## ⏸ 2026-11-30 — HAPPPY Agent: PARKED by you until research + funding; spec in `docs/REFERRAL-OUTREACH-SPEC.md`

Plan in `docs/happpy-map/00-PLAN.local.md` (gitignored), ROADMAP Phase 22. Needs you: decisions D1–D3 (work-email data, Gmail sending, LinkedIn automation), saving HAPPPY's Terms, and whether to buy the $6.99 trial on spare accounts.

## ✅ 2026-11-30 — saved searches reachable on every screen (TASK-330) is LIVE, `dpl_7ZvY2HvuEyCDA9VgV8m3GZGmH8GY`

The Searches button now sits in the filter row on the jobs feed at every width, with Undo on delete. **Yours:** open the feed signed in on your phone once and tap Searches; push `main` to GitHub and GitLab.

---

## 🔶 2026-11-30 — paid plan: your test, before any code

Decided in `/plan-ceo-review`: test whether people will pay with a ₹299 founding-member pre-order (Razorpay Payment Link, full refund if the plan never launches), not by building checkout. Only you can do these, in order:
1. Check Razorpay will onboard you as an individual, and ask an accountant about GST (no registered company yet).
2. Re-check Vercel's commercial-use terms and move to Pro before sending any paid link.
3. Set the goal and stop date (example: 5 payers in 60 days).
4. Send the link to your users; log replies in `docs/LAUNCHES.md`.
Nothing is live; nothing is built. Review and tasks: `docs/gstack-runs/2026-11-29/07-plan-ceo-review-paid-plan.md`.

---

## ✅ 2026-11-29 — the Searches menu fix (TASK-321) is LIVE, `dpl_AVkRhZcdzz332tR9pTRfwch5w1Tp`

Deployed at the founder's word. Public pages checked on jobinko.in after deploy. **Yours:** open `/today` signed in on a wide screen, click "Searches" — the menu should sit fully on screen (only checked on the local site). Decide where saved searches go on narrow screens (TASK-330). Push `main` to GitHub and GitLab.

---

## ✅ 2026-11-29 — security updates LIVE (`dpl_7ZLQXGtSqxbJWhWS1xu72fs5cQbB`); ~~needed on the live site~~

The library the website is built on (Next.js 16.3.8) has a critical published security hole, fixed in 16.4.6. Whether jobinko.in can actually be attacked through it was **not tested**. Fixing it means updating three libraries, retesting and redeploying (TASK-326). **Update built and tested 2026-11-29 on branch `security-deps-2026-11-29`** (all checks pass, local site works); ~~not live until you say deploy~~ **deployed at the founder's word ("Yes, deploy it") and checked on jobinko.in.** `main` is ahead of GitHub and GitLab by this commit; push is yours. Also yours: try one scanned-PDF résumé upload on the live site (asked for since 2026-10-15, still never done). Full reports: `docs/gstack-runs/2026-11-29/`.

---

## 🔶 2026-11-29 — gstack installed on this Mac (tooling, nothing deployed)

Live on this machine: gstack's skills and its four automatic hooks, in every Claude Code project. Nothing about jobinko.in changed. Only you can do these, and both are optional:
- **Update Apple's Command Line Tools** (`sudo xcode-select --install`, needs your password). Homebrew refuses to install packages until you do; Bun was installed another way.
- **Undo it if it gets in the way:** `~/.claude/skills/gstack/bin/gstack-uninstall`, or turn off one hook with `gstack-config set skill_routing off`.

---

## ✅ 2026-11-10 14:03 IST — the UI makeover is LIVE on jobinko.in

Deployed at your word, `dpl_EYUbu8UuBRMJ4RsdupFJe4hd9hUr`. Checked on the live
site: the landing page, the ATS checker and the public jobs page show the new
light blue look. **Not checked on the live site:** anything behind sign-in, and
the dark theme — both were checked only on the local copy. **You need to:** sign
in on jobinko.in and look at your feed once; and decide whether to push the code
to GitHub/GitLab (it is not pushed — this computer holds the only copy of the
last eight commits). To undo the deploy, Vercel can roll back to the previous
one (`dpl_95hSK2RqJPCErXzdDHD9pE7ukk8E`) in one click.

*The entry below was written before the deploy; "nothing is live" in it is superseded.*

## 🔶 2026-11-10 (later) — the UI makeover is built and waiting for your eyes

**Nothing is live.** "Live" means on jobinko.in, and jobinko.in still shows the
purple. The new look exists only on this computer, on a branch (a separate copy
of the code) called `ui-makeover`. It was not pushed anywhere and not deployed
(put on the live website).

**What you will see:** a light, quiet-blue Jobinko by default, and a dark
version that follows your phone or laptop setting. No purple, no gradient, no
glow. A switch — Auto / Light / Dark — is in the account menu (your initials,
bottom-left).

**You need to:**
1. **Look at it.** Start the local site and open `/today`. Try the switch. Try it
   on your phone-sized window. Screenshots are in `docs/ui-makeover/`.
2. **Read "Decided by default"** in `docs/UI-MAKEOVER-DECISIONS.md` §4 — nine
   choices made without you, each with how to undo it. The two that matter most:
   light is now the default (you had asked for dark in September), and the colour
   is blue rather than the teal or indigo you were shown before.
3. **Say yes or no.** If yes, the branch has to be merged and deployed before
   anyone sees it. If no, say which of the nine to reverse.

**What was checked (second pass, same day):** 32 of the 34 pages, in both light
and dark at phone width, with every piece of text measured against its
background. One problem turned up (amber labels slightly too faint in a job's
detail) and was fixed. Pop-ups, the filter drawer and the theme switch were
tried. Low-score cards were seen and look as intended.

**Third pass, same day:** the three AI tools were opened and look right in both
themes; the Résumé page no longer scrolls sideways on a phone; every card below
the top band now says why (37 of 37, was 34); the app icon shows "J".

**What was not checked:** the later steps of the résumé tailor (they generate a
résumé), two onboarding steps, the browser extension, a real phone outdoors.

**Still to know:** the security header (CSP) is in report-only mode today; before
it is made strict, the tiny theme script needs adding to its allow-list.

---

## 🔶 2026-11-10 — the UI makeover brief (superseded by the entry above: the makeover is built)

**Nothing is live and nothing in the product changed.** The purple you dislike is
still exactly as it was on the website.

**What exists:** `docs/UI-MAKEOVER-BRIEF.md`. Everything below the horizontal rule
in that file is one message to paste into Claude Fable 5.2, pointed at this repo.
It hands over the whole makeover — colour, type, spacing, motion, the job card —
with creative freedom but a hard requirement that every choice is backed by
evidence it writes down.

**You need to:** open the file, read §2 (your own words — correct them if I got the
intent wrong), then paste from the rule onward into Fable 5.2 and let it run. It is
told to work on a branch called `ui-makeover`, to never wait on you, and to never
push or deploy. When it finishes, the review is yours: the branch has to be looked
at and merged before any of it reaches jobinko.in.

**Worth knowing before you read it.** Three things were measured first: the purple
really is near the brightest a screen can show (saturation 0.288 against the 0.12
your own design doc specified); your design doc already banned the purple gradient
in writing before it shipped; and colour lives in six values in one file, so this is
cheap to change. One thing was found by accident: the app is hardcoded to dark mode,
so the entire light colour scheme is dead code nobody can see. The brief asks Fable
to decide its fate rather than leave it.

---

## ▶ NEXT SESSION STARTS HERE — government funding (decided 2026-10-16)

**Read first:** `docs/FUNDING-READINESS.md` (the honest read, the real KSUM and Startup India numbers, §7 your answers and the dated steps). **Where things stand:** no company yet; you are in Kerala; no co-founder or advisor; 5–8 real users; no college chosen. **First moves, in order:** (1) a CA about the company form (OPC vs Pvt Ltd vs LLP — you have no co-founder), (2) DPIIT recognition and a KSUM Unique ID, (3) a lawyer's one-page note on the data sources, (4) pick one Kerala college or community and get the first 100 users. **What Claude can draft in the session:** the questions for your CA, the KSUM Idea Grant application, a one-page investor/grant deck, the user-interview write-up.

**2026-10-16 (later) — startup-potential assessment written: `docs/STARTUP-POTENTIAL.md`.** It adds the comparables, four "who pays" models (recommended: colleges as the free channel, employers as the later payer), a funding map and a 14-day plan. **You need to:** log in to `grants.startupmission.in` and read the live Idea Grant form and deadline (I could not see it), meet the CA, choose one college, write up the 5–8 users, and decide who the payer is. Nothing was deployed or changed in the product.

**The product is in a stable state to build that on:** deployed (`dpl_95hSK2RqJPCErXzdDHD9pE7ukk8E`, jobinko.in), 32,133 open jobs after the first weekly clean-up, `CAREER_SITES` set, the weekly job scheduled Sundays 20:00 UTC. Nothing is half-done: no branch is unmerged (`main` is the live code), no database change is pending. **Open, none urgent:** GitLab runner secrets, the terms review (Amazon and the Oracle-hosted employers), checking the signed-in feed, an optional −26-line tidy (TASK-319).

---

## ✅ 2026-10-16 (night) — the weekly job ran: 10,711 old jobs gone; the site was redeployed with the fix

**Live:** the first weekly run happened on your word. **Open jobs 42,844 → 32,133** (10,711 deleted — the 25% cap), no duplicates, 24,640 new listings that week. The first attempt hit the database's time limit and changed nothing; I rebuilt it in small batches, applied that, and **redeployed** (`dpl_95hSK2RqJPCErXzdDHD9pE7ukk8E`). About 6,900 jobs older than 90 days are still waiting; Sunday's scheduled run takes them. The database size still reads ~268 MB (Postgres reuses freed space instead of shrinking), so the room is there for new jobs.

**You need to:** (1) the funding steps in `docs/FUNDING-READINESS.md` §7 — this week: sit with a CA about the company form (you have no co-founder, which matters for a Private Limited), and pick one Kerala college or community; (2) the earlier opens: GitLab runner secrets, the terms review, check the signed-in feed.

---

## 🔶 2026-10-16 (evening) — `CAREER_SITES` is set and live; a funding plan is written

**Live:** the setting is in Vercel Production and the site was redeployed (`dpl_6Cjae6F7VDToYLFjcwF96kqXqUbh`, jobinko.in). Amazon and Oracle jobs can now refresh. **Not changed:** the weekly job's first run is still Sunday 20:00 UTC.

**Written, not a decision yet:** `docs/FUNDING-READINESS.md` — my honest read (not ready for investors; ready for grants after paperwork) and a 6-month government-first plan with the real KSUM and Startup India numbers.

**You need to:** answer five questions at the end of that document (is there a company, where; are you in Kerala; any co-founder/advisor; how many real users; which college you could reach in two weeks). Then the first four steps are: Pvt Ltd, DPIIT recognition, KSUM Unique ID, a lawyer's one-page note on the data sources.

---

## ✅ 2026-10-16 — DEPLOYED (`dpl_9yXqkHwsTX8jRwJ1J2AV5AgsorSA`, live at https://jobinko.in)

**Live vs written:** everything from the last two days is now **live**: the new employers' jobs (PwC, Barclays, Amazon, JPMorgan…), the duplicate rule, the 90-day age rule and the weekly job. Checked as a visitor: public pages load, signed-in pages redirect, the weekly route is locked (401), and a search for PwC and for Amazon returns real jobs. **Not checked:** any signed-in screen.

**Two things are still yours:**
1. **Switch on Amazon/Oracle refreshing:** in Vercel → Project `saaf` → Settings → Environment Variables, add `CAREER_SITES` = `amazon,oraclehcm` (Production), then redeploy. Say "set it" and I will do both. Until then those jobs stay but go stale.
2. **The weekly job's first run is Sunday 01:30 IST (Monday)**; it deletes up to ~10,600 jobs older than 90 days, then the rest the week after. If you would rather watch it, say "run the weekly now" and I will run it and show you the report; or change the 90 days first.

**Still open, unchanged:** GitLab runner secrets (the nightly update on Vercel only reads ~60 boards a night), the terms review, and checking the signed-in feed tomorrow.

---

## 🔶 2026-10-16 (Phase 21 closed) — duplicates gone, weekly freshness job built; deploy to switch it on

**Live vs written:** in your database now: the 448 duplicates are **deleted**, and the weekly function (`weekly_housekeeping`) and its history table are **created and locked down** (only the server can run it). **Written but NOT deployed** (branch `scale-free-plan`): the weekly schedule, the rule that stops old and duplicate jobs coming in, the Amazon/Oracle/Workday readers and every ingest change from the last two days. Phase 21: **36 of 43 tasks done; the 7 left all need you.**

**What the weekly job does** (Sundays 20:00 UTC once deployed): (1) lists what arrived that week — total, by source, the 25 employers with the most; (2) removes any duplicate; (3) deletes the oldest jobs — posted more than **90 days** ago, oldest first, never one you track in an application, **at most a quarter of the index per week**. The ingest also refuses jobs older than 90 days, so deleted ones don't come back. Today 17,641 of 42,844 jobs (41%) are older than 90 days, so the first run deletes ~10,600 and the next week the rest. 90 days is my choice — tell me if you want 60 or 120.

**You need to (in this order):**
1. **Deploy the branch** (RUNBOOK) and in Vercel add `CAREER_SITES` = `amazon,oraclehcm` (TASK-297).
2. **Run `npm run weekly` once yourself** after deploying and read the numbers it prints; then the Sunday schedule takes over (TASK-315). I held back the first deletion on purpose: the old live code would re-add what it removed.
3. **Optional, but it fixes a real gap:** the nightly update on Vercel only reads ~60 boards a night; the full registry has ~2,000. `.gitlab-ci.yml` runs the whole thing in ~30 minutes. To switch it on: GitLab → Settings → CI/CD → Variables, add `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (masked + protected — never paste it to me), then add a daily pipeline schedule (TASK-291).
4. **Tomorrow:** sign in and check the feed shows Amazon / PwC / Barclays jobs (TASK-300).
5. **Have a lawyer read** Amazon's and the Oracle-hosted employers' terms before a public launch (TASK-299).

---

## 🔶 2026-10-16 (later) — cleanup done; duplicate rule written; 448 duplicates await your yes

**Live vs written:** the non-public-site cleanup is **done in your database** (23 boards switched off, 254 jobs deleted — as you approved). The **duplicate rule is written but NOT deployed** (branch `scale-free-plan`). **448 duplicate jobs are still stored.**

**Your decisions, recorded:** no MBA / campus filter in the app — those jobs show up and get scored like any other (nothing to build); duplicates get removed and a function stops new ones.

**You need to:**
1. **Say "delete the 448 duplicates"** — I counted them (none is in anyone's application tracker). I keep one copy of each (the one on the employer's first career site) and delete the rest. The safety check blocked me from doing it without your explicit words naming that step.
2. Deploy the branch and set `CAREER_SITES=amazon,oraclehcm` in Vercel (still open) — the duplicate rule only starts working after that.
3. Check the feed tomorrow as a signed-in user.

---

## 🔶 2026-10-16 — the strongest MBA recruiters now load every corporate role; one cleanup needs your OK

**Live vs written:** in your database now — **43,516 open jobs, 267 MB of 500**. The code is **still NOT deployed** (branch `scale-free-plan`).

**Done:** PwC, Barclays, Citi, Morgan Stanley, State Street, MUFG, Mastercard, BlackRock, Capital One, Diageo, Mars, Salesforce, Cisco, Intel, Amgen, AstraZeneca, GSK, Maersk and the rest of my 38-employer shortlist now load **every corporate role**, not just management and trainee ones (+2,940 jobs). The list is my judgement — tell me names to add or take out.

**One thing needs your OK — a mistake of mine to clean up.** Earlier I loaded some career sites whose own names say the postings are not for the public (PwC "NonPublic_Postings", Morgan Stanley "private", Vanguard "contractors_restricted", several "agency" and "internal" sites — 22 in all). The ingest now skips them. But the jobs already stored from them (several hundred) are still in your database, and I was **blocked** from switching those sites off and deleting those jobs without your say-so. **Say "approve the cleanup" and I will do it** (it only touches those 22 sites and their jobs).

**Still open from before:** deploy the branch + `CAREER_SITES=amazon,oraclehcm` in Vercel; check the feed tomorrow; terms review; no "MBA / campus" filter exists in the app yet (say if you want one).

---

## 🔶 2026-10-15 (MBA / IIM / IIT fresher jobs) — a missed class of employers found and loaded

**Live vs written:** ~3,000 new jobs are **in your database** (open jobs 40,576; database **249.8 MB** of 500). The code is **still NOT deployed** (branch `scale-free-plan`).

**What I found:** my earlier job-reader had been marking big banks, consultancies and FMCG companies as "no India jobs" because they list India city by city (Mastercard, Citi, Barclays, PwC, Genpact…). I fixed it and re-checked 6,604 company career sites: **471 new employers**, loaded under a rule that keeps management roles (₹12 LPA+) **or** trainee / graduate / campus / early-career / associate / business-analyst roles. New in your index: PwC 447, Amgen 218, Genpact 187, State Street 119, HPE 106, Barclays 97, Morgan Stanley 89, MUFG 83, and hundreds more.

**Honest limit:** the IIMs and IITs hire through campus placement cells, not public job pages, so the "campus hiring" proper is mostly not online. What these employers do publish is the year-round graduate / trainee / associate lane — that is what was loaded. Before this, the apparent "MBA jobs" in your index were mostly two staffing boards (Endeavor 2,642, Weblee 318).

**You need to:**
1. **Choose how much more to load** (about 150 MB is still unused): (a) let in every corporate role at the strongest MBA recruiters (PwC, Barclays, Mastercard, Citi, Morgan Stanley…) — the biggest addition; (b) add senior individual-contributor titles; (c) keep as is.
2. **Deploy the branch** and set `CAREER_SITES=amazon,oraclehcm` in Vercel (still open from earlier).
3. There is **no "MBA / campus" filter in the app yet** — say if you want one built.

---

## 🔶 2026-10-15 (last) — management-roles fill is LIVE in the database; 400 MB cannot be reached this way

**Live vs written:** the management-level jobs are **in your database** (open jobs 37,568; database **234.8 MB** of 500). The **code is still NOT deployed** (branch `scale-free-plan`).

**What happened:** I built the "management roles above ₹12 LPA" rule (stated pay if the posting has it, otherwise a guess from the job title) and ran it on the big employers I had held back plus 13 newly found career-site employers. It admitted only **579 jobs** — Kotak 50, Tata Capital 152, Adani 170, Aster 49, Marriott 49, Hilton 36, Havells 21 and the rest. **That is the honest ceiling:** there are not tens of thousands of lawfully readable management openings, so about **165 MB stays unused**. I did not pad it with non-management jobs.

**Your decision (pick one, or say "leave it"):**
1. **Widen the rule** to senior individual-contributor titles (principal, staff, architect, lead) — they also pay above ₹12 LPA and would add the most.
2. **Lower the pay line** or allow "Assistant Manager" at corporate employers.
3. **Build a reader per big employer** (Google, Infosys, TCS, Wipro, Cognizant, Accenture, HCL). None publishes a public job feed; each is its own project and needs a terms check.

**Still needs you from earlier:** deploy + `CAREER_SITES=amazon,oraclehcm` in Vercel; terms review; check the feed tomorrow.

---

## 🔶 2026-10-15 (later) — free-plan job fill is LOADED in your database; the code is NOT deployed

**Live vs written:** the jobs are **live in your database** (open jobs 21,785 → **36,990**, +70%; database 194 → 231 MB of 500). The **code that reads Amazon and Oracle career sites is written but NOT deployed** (branch `scale-free-plan`, tests 2,172 passing). One database change (`0053`) is applied and verified.

**What is in:** +131 more companies (re-checking the ones Workable had refused), **Amazon's own careers site (1,750 India jobs)**, **67 employers on Oracle's career platform** (JPMorgan, Honeywell, Goldman Sachs, American Express, KPMG, BNY, Texas Instruments, Emerson…), and the **four staffing boards you chose (8,326 jobs)** — those are on the "staffing agency" list, so the existing switch can hide them.

**You need to:**
1. **Deploy the branch** (RUNBOOK) **and add one setting in Vercel: `CAREER_SITES` = `amazon,oraclehcm`.** Without both, tonight's automatic update cannot refresh Amazon/Oracle jobs (they stay, they just go stale).
2. **Decide the seven big employers I held back (~12,000 jobs):** Kotak 4,099 · Aster Healthcare 2,430 · Tata Capital 2,296 · an unidentified Kerala branch network 1,773 · Adani 980 · Marriott 892 · Hilton 408. They fit in the free database (≈169 MB of headroom) but are mostly branch/sales/hospital roles. Say "admit all", "admit these: …" or "leave out".
3. **Terms:** Amazon's site terms could not be found, and the Oracle-hosted employers' terms are unread. Fine for now by your decision; have a lawyer read them before a public launch.
4. Tomorrow, sign in and check that the feed shows Amazon / Honeywell / JPMorgan jobs (I could not do this — new matches are calculated by tonight's update).

**Not done:** Microsoft's careers feed turned me away after one request, so I did not use it. Google, Infosys, TCS, Wipro, Flipkart, Cognizant have no public job feed I could use lawfully; each would need its own reader and a terms check.

---

## 🔶 2026-10-15 — job-volume plan written (a document, nothing live)

**Live vs written:** `docs/job_scaling_blueprint.md` is **written only**. No code, database update or deploy was made.

**What it says:** 5 million jobs cannot be reached lawfully; about 1 million is the ceiling anywhere. The plan is a ladder: ~50k on the free setup → ~156k on a paid database → ~1M after finding ~20,000 companies.

**You need to decide (§0 of the blueprint):**
1. Accept the ladder instead of 5M.
2. Keep LinkedIn/Naukri locked (my recommendation) or ask a lawyer about reversing it.
3. Pay for Supabase Pro ($25/month) — nothing past ~50k jobs fits the free database. Vercel Pro ($20/month) is **not** needed for more jobs; it is needed only if you start charging users, because Vercel's free plan is non-commercial. ~~Advertising a paid plan also needs Vercel Pro~~ — that was folded into this item by mistake and is a separate, later decision.
4. Allow non-India jobs (changes the India-first promise).
5. Later, after I test the options: which always-on machine runs the nightly update (GitHub's is disabled on your account).

---

## 🔶 2026-10-15 — résumé parsing: audited, hardened, still not live

**Live vs written: DEPLOYED 2026-10-15, `dpl_Ah1RsuccifHXz8FkL7YbDsrZu19Z`, serving https://jobinko.in** (status Ready; anonymous checks passed: public pages 200, signed-in pages 307 → /signin, /api/dev-signin 404, icons PNG). It is running in 'shadow' mode: the old reader keeps answering every upload; only scans and 'Print to PDF' files behave differently (they are now read instead of refused). **NOT verified live:** that the scan reader actually runs on Vercel — nobody has uploaded a scan there yet. Git: not pushed to GitHub/GitLab.

**What changed since the last note:** the new reader was cross-checked six ways and fixed wherever it was wrong (full list: PROJECT-STATE Stage BN, Round 2). On 120 made-up résumés with known answers it now gets every check right; the honest first-sight score on a set I had not tuned for was **98.3%**. Four of your own résumés also score 83 → 90 in the ATS checker because dates are now read correctly.

**Two decisions you made are built in:** scans are read inside our own app; internships/fellowships/short projects never count toward 'years of experience'.

**You need to:**
1. **Open `output/reports/pilot_audit_sheet.csv`** and mark your 9 résumés OK / WRONG / MISSING (about 2–3 hours). It now also shows how each total was found, your career gaps (your MBA gap is labelled 'falls inside a period of study'), and warnings. This is the only real answer key we can get. It is not tracked by git — it holds your details.
2. **The volunteer folder is still empty** (`tests/fixtures/resumes/indian_volunteers/`). About 30 people's redacted résumés + written consent are what would let us claim anything about Indian résumés beyond yours.
3. **~~Deploy it~~ — done. Now do the test that matters: sign in to https://jobinko.in and upload a scanned or 'Print to PDF' résumé** (the file `uw-law.pdf` from `bench/corpus/samples/` is one; or print any résumé via File → Print → Save as PDF on a Windows PC). If it reads, good; if it shows the old 'no text' message, the scan reader is not running on Vercel — set `RESUME_ENGINE=off` and tell me; nothing else is affected. I verified the packaging with a production build here, but **not on Vercel itself**.
4. After a week in shadow mode, ask me to read the `resume_engine_shadow` log lines; if the new reader agrees or fills gaps, we set `RESUME_ENGINE=primary`.

---

## 🔶 2026-10-12 (City, second fix) — extension 0.18.6

**Why 0.18.5 did not work, and what I did differently:** I had built it against a stand-in page I made from a guess. This time I opened your real Swiggy tab and watched it. Three real causes: the City list uses non-standard tags my code could not see (so it kept retyping new spellings for ~50 seconds), the box keeps its own copy of the text and a plain 'set the value' was ignored (this is also why **Phone number** stayed empty), and clicking an item does nothing — only the arrow-down + Enter keys choose. **All three fixed**, and I checked each directly on the live page (City picks 'Bengaluru, Karnataka, India'; the phone box accepts your number and shows it as valid).
**You need to:** press ↻ reload on Jobinko (files already in `~/Downloads/jobinko-extension 2`), **reload the Swiggy page**, press Autofill. Expect First/Last name, both emails, City 'Bengaluru, Karnataka, India', Phone, and the résumé. Not yet seen end to end with the real extension — only the reload lets me confirm, so tell me what the page shows.
**Note:** while testing I typed your city and phone into the Swiggy form myself (nothing submitted).

---

## 🔶 2026-10-12 (City dropdown) — extension 0.18.5

**What was wrong:** on the Swiggy page the City box is a type-ahead (you type, a list appears from the site's server). The extension typed once, waited under a second, and only accepted an exact match — so "Bengaluru" against "Bengaluru, Karnataka, India" stalled, and one stuck box could hold up everything after it. **Fixed for every dropdown:** it now waits for the list, picks the closest match (Bangalore/Bengaluru, Gurgaon/Gurugram… all understood), and if nothing fits it clears the box, leaves it for you and carries on with the next field.
**You need to:** press ↻ reload on Jobinko (the new files are already in `~/Downloads/jobinko-extension 2`), open the Swiggy page and press Autofill. Check the City reads "Bengaluru, Karnataka, India". If any box is still wrong, send a screenshot.

---

## 🔶 2026-10-12 (SmartRecruiters) — extension 0.18.4

**Why Autofill was greyed out on the Swiggy page:** that page keeps every field inside hidden 'web component' boxes, and the extension could not see inside them — so as far as it knew there was no form. **Fixed for any such site.** The new files are already in `~/Downloads/jobinko-extension 2`.
**You need to:** press ↻ reload on Jobinko, open the Swiggy page, and the panel should appear on its own with Autofill enabled. Press it. It fills first and last name, email (and confirm email), picks your city from the list, and attaches your résumé to the Resume box. **Heads-up:** attaching the résumé uploads it to SmartRecruiters immediately. Phone stays empty until you add one to your Jobinko profile; the 'tell the company about your interest' box is yours to write. Tell me what it misses — the lower part of that form (experience, education, questions) I could not see.

---

## 🔶 2026-10-12 (follow-the-page fix) — extension 0.18.3

**Fixed:** the panel now follows the page as it changes — a different application, a step that needs no account, a page that only becomes an application later. The 'Account creation & Autofill' wording and the sign-up box show only where an account is needed. It was also fixed for a case I found on your real Workday page, where the sign-up box never appeared after Apply.
**The new files are already in `~/Downloads/jobinko-extension 2`.** One click left for you: press the round reload ↻ on Jobinko in your extensions page (I cannot press it for you), then try the new application.

---

## 🔶 2026-10-12 (last) — extension 0.18.2 is already in your extension folder

I copied the 0.18.2 files into `~/Downloads/jobinko-extension 2` (the folder your browser loads). **One click left for you:** open the extensions page, find Jobinko, press the round **reload ↻** arrow (or restart the browser). I cannot press it — my desktop tool can only look at browsers, and I do not get around that.
Then, on the Alteryx job: press **Autofill** → the centred pop-up appears → **Sign-up Information** → save your password (you type it) → **Update** → press **Account creation & Autofill**. Creating the account and typing the password are yours; send me a screenshot of what the page does after.

---

## 🔶 2026-10-12 (fix) — extension 0.18.1: the pop-ups were drawn off-screen; fixed

**What was wrong:** since 0.16.0 every pop-up (Your autofill information, résumé picker, cover letter) opened as a narrow strip pushed off the left edge — my error: a style rule gave them the panel's width. **Fixed in 0.18.1.** Measured against the screen with the panel on the right and on the left, at two screen sizes, and on the real Alteryx Create Account page; screenshots read.
**You need to:** download 0.18.1, replace the folder, reload it on chrome://extensions, then press Autofill on the Alteryx job: a centred pop-up 'Your Autofill information' on Sign-up Information should appear. If anything still looks wrong, send a screenshot — it is measurable now.

---

## 🔶 2026-10-12 (final) — extension 0.18.0: editable pop-up, cover letters

**New:** **Your autofill information** — every tab is now editable with its own **Update**: Personal, Education (add / remove, GPA, major), Work Experience (job type, summary), Skills (chips), Equal Employment (tap to pick / Decline), Preference (pay, and **Anything else we should know?**). Saves go to the same place the Profile page saves. **Cover letter** row under Résumé: **✦ Generate cover letter** writes one from the job on screen (checked against your profile); read it, change it, fill any [Blank], press **Use this letter**. From then on Autofill types it into a cover-letter box or attaches it to a cover-letter upload on that application. **Download** gives a Word file.
**Verified in a real Chromium:** 24 checks on editing and cover letters (your real data loaded; saves stubbed so your profile was not changed), plus every earlier scenario. **Not verified:** the saves against your real account, a real employer's cover-letter box, your own browser.
**You need to:** download 0.18.0 and reload it; try one edit in the pop-up (e.g. add your phone type) and check it on the Jobinko Profile page; generate a cover letter on a real job and tell me if a real form's cover-letter box misbehaves.

---

## 🔶 2026-10-12 (very last) — extension 0.17.0: the Jobright audit, and what now matches

**New in 0.17.0:** ⚙ opens **Settings** (Autofill After Page Turn — Automatically is the default — and Default Plugin View); the **Résumé** row opens **View & Select Your Resume** (your résumés, PRIMARY badge, Apply without resume, preview, Download, Continue); **Your autofill information** now shows your real Education, Work Experience and Skills and lets you save expected/current pay; later steps of an application (Workday's My Information → My Experience → …) are filled by themselves.
**Not the same as Jobright (said plainly):** editing Education/Work/Skills/Personal inside the pop-up (edit on the Jobinko profile), cover letters in the extension, 'Anything else we should know?', credits, 'Choose version', the Feedback button. The full table is in PROJECT-STATE, Stage BG.
**Verified in real Chromium:** 38 checks across Settings, automatic page-turn, the picker, the pop-up and account creation (test pages, fake two-step application) + a dry run on the real Workday Create Account page. **Not verified:** the real Workday button press, later REAL Workday steps, your browser.
**You need to:** download 0.17.0 and reload it once. Updating means replacing the folder each time because the extension is not on the Chrome Web Store; listing it there would make updates automatic — say if you want that set up (it needs your Google developer account).

---

## 🔶 2026-10-12 (night, last of all) — extension 0.16.0: Jobright's pop-up and one button, 'Account creation & Autofill'

**What I saw in your browser:** Jobright asks for your sign-up password BEFORE any site, in 'Your Autofill information → Sign-up Information' (email, password with an eye, a live 5-rule list, 'stored in your browser'), and gives you ONE button on the job page, 'Account Creation & Autofill'. Jobinko now has the same: click **Your autofill information** in the panel → **Sign-up Information**, save the password (12+ characters, upper, lower, number, special — the list ticks as you type), press **Update**. The main button then reads **⚡ Account creation & Autofill**.
**One switch you decide:** 'Also tick the site's I-agree box for me' — OFF by default (the box is outlined and the button waits). Turn it on to make Workday truly one click; it only ever ticks an agreement/terms box, never a marketing one.
**Verified:** a real Chromium on a test sign-up page (20 checks) and a dry run on the REAL Workday Create Account page (it finds the email box, both password boxes, Workday's agreement box and its Create Account button; nothing was typed or pressed). **Not verified:** the real press of Workday's button; later steps; your Chrome.
**You need to:** download 0.16.0, replace the folder, reload on chrome://extensions. Open the Alteryx job, open Sign-up Information, save a password (+ the switch if you want), press the main button. Tell me exactly what the page does after the press — that is the one thing I could not test.

---

## 🔶 2026-10-12 (night, final) — extension 0.15.0: one saved password, one-click create account / sign in

**Now:** on a create-account or sign-in page the Jobinko panel asks you ONCE for a password (10+ characters; upper, lower, number, symbol). After that, one button fills your email and that password and presses the site's own Create Account / Sign in. The site's own 'I agree' box is never ticked for you — it is outlined; you tick it and press the same button again. The password stays in this browser only and is never sent to Jobinko; 'Change password' / 'Remove it' are in the panel. **Risk you chose:** the same password on many employer sites — use one you use nowhere else.
**Verified in a real Chromium on a test sign-up page** (14 checks, test password). **Not verified:** Workday's real button; steps after sign-in; your own Chrome.
**You need to:** download 0.15.0 from the Profile banner, replace the folder, reload on chrome://extensions. On the Alteryx Create Account page press **Save it and create my account**, tick Workday's box, press the button again; verify your email if asked; then press Autofill on each next page and tell me where it still misses.

---

## 🔶 2026-10-12 (night, last) — GPA, Experience Summary, and Jobright's mandatory fields · extension 0.14.0

**Now:** GPA, Major and Experience summary exist in the Education and Work pop-ups; LinkedIn/GitHub/Portfolio sit in the Personal pop-up. Required (red *) are exactly the fields Jobright marks. 'Decline to state' counts as an answer for the voluntary questions. The extension (0.14.0) also fills GPA.
**Done (2026-10-12, founder-approved):** the résumé reader's school/degree swap is fixed (TASK-244), and your saved primary résumé's two education entries were corrected in the database (school, degree and major; dates kept) — read back from the database and seen on the live profile page. Only `sections.education` was changed; the résumé's text, experience and score were not. Backup of the old entries: scratchpad `education-backup.json` (session-local). Work entries that have no job type will ask for one the next time you edit them.
**Verified:** tests; the pop-ups in the local browser; the extension flows. **Not verified:** pressing Save/Update on your real data; GPA on a real employer form.
**You need to:** after the deploy, fix the two education entries, pick a job type on your work entries, fill the starred Personal and Employment questions, then download 0.14.0 and reload it on chrome://extensions.

---

## 🔶 2026-10-12 (night, later) — profile: everything Jobright collects, in tap-to-pick pop-ups · extension 0.13.0

**Now:** Profile → Personal Info has middle name, phone type, country, state, county; the Employment pop-up is rows of tap-to-pick chips with Jobright's own choices (gender, pronouns, race, sexual orientation, Yes/No questions, 'Decline to state'), plus 'legally authorised to work in India', 'sponsorship' and 'relocate'. The extension (0.13.0) fills the new fields; it will not give your Indian work-permit answer to a form asking about the US or UK — those appear under 'Questions for you'. **Not added:** GPA and Experience Summary (they change the résumé itself — say if you want them).
**Verified:** the screens open and show your stored answers (local browser); tests; the extension flows in a real Chromium. **Not verified:** pressing Update/Save (I did not change your real data); your own Chrome with 0.13.0.
**You need to:** after the deploy, open Profile → Personal Info, tap Employment's pencil, set the three work questions and anything you want filled, press Update. Then download 0.13.0 from the Profile banner and reload it on chrome://extensions.

---

## 🔶 2026-10-12 (night) — extension 0.12.0: it asks you the questions it cannot answer; Workday gets further

**Now:** when a form has required questions Jobinko has no answer for (a typed answer, yes/no, a dropdown), the panel lists them under **Questions for you**. Answer once: it goes into the form and into your Jobinko answers, and the next form asking the same thing is filled for you. It never asks gender, caste, disability, passwords, consent boxes or files. On Workday the Apply button is now found and pressed, including 'Apply Manually', and it stops at Create Account without asking you to submit.
**Verified in a real Chromium:** the questions flow end to end (answers reach the form and the database; the second form is filled from them) and every earlier flow; the real Alteryx page up to Create Account. **Not verified:** any Workday step after you sign in; your own Chrome.
**You need to:** download 0.12.0 from the Profile banner, replace the folder, press reload on chrome://extensions. On the Alteryx job: press Autofill, make the Workday account yourself (Chrome offers to suggest the password), then press Autofill on each next step and tell me what it missed.

---

## ✅🔶 2026-10-12 (later) — extension 0.11.0: Autofill presses Apply itself, on any job page

**Founder's test of 0.10.0 on a real posting:** "Autofill is disabled; it tells me to click Apply on the job page. The extension should recognise the page, click Apply on its own, fill the details, and ask me to submit. Jobright and Jobinko are both in the browser." **Root causes (reproduced in his Chrome):** (1) Autofill stayed disabled until a form was already on the page; (2) on an employer's own careers page (Veeva) neither extension shows a panel — it is not on the built-in site list; (3) both panels sat on the right edge.
**Now (0.11.0, new permission `scripting`):** Autofill is enabled whenever there is a form OR an Apply button it can press; it presses Apply itself, and carries on wherever the form appears — same page, next page, or a **new tab** (a 90-second note in storage hands over); it fills with live progress, then asks **"Ready to submit?"** (Submit application / I'll review first — Submit runs the same checks: nothing required empty, no CAPTCHA, the kill switch, "applied" only on the employer's confirmation). The toolbar icon now opens the panel on **any** web page (not LinkedIn, Naukri or Jobinko) by injecting it on demand — no standing access to every site; it stays with the tab through the application. If another job extension's panel (Jobright) is on the right, ours docks on the **left**.
**Verified in a real Chromium** (`scripts/extension-e2e`: `autofill-flow.mjs`, `real-veeva.mjs`, plus regression): all five flows pass; the real Veeva → Lever flow fills name, email, phone and company on Lever's real form and stops before Submit (never pressed). **Not verified:** your own Chrome with 0.11.0 (I cannot load it there); Workday-style multi-step applications beyond the first step; sites that need email verification stop by design.
**You need to:** download 0.11.0 from the Profile banner, replace the folder, press the reload arrow on chrome://extensions (it adds a permission). Then: open a job page, click the Jobinko icon, press Autofill.

---

## 🔶 2026-10-11 (late night) — extension 0.8.0: a side panel that uses your Jobinko account

**What changed, in plain words.** The first version could not use your Jobinko login, so it couldn't save a job to your tracker or fetch your résumé, and you had to upload a PDF into it by hand. Version 0.8.0 uses your Jobinko login (the same browser), shows a **side panel** on job pages (match, Autofill, Save job, Tailor résumé, a completion bar and a list of what the form still needs), **attaches your résumé automatically**, and can **tailor your résumé for the job on the page and attach that one**. It is our own code; I did not copy Jobright's.

**How I checked:** I ran the real extension in a test browser on my side, against a mock job form, signed in as you: it connected, scored, filled, attached your résumé, saved the job to your tracker (as "Applying"), tailored a résumé and attached it. I then removed everything the test created. **What I could not check:** a real company's form, Jobright's own panel for comparison (I cannot see an extension's panel), and the live site's use of the new routes.

**You need to do:** (1) On the Profile page, **download the extension again** (the banner now says "Update") and replace the folder, then press the reload arrow on chrome://extensions. (2) Keep jobinko.in signed in in that browser. (3) Open a real posting (Greenhouse/Lever/Workable/Ashby) and try Autofill, Save job and Tailor résumé — and tell me what looks different from Jobright's panel (a screen recording of Jobright's panel on the same kind of page is the single most useful thing you can send).

---

## ✅🔶 2026-10-11 (night) — testers can now download the Jobinko extension from the Profile page

**Live once the deploy line below says so.** Profile (all three views) now opens with an "Add the Jobinko extension" banner: **Download extension** and **How to install** (six steps; Chrome makes you load it by hand because it is not in the Chrome Web Store). It is **our own extension, version 0.7.0** — I did not copy or rebrand the reference product's extension: that is their copyrighted code, and we already have a working one.

**The honest gap:** nobody has loaded this extension in Chrome yet — not me (my tools cannot install one) and not you. The first tester's try is the first real test. **Ask them to try:** install, sign in at jobinko.in, open a Greenhouse or Lever job, click the Jobinko icon, and press "Fill this application" — and tell me what happens.

**For the Chrome Web Store later:** it needs a developer account (one-time US$5) and a review; then set `NEXT_PUBLIC_EXTENSION_URL` and the banner becomes a single "Add Extension" button. If I change anything under `extension/`, I must re-run `scripts/pack-extension.sh` and commit the zip — a test fails if I forget.

---

## 🔶 2026-10-11 — the new Profile page: one database update to apply

**LIVE on jobinko.in since 2026-10-11 (`dpl_DxTkdBA9tRcHxXZJE7dsLH1bqwYt`); opened on production after the deploy and the layout renders.** The Profile page now has the reference's layout: your name and headline on the left with Profile / Personal Info / Job Preferences, and a card for each section on the right, each with its own edit panel. Everything from before (alerts, wallet, saved answers, delete account) is under **"Account, alerts & all settings"** at the foot of the left column.

**Migration 0052 APPLIED 2026-10-11 on the founder's "apply 0052"** (Supabase SQL editor, `Success. No rows returned`). Verified on production: the yellow 'database update' note is gone, and a language added through the Languages panel saved and showed after reload (then removed again). Nothing is left for you to do for this page except the résumé-entry check below.

**Check once:** Profile → Work Experience. Your older résumé was read by an older reader, so a couple of entries show a company name in the wrong place (e.g. "Go-to-Market & Growth … Bangalore" under Mind Customs). Click the pencil on those to fix them — or upload the résumé again.

---

## ✅🔶 2026-10-11 — Google sign-in no longer shows the Supabase address; Google's own name check needs one DNS record from you

**Live:** the "Continue with Google" button on `/signin` is now Google's own button. It opens Google's small window, which names **jobinko.in** instead of `adofdvkhdgifvmbuolcj.supabase.co`, and the page hands Google's signed token to Supabase (`POST /auth/google`). If Google's script cannot load (an ad blocker), the old redirect button appears instead. In Google Cloud I added `https://jobinko.in` and `http://localhost:3000` as allowed origins on the OAuth client and set the app name to **Jobinko**. **I did not sign in with Google to test it** (that is your account's action): please click the button once on https://jobinko.in/signin and read the first line of the window — it should say jobinko.in, not supabase.co. If it still shows something else, tell me what it says.

**To make Google show the name "Jobinko" and the logo (the permanent fix):** ~~Google must verify you own jobinko.in … DNS change refused by the safety check.~~ **Done 2026-10-11 on the founder's explicit "add the DNS record":** TXT record added in Hostinger (name `@`, value `google-site-verification=XVxkJLMzTNOhHX87ToWF8rzayjGNtK54Fdp9foFcgSo`; nothing existing touched; confirmed public via `dig @8.8.8.8`), and Search Console reports **"Ownership verified"** for jobinko.in. **Branding re-check DONE 2026-10-11 21:4x IST on the founder's "do the branding re-check" — earlier than Google's 24-hour advice, and it passed first time:** Google Auth Platform → Branding → "I have fixed the issues" → verified within a minute → "Publish branding" → status now reads **"Your branding has been verified and is being shown to users."** The app name "Jobinko" now shows on Google's sign-in screens instead of the Supabase address. **Not done on purpose:** no logo uploaded (Google requires a full app review before a logo can show — say so if you want that started). **Still unverified:** the popup itself, because I cannot sign in with Google; click "Continue with Google" at jobinko.in/signin once and read its first line.

## ✅🔶 2026-10-09 (late night) — résumé library, per-job résumés and the step 1–2 details are LIVE; one sign-in needed from you

**Live (`dpl_FbrMMRp3P19GHdpnWhiTpzJv4CCB`):** the **Résumé** page is now a library (Add résumé works on the page, row menu, an editor behind each row with Save / Export / Analyze / Delete); the résumé you tailor for a job is **kept with that job** and offered back as "Continue where I left off"; step 1 has an Industry row and step 2 lets you tick missing keywords and (if you have projects) Projects. **I applied database update 0051 myself** in your Supabase tab (checked: the file's fingerprint matched before I pressed Run; afterwards a script confirmed the table exists, an anonymous visitor reads nothing and cannot write). I walked the library on your account — upload a test file, edit, save, analyse, delete — and left your two résumés exactly as they were. One tailored résumé I generated while testing is stored for the G2 "Customer Success Manager" job on your account (harmless; it is what "Continue where I left off" shows there).

**The one thing I could not do, and need from you (10 seconds):** I may not create an account or sign in to one. The second Chrome I control (Browser 1) is signed out. **Sign in there once with your NEW account's Google (or email)** — I will then do the whole customer walk myself: feed → customise → edit → export → library — and fix whatever breaks. If you would rather not, the same test is: sign in with the new account anywhere, open a job, press Customize your résumé, upload your résumé in the box.

## ✅🔶 2026-10-09 (night) — the résumé dead end is fixed, the styling drawer and the new tailor result screen are LIVE (`dpl_H9U9nyMLQFFhdeDhNxWXTrME7RLx`)

**Live:** (1) the résumé you upload at sign-up is now kept (its text, not the file) and made your primary résumé; with none saved, "Customize your résumé" shows an upload box in place and carries on to step 1 for the same job — nobody is sent to the ATS checker. (2) **Export résumé** (`dpl_EFdewEWqAWgafnLLPEBTnW5Lwbwo`): template cards, page size, accent colour, fonts and sizes, date format, bullet, divider, alignment, education order, skills layout, spacing sliders, justify, reset, a live page with a page count, Word and PDF. I opened it on the live site on your tailored résumé; I did not download a file.

**Also live (TASK-229): the tailor result screen is the Jobright one** — score gauge and "your score jumped from X to Y", "See what's changed", tabs AI Rewrite / Editor / Style, and your résumé as a page with the changed lines marked, a file-name box, Fit to one page, Save, Download résumé, Apply now. I ran it end to end on the live site in your Chrome.

**BLOCKERS — things I cannot fix by writing code:**
- **The AI writer is on free tiers and is intermittently busy.** On the live site one request answered "the writing model is busy right now" a few minutes after another succeeded; the logs show the providers returning errors during a full rewrite. Jobright shows "Unlimited". To match it you need a paid key for one AI provider (I will measure the cost per tailor first — say which provider you prefer, or "choose for me").
- **I cannot sign in as a new customer.** So the new-customer path (sign-up → upload → feed → customise) is verified by reading the code and by tests, not by walking it. You are the only tester for it.

**Only you can do:**
1. **Open your NEW account on jobinko.in, open a job, press Customize your résumé.** You should see an upload box, not the ATS checker. Upload your résumé there and carry on to the end; tell me the first thing that breaks. (Your new account signed up before this fix, so it has no saved résumé yet.)
2. **Decide: a direct PDF download.** Today "Download PDF" opens the browser's print box ("Save as PDF"), which keeps real selectable text and every character. A one-click download needs a PDF library added to the project — say yes and I add it (about a day's work, with a font that can print ₹).
3. **If a résumé that was saved BEFORE today shows a company as the job title** (yours does, "ICICI Bank … Private Banking Manager" as a bullet): upload it once more in the Customize drawer or on the Résumé page. The reader was fixed today; saved ones are not rewritten behind your back.

## 🔶 2026-10-09 (later) — the new first run is LIVE (`dpl_3yEtrsrV2YWBmTcCCzNrXqu3VVxh`) but nobody has walked it with a new account

**Live and seen in your Chrome:** `/start` is now the one-screen upload (like the Jobright one you sent); `/today?welcome=1` shows the "We found 4,602 roles that fit you" card; "Skip for now" closes it and saves nothing. **Not seen by me: the whole run** — upload a résumé, watch it scan, land on the feed. I could not create a test account (tooling refused, correctly), so that run is yours.

**Only you can do:**
1. **Sign up at https://jobinko.in/signin with a second email (a spare Gmail), upload any résumé, and time it.** Expect about 10 s reading plus about 30 s scoring (I measured 27 s for the scoring alone). Tell me: did it reach the card, how long it took, and if anything looked wrong. If it takes over 60 s or errors, that is a platform time limit and I fix it first. This is also your "second-inbox sign-in" check.
2. Decide whether I may **refresh your own profile from your résumé** (it would replace the stale "icici bank · 2 yrs" — your data, so I did not).

## ✅ 2026-10-09 — the new landing, the Jobright-style Jobs feed and résumé fonts/colours are LIVE (`dpl_3DD18NHAguFEog8uKcdgHBdLKirS`)

**Live and checked in your Chrome:** the landing is short; `/tools`, `/tools/paste-jd`, `/tools/resume-keywords` are gone (404); `/tools/ats-checker` stays. `/today` is the new layout: one top bar, one row of filters, flat cards with a score on the right, a quiet sidebar; click a job and it opens in the middle with **Customize your résumé / Build a cover letter / Analyze how well you fit** on the right. Résumé styles now have a font and a colour.

**Not checked by me on the live site:** the cover-letter and fit panels (seen on my machine only), the phone layout (my machine only), and a downloaded Word/PDF file (the content is covered by a test; I did not open one).

**Only you can do:**
1. **Look at `/today`, one job, and the three tools, and tell me the first thing that is still not Jobright.** I will fix from your list; the known gaps are in ROADMAP TASK-224 ("Not done").
2. **Update your profile (`/profile`)** — it still says "icici bank · 2 yrs", which is why cover letters say "As manager at icici bank, I have spent 2 years" and why the Skills bar reads 0%. It is your data, so I did not change it.
3. The earlier open items are unchanged: do one real email sign-in from a second inbox; brand Google's consent screen; decide the four held SmartRecruiters boards and the paid database plan; load extension 0.7.0.

## ✅🔶 2026-10-08 (night) — jobinko.in is LIVE as the main address; email sign-in still needs you

**Live and checked** (`dpl_C5BRhVSXKGHguNwRCHrGQF6sezX8`): https://jobinko.in serves the site over HTTPS; `www.jobinko.in` redirects to it; `http` redirects to `https`; page addresses, sitemap and robots all say `jobinko.in`; the old `saaf-ten.vercel.app` still works. Hostinger DNS `A @` now points at Vercel (76.76.21.21). Supabase sign-in settings accept the new address (Site URL = `https://jobinko.in`).

**UPDATE 2026-10-09 — LIVE (`dpl_Fz5paFuxP88nddKLsiw8SwBwVxd1`): job volume at the maximum the free database can hold for 20 people, and a new sign-in page.** Everyone now holds up to **5,000 matches** (yours: all 4,602, nothing left "not scored"); "Search all roles" reads 1,000 jobs at a time and shows 100. Measured: database 217 MB of 500 MB; 20 people at 5,000 each ≈ 380 MB. **That is the end of the free plan** — more jobs (the four staffing boards, a higher ceiling, non-India jobs) need the paid Supabase plan first; if the database passes 500 MB, Supabase makes it read-only. The nightly update now continues itself in follow-up runs if one is not enough. **Sign-in page:** rebuilt to your reference (heading, email first, Continue, "or", Google with its logo, terms line). It keeps the app's dark look — the design rules forbid pill buttons and a light page — say so if you want a light sign-in page and I'll do that as an exception. **Google's own screen** (after you click Continue with Google) still says "to continue to …supabase.co": fixing that needs the Google consent screen branded in your Google Cloud account and/or Supabase's paid custom domain for sign-in (about $10 a month) — your call. **Feed speed:** 2–5 s now (was 1.4 s) because it reads 4,600 matches.

**UPDATE, same night, later — LIVE (`dpl_G4EkHmpN3Qxa1mufS1NNNAEi33yT`): the job limit is lifted to 3,000 and email is verified.** Your feed now reads **3,000 jobs** (was 395) of the 4,602 that fit your search, and says so; "New" reads 708. Jobinko is verified in Resend and Supabase now sends sign-in emails from `noreply@jobinko.in` as "Jobinko". **One thing only you can do for email:** open https://jobinko.in/signin in a private window and sign in by **email** using a friend's address or a second email of yours, to prove that an inbox other than your main one receives it (I cannot read another inbox). **Decisions for you:** (1) go to 5,000 so all 4,602 of your matches are scored (+~6 MB per heavy person, +~60 s nightly)? (2) the four held staffing boards (+14,400 jobs)? my recommendation is no by default; (3) Supabase paid plan at ~35 people. **Old name still on your accounts:** Google sign-in screen (Google Cloud Console → OAuth consent screen → App name) — the Supabase project is also still *named* "Saaf" (Project Settings → General), harmless but visible to you.

**UPDATE, later that night:** (a) **the product is now called Jobinko** — live (`dpl_4zBJWXCGsRzjkCKgsJxKMnGAYTR2`); the extension source says Jobinko and talks to jobinko.in too (not yet loaded by anyone). (b) **Email:** you signed in to Resend; I added jobinko.in there and the four DNS records in Hostinger; all four are visible worldwide; Resend still shows **Pending** and re-checks by itself (can take hours). Once it says Verified I point Supabase's email at it. (c) **Job limits** measured, not built — see ROADMAP TASK-222: a second hidden ceiling at 1,000 rows; two decisions for you below.

**Only you can do:**
0. ~~**Sign in to Resend**~~ **done.** Still yours: rename the app in the **Google sign-in screen** (Google Cloud Console → OAuth consent screen → App name) and in **Supabase → Authentication → Emails** templates ("Saaf" still appears there), because those live in your accounts and show on the sign-in screen and in sign-in emails.
0b. **Decide:** (i) the four held SmartRecruiters boards (~14,400 jobs, staffing-firm bulk) — I recommend not by default; (ii) when to move Supabase to the paid plan (~35 people).
1. ~~**Sign in to Resend**~~ in the Chrome tab I left open at resend.com/login, then say "signed in". I add `jobinko.in` there, put the DNS records into Hostinger, verify, and point Supabase's email sender at it (TASK-075). Until then sign-in emails reach only you.
2. **Do one real sign-in at https://jobinko.in/signin** (Google, one click) so we know it works end to end — I did not sign in for you. Unverified until then.
3. **Answer: is the product being renamed?** Every screen, email and file still says "Saaf"; the domain says "jobinko". I changed no wording.
4. Later: the browser extension still talks to `saaf-ten.vercel.app` (nobody has loaded it yet); I'll move it when you load 0.7.0.

---

## 🔶 2026-10-08 — parity audit done: 50 of 109 match, 24 partial, 3 gaps, 21 could not be checked

~~**Written, not shipped.** Nothing was changed on the site.~~ **CORRECTED 2026-10-08 (late): the fixes are LIVE** at https://saaf-ten.vercel.app — latest deploy `dpl_GDMaDXVVGnVKeAPrkYZdkCkxB4Ts`. Live and re-measured on production: voice input (TASK-214), job-page markup for Google (215), the error-report tunnel `/api/monitoring` (216 — live, not confirmed, see below), "Search all roles" beyond your matches at `/today/explore` (217), a one-line gist of the job on every card (218), the wider filters (219), and the Reposted chip on that search page (220). **Not pushed:** `main` is ahead of both GitLab and GitHub (as of 2026-10-08 evening, 16 commits) — say "push main to gitlab and github" and I will. Result and evidence: ROADMAP Phase 19 (TASK-214–221) and PROJECT-STATE Stage AQ; the full row-by-row table is the local file `docs/jobright-map/20-parity-audit.local.md` (never published).

**Found on the live site:** voice input is broken (a one-line header fix), job pages are missing six Google-recommended fields, and the search box cannot look beyond your 395 matches.

**NEW 2026-10-08 (found while building TASK-216): Sentry rejects Saaf's error reports — a one-minute fix only you can do.** **CAUSE FOUND 2026-10-08 (later):** the Sentry project was re-created — production still points at project id `4512019440402432`, the live project (`javascript-nextjs`, org `saaf-ht`) is `4512019444269056`. The new key was read from Sentry's Client Keys page and **accepted by Sentry (HTTP 200, event id returned)** when sent one test event directly. ~~**Still to do (founder, because the rules for this session forbid me typing keys into fields):** set `NEXT_PUBLIC_SENTRY_DSN` and `SENTRY_DSN` in Vercel Production to the new key, then redeploy, then TASK-216 is confirmed through `/api/monitoring` and ticked.~~ **DONE 2026-10-08 (later) — LIVE, `dpl_HJwPvjF5zwK5jkHSw6wTL2aL476C`:** the founder set both Vercel variables, I redeployed, and a real browser error from `/today` reached Sentry through `/api/monitoring`. TASK-216 ticked. Two test issues sit in Sentry (`JAVASCRIPT-NEXTJS-2` and `-4`, titled 'safe to ignore') — resolve them when you next open Sentry. Server-side reporting was not separately exercised (unverified). `.env.local` still holds the old key (local only). Sentry answers `403 … rejected with_reason: ProjectId` to the DSN that production uses, so no browser or server error has been recorded. In Sentry: Settings → Projects → (your project) → Client Keys (DSN) → copy the DSN → in Vercel set both `NEXT_PUBLIC_SENTRY_DSN` and `SENTRY_DSN` → tell me to redeploy, and I will send a test event through the new tunnel to confirm.

**Only you can do these, so the 21 unchecked rows can be checked:** ~~(1) save a résumé in Saaf — or say "save a synthetic test résumé on my account" (11 rows need it);~~ (1) **done 2026-10-08 evening — saved from your own files:** 'Customer Success Manager — 8 Oct' (from `Downloads/Akshay_Keerthi_Resume_Common.docx`, no model rewrote it) and 'Tailored — Customer Success Manager at Almabase'; delete either on /resume if you don't want them; (2) load the Saaf extension 0.7.0 in Chrome (8 rows need it); ~~(3) say "go" on TASK-214 first, then the rest in order.~~ ~~(3) fix the Sentry DSN above so TASK-216 can be confirmed.~~ (done). Phase 19 is 7 of 8: only TASK-221 is left, and it waits on (1) and (2). Freshness (TASK-220) was measured and deliberately left as a tie-break — a score bonus did not make the top 20 any newer; see ROADMAP TASK-220.

---

## ✅ 2026-10-08 — taken-down jobs are hidden, LIVE (`dpl_9nDhTkTTnTaJQFHYR4HRyeDDoUqb`), and every candidate's matches were recomputed

**Live and checked.** The daily ingest and the recompute ran on production today (roles 27,882 → 28,751; reposted, work mode, contract type, pay and "posting closed" now filled). 7,014 of the stored roles (24%) had been taken down by their employer; the site now hides them. **Checked after the deploy:** the Product Manager page in a real browser says 257 open roles (was 352), the remote page 865 (was 1,070); 5 of 5 sampled taken-down job pages show "not found" and 3 of 3 live ones load; none of the newest 1,000 taken-down jobs is in the sitemap. **After the recompute:** matches pointing at a taken-down job went from 693 of 3,970 to 0 of 3,277.

**Old branches deleted 2026-10-08** (founder's instruction; each had 0 commits that `main` lacks, so nothing was lost): `phase-17` (was `c3cf3db`), `phase-18` (`8ea24fb`), `feed-redesign` (`24436d1`), `extension-parity` (`34455f8`), `jobright-parity` (`1f05a61`), `public-job-pages` (`7ebe935`). Every tip is still reachable from `main`; to get a name back: `git branch <name> <sha>`. Kept on purpose: `main` and `jobright-teardown` (local-only research — never push or delete). **Also deleted 2026-10-08 (founder's instruction): `claude/adoring-allen-089b26`** — locally with its working folder, and on GitLab. Its 38 commits (4 September, tip `c9f13df`) were already in `main` under new hashes (`git cherry main <branch>` marked all 38 `-`; the history had been rewritten) and stay reachable on GitLab through the tag `pre-scrub-backup`. Its 2 unsaved doc edits (`docs/PRD.md`, `docs/PROJECT-STATE.md`, 106+/65−, old pre-pivot text) were saved as `~/Desktop/projects/_saaf-backups/adoring-allen-uncommitted-docs.patch` before removal (re-applies cleanly onto `c9f13df`). Older notes in this file that say "on `phase-18`" mean those commits, which are now simply in `main`.

**Still open, none urgent:** 11 boards returned "not found" in the ingest (probably retired — not yet checked one by one); the match-finder's database function still ranks taken-down jobs before the app drops them (only matters for searches matching 500+ jobs) — **the fix, database update `0050`, is now APPLIED on production** (2026-10-08, after your "apply 0050"): the match-finder skips taken-down jobs before it picks its best 500 — measured on the live database, a "product manager" search went from 500 results with 129 taken-down jobs to 398 results with none, and the security check still passes; ~~`phase-18` is not merged into `main`~~ it IS merged into `main` as of 2026-10-08 (fast-forward, 48 commits, `main` now holds everything that is live) — but ~~nothing is pushed~~ GitLab is up to date as of the update below. ~~"the `origin` remote is no longer configured"~~ was wrong — I had cut off the output of `git remote -v`: there are TWO remotes, `origin` (GitHub, `akshaykeerthi3301-rgb/Saaf`, private — pushed 2026-10-08, `main` read back equal to GitLab's; GitHub then reported 3 dependency vulnerabilities: 1 high, 1 moderate, 1 low — **looked at 2026-10-08: none was reachable on the live site; PATCHED AND DEPLOYED the same day (`dpl_5G3mTdkJCg5Hbov3CLdM1oMC8Aj7`, Next.js 16.3.8; `npm audit` 20 → 12, critical 0) — GitHub's own list updates after the next push, check it then. See PROJECT-STATE Stage AP, TASK-213**) and `gitlab` (private). On 2026-10-08 `main` was 100 commits ahead of GitLab's `main` (`520795c`) — a plain fast-forward, no force needed — and a scan of those commits found none of your secret values, no private files, and only placeholder database URLs. **UPDATE 2026-10-08: GitLab's `main` is at `dfbb3aa`, identical to local `main` (read back with `git ls-remote`). Claude's own push was refused by its safety checker the first time and reported "Everything up-to-date" the second — so the push reached GitLab from outside the session. The two later record commits were pushed by Claude the same day (`dfbb3aa..fdc47ec`, read back equal).** (Original note:) ~~the push needs you to run `git push gitlab main` in your own terminal~~ GitLab also holds a tag `pre-scrub-backup` and a branch `claude/adoring-allen-089b26`; neither is touched by that push.

---

## ✅ 2026-10-08 — ALL DATABASE UPDATES (0029–0049) ARE APPLIED ON PRODUCTION

**Done, and checked against the database itself.** Applied through the Supabase SQL editor in your signed-in Chrome, each file loaded by script and **checksummed against the file in the repo before Run** (the editor's own paste had cut `0034` short). State when I started: 0029, 0030, 0032, 0033 applied; **0031 half-applied** (only its first block, `connections`, existed — the rest was added); 0034–0049 not applied. **One real gap found and fixed:** 0033 had been applied without its last lines, so anonymous visitors could call `role_interest` (a counts-only function that reads across candidates) — the `revoke … from public, anon` and `grant … to authenticated` were run, plus two missing column descriptions on 0030 and 0032.

**Checked afterwards:** a 21-line state query shows every update present; an audit shows **no table without row-level security** and no credit, referral or interest function callable by a signed-out visitor (three database trigger functions, one of them the original sign-up handler, can be called by `anon` in name only — a trigger function cannot be run directly); `npm run verify:rls` **passes every check**, including all the new tables and "a signed-out visitor cannot call `role_interest` (401)". **Walked in the app, signed in as you:** Profile → Account shows 0 credits and a working invite link; the agent and saved-answers panels save and reload (I added a test answer, checked it persisted, and removed it); Ask Saaf's "queue my best Easy-apply roles" returned a real proposal card (two roles at 70 and 65) with the "nothing is submitted" note — **I did not press the button**; the Coaching page's office-hours section no longer says an update is missing. **Your settings are unchanged** (agent min score 75, target 5 — I briefly set 60 to see a proposal and restored it).

**What is still open:** the extension at 0.7.0 has not been loaded or run by anyone; no promo code, coach or office-hour session exists yet (you add them); the daily ingest has not run since the updates, so the "reposted", "posting closed", pay and work-mode fields fill in at its next run. `scripts/migration-state.sql` re-runs the state check any time.

---

## 🔶 2026-10-08 (session 2) — 48 of 57 Phase 17/18 tasks LIVE (deployed 2026-10-08 10:44 IST, `dpl_HBW4jkVsCzFJdUuTidwnz7iMXdEJ`), nineteen database updates still waiting

**UPDATE — DEPLOYED.** The code below is live at https://saaf-ten.vercel.app. **Checked on the live site as a visitor:** 22 public pages return 200 (the landing page with its "254 roles added to Saaf in the last 24 hours" line, `/jobs` search, `/roles/…`, `/remote`, `/blog`, `/compare/…`, `/extension`, the keyword pages); invented slugs 404; the nine signed-in routes redirect to sign-in; `/api/dev-signin` is 404; the sitemap lists 5,166 URLs (5,000 jobs, 39 role pages, 32 role-in-city, 75 keyword pages, 3 posts, 3 comparisons); a role page carries its list data and a job page its JobPosting data; no browser errors. **NOT checked on the live site:** any signed-in screen (they need your sign-in, and most need the database updates), the extension. The deploy needed one fix first: the extension capability list had to move from `extension/` into `src/` because the deploy leaves `extension/` out. Staging hit the known "Not authorized" reply; the RUNBOOK re-link in the staged copy fixed it on the first try (project and team ids unchanged; the token file was deleted). `phase-18` is not merged into `main`.


**Written, not shipped.** Branch `phase-18` is **38 commits ahead of `main`**; nothing deployed, nothing pushed. The live site is still the 03:01 IST deploy (`dpl_9sX4KDQm9YnKcQkMa31eLmiKN6ST`). Scoreboard (`npm run parity`, a file that exists only on this machine — see PROJECT-STATE Stage AN): **HAS 109 · PARTIAL 13 · MISSING 11 of 133** (it was 36 / 55 / 42 on 2026-10-07). **Checked before this note:** 1,781 tests pass, lint 0 errors, typecheck clean, **`next build` succeeds**. What is **not** checked: the extension on any real page, and every screen that needs a database update has been seen only in its "update missing" state.

**Only you can do these, in this order:**

1. **Apply the database updates, in order, then run `npm run verify:rls`.** ⚠️ **The dashboard's SQL editor cut `0034` short on 2026-10-08** (it sent only the first part of the file: "unterminated dollar-quoted string"). The SQL is fine — all 48 files apply cleanly, in order, to an empty Postgres, and I exercised the credits, referral and ledger rules there — so apply with the script instead: `DATABASE_URL='…' scripts/apply-migrations.sh 0034 0049` (the Session-pooler string from Supabase → Connect; type it in your own terminal, never in chat). It applies each file whole or not at all and stops at the first failure. If you stay with the editor: paste ONE file into an empty tab, click once in it so nothing is selected, then Run. **Measured against production on 2026-10-08 (a read-only query, `scripts/migration-state.sql`): APPLIED = 0029, 0030, 0032, 0033; NOT APPLIED = 0031 and 0034–0049 (17 files).** So the command is `scripts/apply-migrations.sh 0031 0031` and then `0034 0049` (0031 first, because 0043 builds on its `connections` table). The list: `0029` `0030` `0031` (pending from before), `0032`–`0042` (the previous entry), then the new ones — **`0043_connection_sources`, `0044_feedback_inbox_surveys`, `0045_credits_referrals`, `0046_answer_bank`, `0047_site_requests`, `0048_agent_settings`, `0049_office_hours`**. Every screen says plainly when its update is missing, so deploying first is safe. **Read `0045` before applying** — it is the one that handles money-shaped data: the credits ledger can only be written by database functions, and a referrer is paid for at most 20 people.
2. **Reload the extension (now 0.7.0).** New: your own saved answers to employers' custom questions, "Tailor my résumé", the "This site" section with "Ask Saaf to support this site". **It is not in the Chrome Web Store** — the public `/extension` page and the auto-apply comparison page both say so. When it is listed, set `NEXT_PUBLIC_EXTENSION_URL` (it switches on the install nudge and the "Add to Chrome" button).
3. **Decisions only you can make** (each has a page with the numbers and my recommendation — none is built until you answer):
   - **Thin-content threshold N** for the role and city pages: `MIN_ROLES_TO_INDEX` in `src/lib/seo-pages.ts`, now 5. On the newest 5,000 roles that admits 39 role pages and 32 role-in-city pages (N=10: 25 and 14). After the deploy, watch Vercel's usage — the pages are built on first request and refreshed hourly.
   - **The paid plan** — `docs/PAID-PLAN.md`: seven decisions. The one that forces your hand: Vercel Hobby is non-commercial, so even announcing a plan needs Pro first (floor ≈ $45 ≈ ₹4,000 a month). Credits exist and everything is priced at zero.
   - **The employer side** — `docs/EMPLOYER-CONSENT.md`: six decisions. TASK-207/208 wait for your yes. Recommended first step: candidates can share with one employer; nobody can be found who did not act.
   - **Abroad mode** (TASK-209): the database holds only India roles, and the same boards list ~7.6× more elsewhere — ≈ 825 MB (estimated) against a 500 MB free tier. Upgrade the database, allow a download of the US Labor Department's public H-1B files for a company-level lookup, or leave it out.
   - **Four held staffing boards** on SmartRecruiters (8,476 / 3,861 / 1,782 / 294 India roles): leave out (my view) or add.
   - **Should `docs/PARITY.md` be tracked?** It is ignored by `*parity*`; I left it local because it describes the compared product.
   - **Interview-question content source** (TASK-164) — candidate-reported with provenance; no scraping.
4. **Add the first people.** Coaches (Supabase → Table editor → `coaches`, after you have checked who they are) and the first office-hour session (`office_hours`). Promo codes, if you want any, go in `promo_codes` (a code in capitals, a credit amount, an optional expiry and use limit). Until you add them, those screens say plainly that nothing is listed.
5. **Alert emails still will not arrive** until a sending domain is verified (flip `ALERT_EMAIL_LIVE` in `src/lib/alert-settings.ts`). Apple sign-in needs your Apple developer account; the human check on the public tools needs a provider key — neither is built (reasons in ROADMAP TASK-204/205).
6. **Say go and I will deploy** by `docs/RUNBOOK.md`. Recommended order: apply 0029–0049, merge `phase-18`, deploy, run one ingest (so reposts, closed postings and provider fields fill), then walk the new screens signed in — the credits card and invite link (Profile → Account & data), the agent and the saved answers (Profile → Application details), office hours (Coaching).

**Three things I found that you should know:** (a) `first_seen_at` is one instant for a whole ingest batch, so "newest" by it meant nothing — the public lists now sort by the employer's posted date; (b) the 0.6% of postings that state pay (measured today on 4,000) does not match the 2.6% recorded earlier — not reconciled, the blog quotes only the new one; (c) the extension's README said 22 sites; the list has 23, and **only one of them (Greenhouse) has ever been checked against a real form**.

---

## 🔶 2026-10-08 (night) — 16 more tasks BUILT on `phase-18`, NOT LIVE, eleven database updates waiting

**Written, not shipped.** Branch `phase-18` (16 commits off `main`); nothing deployed, nothing pushed. HAS rows on the scoreboard: 48 → 76 of 133 (`npm run parity`; **that file exists only on this machine — see PROJECT-STATE Stage AN**). **Only you can:**

1. **Apply the database updates, in order, in the Supabase SQL editor, then `npm run verify:rls`:** `0029` `0030` `0031` (still pending from before) then **`0032_role_reposts`, `0033_role_interest`, `0034_resume_primary`, `0035_tracker_signals`, `0036_job_reports`, `0037_saved_searches`, `0038_self_id`, `0039_service_flags`, `0040_search_history`, `0041_role_provider_fields`, `0042_alert_settings`**. Each screen says plainly when its update is missing, so deploying first is safe — but none of the new chips, history, saved searches, primary résumé, work-mode filter, reports or alert settings can be seen working until you do. Read `0033` (a function that reads across users, counts only, never ids), `0038` (special-category answers a candidate types themselves) and `0039` (the kill-switch table) before applying.
2. **Reload the extension (now 0.6.0)** — queue view, coverage report, the kill switch and typed self-ID answers are all in it. Try one real application you want, watching the tab.
3. **Know where the kill switch is:** Supabase → Table editor → `service_flags` → `apply_for_me_paused` → `true` stops every extension at its next job and its next Submit (docs/RUNBOOK.md). It fails open if Saaf is unreachable.
4. **Alert emails will not arrive** even with settings saved: the sender is Resend's shared test address. Verify a domain, then flip `ALERT_EMAIL_LIVE` in `src/lib/alert-settings.ts`.
5. **Decide:** (a) should `docs/PARITY.md` be tracked? It is ignored by `*parity*`; I left it local because it describes the compared product. (b) The role/city public pages (TASK-158) need your threshold for "enough roles to index a page". (c) TASK-164/165/166/170 are decisions, not code — see ROADMAP.
6. **Nothing here needs a deploy decision from you yet** — say go and I will follow `docs/RUNBOOK.md`. Recommended order: apply 0029–0042, then deploy, then run one ingest so reposts, closed postings, work modes and contract types start to fill.

---

## 🔶 2026-10-08 (later) — the feed redesign is LIVE: `dpl_9sX4KDQm9YnKcQkMa31eLmiKN6ST`

**Deployed 2026-10-08 03:01 IST** — TASK-211: the compact icon rail, one top row of tabs and search, one row of filter pills, the All-filters drawer, the card inside its four-row budget, and the tabbed detail panel. Checked live as an anonymous visitor (same checks as the earlier deploy, all passing): signed-in routes redirect to `/signin`, `/api/dev-signin` is 404, 5,000 job pages in the sitemap and one returns 200. **Not checked live:** the signed-in screens themselves (they need a magic link) — they were walked on localhost. **Only you can:**

1. **Open it signed in and tell me what still feels wrong.** The structure now follows the teardown's layout; the look is still Saaf's own dark system. If you want the light grey / white-card look, say so — a light theme is already defined in `globals.css`.
2. Everything in the entry below this one still applies (apply migrations 0029–0031, reload the extension, save a résumé to see the tailor review).

---

## 🔶 2026-10-08 — the rebuild is LIVE: 48 of 133 rows, `dpl_F98hGDXtJMUeGWvUUL64NAC7gDRo`

**Deployed 2026-10-08 01:48 IST to https://saaf-ten.vercel.app** — the whole stack since Phase 12 (extension parity, public job pages, feed preferences, the eight "blocked" gaps, and Phase 17 so far). `main` is fast-forwarded to it locally and **not pushed**. Scoreboard: `docs/PARITY.md` (`npm run parity` → HAS 48 · PARTIAL 46 · MISSING 39). Checked live as an anonymous visitor: `/today`, `/applications`, `/profile`, `/resume/tailor`, `/coaching` all redirect to `/signin`; `/api/dev-signin` is 404; the sitemap lists 5,000 public job pages and one returns 200 with `JobPosting` data; the ATS checker, `/audit`, `/api/audit/today` and the extension scoring API respond. **Not checked live:** anything behind sign-in (it needs a magic link to your inbox) — look at it yourself. **Only you can:**

1. **Apply the three database updates** in the Supabase SQL editor, in order, then run `npm run verify:rls`: `supabase/migrations/0029_rejected_stage.sql`, `0030_feed_preferences.sql`, `0031_network_questions_coaching.sql`. Until you do, the live site is **missing** these: the Rejected column on the tracker (0029); hidden jobs and saved filters (0030); the LinkedIn-connections upload, the interview-question bank and the coaching directory (0031). Each screen says plainly that its update is missing; nothing is broken. Read 0031 first — it creates tables that hold other people's names from a candidate's own upload, which makes you the data controller under India's DPDP Act.
2. **Scores correct themselves tonight.** The nightly recompute (23:00 UTC ≈ 04:30 IST) re-scores everyone with the 2026-10-08 skills fix ("Excel" had been matched inside "Excellent"; skills average award 34% → 24%). Until then live scores are a few points high.
3. **Look at it signed in.** The tour on `/today`, the five-tab profile, "Download my data", and the fit analysis. And **save a résumé** (ATS checker → Save) so `/resume/tailor` can be seen: it was tested but never walked, because a session should not put résumé data in your account.
4. **Reload the browser extension (0.5.0)** from the repo's `extension/` folder — Vercel does not ship it — and try "Apply for me" on ONE job you want, watching the tab. A wrong submission cannot be taken back.
5. Still open from before, unchanged: paid-plan decision (price, provider, Vercel Pro), a verified email domain, an Apple developer account, a funding-data licence, coaches, employer-issued ATS keys, a lawful source for interview questions, and the database-size budget for US roles.

---

## 🔶 2026-10-07 — Jobright teardown + build spec done (subproject, nothing deployed, no app code changed)

> ⚠️ **The GitHub repo is PUBLIC.** The 14 teardown files are committed only on the **local** branch `jobright-teardown`, which must **never be pushed** or merged into `main` before counsel reads `docs/jobright-map/10-build-blueprint.local.md` §0 — your own `.gitignore` says competitor research is "not ours to publish". `public-job-pages` carries only the records and `docs/REBUILD-KICKOFF.md` (what to read, preflight, decisions, first task) for the next session.

Files: `docs/jobright-map/` (private, untracked). **Only you can:**

1. **Check your Jobright Agent setting.** It reads *Automated Mode, more than 50
   jobs a week, tailored résumé and cover letter on* — set before this session,
   not changed by it. One job is queued ("Awaiting Application Start"); a session
   never pressed Start. Confirm that is what you want.
2. **Tidy the test traces on your Jobright account (optional):** one Explore
   history entry and one generated cover letter on the DaVita "Analyst, Business
   (ROPS)" job.
3. ~~**Legal check before building from this.** Jobright's Terms of Service bar reverse-engineering
   their software, scraping and bypassing access limits, and claim their text, graphics and design.
   The teardown was black-box and read-only, but have a lawyer read `docs/jobright-map/10-build-blueprint.local.md`
   §0 (guardrails) before a public launch. Never copy their code, wording, visuals or data.~~ **Closed 2026-10-07 by the founder: the legal check is complete, no IP issue (CLAIMED — no written opinion seen).** The teardown files still live only on the local branch `jobright-teardown` because the GitHub repo is public; say so if you want them published.
4. **Status of the two things you asked me to finish (2026-10-07):** (a) the tailored résumé **was generated once** (authorised) — one copy now sits in the DaVita "Analyst, Business (ROPS)" job's tailor history; delete it there if unwanted; (b) the **extension walk was blocked** by a safety classifier when it tried to open a real application form in your Chrome — not retried. If you still want it, do it yourself while I read your description, or tell me a specific form you accept being filled (never submitted) and I'll ask the guard again.
4b. **Four things can only be seen by you (2026-10-07, file 12):** create a throwaway free Jobright account and have me read-only walk **onboarding** and stop at the **checkout** payment form; run the **extension** on a form yourself and describe it; decide whether the **employer** side is worth an account. Prices already found: see `docs/jobright-map/12-unseen-items-findings.local.md`.
5. ~~**Decide Phase 17** (ROADMAP TASK-155–166, proposed only): the comparison found 27 buildable gaps; your 2026-10-02 verdict was ship and launch with no new building. Say which, if any, to start.~~ **Decided 2026-10-07: the rebuild started** on branch `phase-17` (nothing there is deployed or pushed). You also reversed the decisions that pulled back from it (PROJECT-STATE Stage AK). **Only you can:** (a) say whether to **deploy the backlog first** (merge `extension-parity` → `public-job-pages`, apply migrations 0029–0031, follow `docs/RUNBOOK.md`) or keep building on the undeployed stack — recommended: deploy first; (b) if you want a **paid plan** (TASK-170): the price, the provider, and the move from Vercel Hobby to Pro — Hobby bars even announcing a price; (c) for the **employer side** (TASK-169): decide who the first employer user is and what a candidate agrees to share, before any schema.
6. **Say whether to continue:** onboarding, the extension and the plan price were
   not seen (they need a new account, the extension, or you opening the plan page).

---

## 🔶 2026-09-25 (night) — the eight "blocked" gaps are BUILT, NOT LIVE, NOT FULLY SEEN

On `public-job-pages`. Details: ROADMAP Phase 16, PROJECT-STATE Stage AI.
**Your permanent rule "never apply on the candidate's behalf" is reversed** as
you asked — "Apply for me" submits applications (off by default, 25 a day,
never past a CAPTCHA, Applied only on the employer's confirmation).

**What only you can do (TASK-149, TASK-150):**

1. ~~**Let a session look at the screens, or look yourself.**~~ **Done 2026-10-02**
   — the screens were walked on localhost and two small defects fixed. What is
   still unseen: "Apply for me" actually running, which needs the real extension
   in your Chrome (step 4).
2. **Apply `supabase/migrations/0031_network_questions_coaching.sql`** in the
   Supabase SQL editor, then `npm run verify:rls`. It creates tables holding
   your users' uploaded connections (other people's names), so read its
   comments first — you are now the controller of that data under India's
   DPDP Act.
3. **Add your first coaches** in Supabase → Table editor → `coaches` (name,
   headline, booking link). The page is empty until you do; applications land
   in `coach_applications`.
4. **Reload the extension** (0.5.0) and try **Apply for me** on ONE real job
   you want, watching the tab. A wrong submission cannot be taken back.
5. **Decide on funding data.** Company pages show open data but no funding
   rounds; that needs a Crunchbase licence (paid).
6. Then, as before: 0029 + 0030, and say go to deploy.

---

## 🔶 2026-09-25 (later) — public job pages + tracker link reading + Rejected: BUILT, NOT LIVE

**What exists:** on the branch **`public-job-pages`** (built on top of
`extension-parity`, so merging it brings both). Every job Saaf reads gets its own
public page that Google can find; pasting a job link into the tracker fills in
the company and title; the tracker has a Rejected column. Details: ROADMAP
Phase 14, PROJECT-STATE Stage AF (includes the full Jobright pass/fail table).

**What only you can do (TASK-131 + TASK-139), in this order:**

0. **Also apply `supabase/migrations/0030_feed_preferences.sql`** (added later the same day — hidden jobs and saved filters). Paste it in the Supabase SQL editor. Until then Hide and Save this view say the update is missing; search and skill correction work without it.
1. **Apply migration `supabase/migrations/0029_rejected_stage.sql`** in the
   Supabase SQL editor — paste the one line on its own. Until then the Rejected
   column refuses moves and says why; nothing else is affected.
2. **Merge `public-job-pages` into `main` and deploy** (a session can do this
   on your go-ahead). This also ships the extension work from Phase 13.
3. **Tell Google the pages exist:** Google Search Console → add the site →
   submit `https://saaf-ten.vercel.app/sitemap.xml`. Needs your Google account.
   Without it Google finds the pages slowly, if at all. (Worth doing on a real
   domain rather than `vercel.app` if you plan to buy one — rankings do not move
   with you.)
4. **Optional:** sign in to Jobright yourself in the browser pane if you want
   their signed-in screens compared too — a session cannot create an account or
   type a password.

---

## 🔶 2026-09-25 — the extension parity pass is BUILT, NOT MERGED, NOT LIVE

**What exists:** on the branch **`extension-parity`**, committed. The extension
(version 0.4.0) now fills dropdowns, yes/no questions, tick-box lists, searchable
pickers, your résumé file and your CTC (only from figures you type into it),
shows a dark card with a match ring, and syncs with the website — roles you save
or fill on job sites land on your tracker next time you open Saaf. The mock
interview has "Speak your answer" and "Hear the question". **Nothing of it is on
`main`, the live website, or anyone's Chrome.** Details: ROADMAP Phase 13,
PROJECT-STATE Stage AE.

**No migration.** Nothing to paste into Supabase this time.

**What only you can do (TASK-126):**

1. **Decide you want it.** It reverses four refusals the extension was built
   around (salary, dropdowns, radios/tick-boxes, file uploads). Each now works
   only from answers you store, and every pick is listed on the card — but it is
   your call, and it is recorded as reversed.
2. **Merge `extension-parity` into `main` and deploy** the website (putting the
   new code on the live site — a session can run it on your go-ahead, per
   RUNBOOK).
3. **Reload the extension in your own Chrome:** `chrome://extensions` → Saaf →
   the reload arrow. Then open the Saaf website signed in once, so your profile
   syncs into it, and add your CTC and yes/no answers in its popup if you want
   those filled.
4. **Try it on one real application you were going to send anyway** — a
   Greenhouse or Lever form. Nobody has run it on a real ATS form yet; the
   preview browser cannot load extensions.

**Still not done, and not a session's to do:** Chrome Web Store submission
(needs your developer account and a $5 fee; review takes days to weeks).

---

## ✅ 2026-09-24 — the Jobright-style workspace is LIVE, `dpl_RdV14SSjhUtJTeAvZyewSTjDxeHK` (~~BUILT, NOT MERGED, NOT LIVE~~)

**Done on your go-ahead:** migration 0028 was already applied (checked), access
rules re-verified, `main` merged, deployed to https://saaf-ten.vercel.app and
checked there signed-out. **Still yours:** sign in with Google on the live site
and walk the new screens once — a session cannot sign in as you on production —
and sign up once with a throwaway email to see the new onboarding end to end.
`main` is not pushed to GitHub.

### Superseded — the entry as written on 2026-09-23

**What exists:** the whole parity pass (dark zinc/indigo look, three-column
workspace, job feed with filter pills and a match-analysis panel, résumé
tailoring studio, cover-letter studio, outreach drafts, scored mock interviews,
six-stage tracker with drag-and-drop and a table view, new onboarding) is on the
branch **`jobright-parity`**, committed. **Nothing of it is on `main` and
nothing is on the live site.** Checked on localhost against the live database;
every test row was removed afterwards. Details: ROADMAP Phase 12, PROJECT-STATE
Stage AD.

**What only you can do, in this order (TASK-117):**

1. **Decide you want it live.** It changes how every screen looks and
   un-parks the co-pilot — both were your calls to reverse, and both are
   recorded as reversed.
2. **Apply migration `supabase/migrations/0028_workspace_records.sql`** in the
   Supabase SQL editor (paste the whole file). Until it is applied: the
   "Applying" column refuses moves (and says why), the tracker's record fields
   (date applied, résumé version, salary, interview date), seniority / target
   cities / pay floor, and the sidebar status do not save. Everything else works.
3. **Run `npm run verify:rls`** after applying — 0028 adds no policies, but
   this is the standing check.
4. **Merge `jobright-parity` into `main` and deploy** (a session can run the
   deploy on your go-ahead — `saaf` project, rsync without `.git`).
5. **Walk sign-up once on the live site** with a throwaway account — the full
   onboarding (upload → preferences → the new summary screen) was not walked
   end to end, because doing it locally would have re-confirmed your own profile.

**Known limit you should know before it goes out:** the AI drafts are checked
for invented numbers, employers, years and qualifications — but not for
invented *activities* (a draft said "I have led full-cycle recruiting"). The
existing quick-draft panel has the same limit. Recorded, not fixed.

---

## ✅ 2026-09-23 — ~~DEPLOY TASK-106 FIRST~~ DEPLOYED `dpl_CmXXH16qoaxUiWyVvtBthbWB2soS`: email sign-in no longer opens an existing account

On the live site today, typing someone's email on /signin signs you in AS
THEM — their profile, phone, salary expectation, saved résumés, tracker, and
the delete-account button. Instant sign-in (no inbox round-trip, chosen on
2026-09-03 to stay at ₹0) never checked that the typist owns the address, and
for an existing address the token it mints is that account's session.
Reproduced with a throwaway account; nothing real was touched.

~~**The fix is committed and not deployed**~~ **Live since 2026-09-23**
(commit `466c419`, deployment `dpl_CmXXH16qoaxUiWyVvtBthbWB2soS`), verified ON
PRODUCTION with a throwaway address: first use → new account, /start; the same
address again → "That email already has a Saaf account… sign in with Google",
no session. Throwaway deleted; 9 accounts, as before. The exposure window was
2026-09-03 → 2026-09-23. Nothing in the logs available to a session shows
whether it was ever used — if that matters, Supabase's auth logs for that
window are where to look (founder account).

---

## ✅ 2026-09-23 — "Posted N days ago" is LIVE (~~BUILT and NOT LIVE~~ — deployed `dpl_BifT74tcXs6WVeYfSMSjKnApokUg`, backfill run)

TASK-086 works on localhost against the live database (32 of 40 of the founder's
shortlist cards show a date). ~~Nothing is deployed.~~ ~~Nothing is committed — the working tree holds it.~~ **Done 2026-09-23, in this order:** deploy `dpl_BifT74tcXs6WVeYfSMSjKnApokUg`, then the backfill (3,792 written, 0 failed, re-run finds 0). The runbook as it was followed:

1. **Deploy** (the founder's go-ahead; the session can run it — `saaf` project,
   rsync without `.git`, never `--prebuilt`).
2. **Immediately after:** `npm run backfill:posted-dates -- --write`. The dry run
   found 3,802 Greenhouse roles whose stored date is the last edit, a median
   46.9 days too fresh. Run it *before* the deploy and the old live ingest puts
   the wrong dates straight back; skip it and every Greenhouse card on the live
   site overstates freshness for up to a rotation.
3. **Expect Workday cards to show no date at first.** 10,378 roles (41% of the
   index) have none stored; each fills in as ingest next visits its board.

Why, and the six parts of the "Jobright parity" prompt that were declined:
`docs/PROJECT-STATE.md` Stage AA. Next tasks: `docs/ROADMAP.md` Phase 10.

~~Nothing is committed.~~ **Committed as `1ff17d1` on `main`, 2026-09-23.** ~~Still
not deployed, not pushed.~~ **Deployed (with `71a5922`); still not pushed.**

## ✅ 2026-09-23 (end of day) — TASK-091 → TASK-106 DEPLOYED `dpl_CmXXH16qoaxUiWyVvtBthbWB2soS` (~~NONE DEPLOYED~~)

TASK-091 (large upload no longer crashes), TASK-092 (branded error, not-found
and loading screens) and TASK-093 (Jobs page 19.2 s → 2.9 s first load) are in
the working tree, walked in a browser on localhost / a local production build,
with every gate green (test 657, lint 0 errors, typecheck, bench, bench:match).
~~Nothing of this is on the live site yet.~~ **All of it is live** (commit
`466c419`). Verified on production: every public route answers (unknown route →
branded 404; `/api/dev-signin` → 404), the report-only CSP header is sent,
signed-out `/applications` sets the `saaf_next` cookie (Secure, HttpOnly), the
TASK-106 refusal works end to end, and a 4.7 MB file on the checker shows "over
4 MB" with no crash. Signed-in screens are verified on localhost against the
same database — Google sign-in on production is the founder's alone. `main` is
not pushed.

## ⚡ 2026-09-23 — QA pass done; two decisions need the founder

`docs/QA-AUDIT.md` has 25 findings; ROADMAP Phase 11 turns them into TASK-091 →
TASK-104. A session can build all of them **except where these two decisions
gate it**:

| Decision | Why it is yours | Gates |
|---|---|---|
| **The accent green and accessibility.** White text on it measures 4.48:1 (floor 4.5); green text on the score ring's dark panel 3.66:1. The first wants a darker green, the second a lighter one | It is the brand's one colour, and `docs/DESIGN.md` is law — a session may not move a token unasked. Options are in TASK-101b | TASK-101b |
| **Load analytics later on the landing page?** PostHog is ~99 KB of the page's load window and most of its remaining 120–150 ms of blocking time; it does not delay the hero (LCP unchanged without it) | Deferring it to first interaction loses pageviews of visitors who leave within seconds — the number a launch funnel is measured by. Speed vs. measurement is yours to trade | TASK-104 follow-up |
| **Raise the 500-role shortlist cap?** Disclosing it is now built (TASK-094). Measured: **6 of 9 users are at the cap**; your own search matches 5,368 | A bigger cap is a product choice about list length vs precision. Since TASK-093 only the rendered cards are read whole, so page weight no longer grows with the cap — but the nightly scoring time and `gate_results` rows do | a follow-up to TASK-094 |

**Live-site facts from the pass that you should know without reading the audit:**
a résumé between 4.5 and 5 MB crashes the live checker to a blank error page
today (TASK-091 fixes it), and the Jobs page can take 10–19 seconds on the first
visit of the day (TASK-093).

---

## ⚡ Resuming after 2026-09-14? Start here.

~~**All work since 2026-09-12 is on the branch `ats-parity`, not on `main`.**~~
~~Eight commits, 55 files, +4,524/−269.~~ **Merged the same day — corrected in
place rather than deleted, because this block was true when it was written and
false an hour later.** `ats-parity` was fast-forwarded into `main` and the branch
deleted; only the reflog still names it. **Nine commits, 55 files, +4,727/−269
are on `main` now** (the ninth is this file's own handoff commit), working tree
clean, every gate passing. **There is nothing to merge and no branch to check
out.** If a future session reads "the work is on a branch", re-measure before
believing it — this line went stale once already.

~~⚠️ **Still true, and it is the part that matters: nothing is deployed.**~~
✅ **DEPLOYED 2026-09-14**, `dpl_5Ky6uK4tafD6gb9ujfdzvXusf29Z`, verified in a
browser against production. Migration `0025` is applied and its backfill has run.
Everything in the table below is live.

⚠️ **The five-day figure this block briefly carried was wrong, and the
correction is the useful part.** Every commit since the 2026-09-09 deploy is
dated 2026-09-14 — check it with `git log --date=short f98f6b4..HEAD`. Stage R
was written and shipped the same day. What was five days old was the *previous
deploy*, not any unshipped fix.

The real hazard stands, though: for most of today the repository held two scorer
fixes the live site did not have, and this block said "on a branch" rather than
"not deployed". **Committing is not shipping, and this block is where that gets
noticed or missed.** Whoever edits it next: say what is live, not what is
written — and put a date next to it.

~~**`main` is 23 commits ahead of `origin/main` and that is the one chore still
open.**~~ **Stale — corrected 2026-09-15. It was 1, and it is now 0: everything
is pushed.** The remote is a backup and does not deploy — pushing is not
deploying and deploying does not push. Production is *behind* `main`; GitHub is
current. Re-measure with `git rev-list --count origin/main..main` rather than
trusting this line, which has now gone stale once.

```
git log --oneline f98f6b4..HEAD          # the nine commits, oldest first
git rev-list --count origin/main..main   # unpushed — 19 when this was written
git reflog --date=short | grep parity    # the merge, if you want the trace
```

### What landed, in one line each

| Commit | What |
|---|---|
| `Measure the checker before changing it again` | `npm run bench` — the ATS checker's benchmark, 26 documents, accuracy + invariance gates |
| `Read the whole page…` | The PDF parser rewrite, the two-part score, the report UI |
| `Stop comparing a v1 score to a v2 one` | Migration `0024` + the backfill |
| `Write down what the corpus found…` | Stage Q |
| `Stop burying the half nobody else can build` | The index re-score and market panel promoted |
| `Stop the fix button lowering the score` | Round-trip defects found by using the product |
| `Stop the scorer paying out for questions nobody asked` | **The P0 scorer fixes** — see Stage R |
| `Say the employer's name, the city once…` | **The P1 fixes** |

### The one thing blocking everything, still

**Buy a domain and put the product in front of ten people.** It is the third P0
from the 2026-09-14 teardown and the only one a coding session cannot do.

Both scorer defects fixed on 2026-09-14 — a 28-point constant, a 74% "strong
match" on zero skill overlap — are exactly the class of problem that one
afternoon with five real candidates surfaces immediately and that no amount of
solo building does. **Recruit engineering, data and product candidates**, which
is what the index actually serves: HR Business Partner returns three strong
matches and marketing is 1.8% of the index.

Everything else on this page is refinement. This one is binary, and it has been
deferred through four phases.

### Two benchmarks now gate changes, and both must be run

```
npm run bench          # the ATS checker — 26 documents, accuracy + invariance
npm run bench:match    # the MATCH scorer — score spread + average award per component
```

⚠️ **`bench:match` is the one that matters most and is newest.** Any component
averaging above ~90% is a constant wearing a weight, not a component. That check
is what found three of them. Do not change `src/match/score.ts` without running
it before and after.

⚠️ **`bench:match` reads the live index and needs `.env.local`.** It writes
nothing. `npm run bench` is offline.

### The corpus is real and is NOT in git

`bench/corpus/real/` holds nine of the founder's own résumé variants and
`bench/corpus/samples/` holds eleven public samples with invented people. Both
are gitignored — real résumés are personal data and this product's promise is
that an uploaded file is parsed and dropped. **A fresh clone has only the
synthetic corpus and will report 6 documents, not 26.** Re-fetch the public
samples with `npm run bench:samples`; the founder's own variants have to be put
back by hand.

### Scores in the database are from the new model

`npm run recompute` equivalent was run on 2026-09-14 after the scorer change
(`recomputeAll()` from `ingest/recompute.ts`), so `gate_results` holds v2 scores.
The nightly cron does this anyway. If you change the scorer again, **stored
scores are stale until recompute runs** — `/today` reads `gate_results`, it does
not rescore on load.

---

## ⚡ Resuming after 2026-09-15? Build #2 is deployed and waiting on you.

**Live: `dpl_ALc6MEYG1KUt6a6YGt8MLUNwyUAa`.** Phase 8 is 7/14 and **every task a
session can do without real users is finished.** No migration is pending — Build
#2 shipped no schema change, because both epics that needed one were cancelled by
their own measurements.

**Two tasks are left and both are yours.** They have now outlasted six phases.

| | What | Why it blocks everything |
|---|---|---|
| **TASK-075** | Buy a domain, verify it in Resend | Email sign-in reaches nobody. Google OAuth is the only working door, so every beta user must have a Google account |
| **TASK-076** | Put it in front of 10–100 candidates | Engineering, data, product — what the index serves (engineering 39.2%, HR 1.6%) |

⚠️ **Build #2 cancelled two of its own epics, and that is the headline.** Both
were cancelled by measurement, not by opinion, and both had looked finished:

- **Salary scoring** — 2.2% of 3,468 live India roles carry any salary at all.
  The probe's first version said 27.4% and was wrong. `npm run probe:salary`.
- **Interview prep** — described here as the highest-value unshipped asset. Run
  against 60 real postings it asks *"How much have you worked with Poland?"* in
  78% of its questions. Reverted the same day. See PROJECT-STATE Stage U.

**What that pattern means for the next session:** this repository keeps producing
things that pass their tests, read correctly, and are wrong against the live
index. The tests are written against fixtures somebody wrote. **Point it at the
index before believing it**, and the four open judgment calls at the end of Phase
8 are not decidable at all without TASK-076.

---

## ⚡ THERE ARE TWO GIT REMOTES NOW, AND THE GITHUB ACCOUNT IS FLAGGED (2026-09-15)

**`git push` alone still goes to GitHub. GitLab needs `git push gitlab main`.**
Neither deploys anything — production is Vercel, by CLI, and is unaffected by
both.

| Remote | URL | Why it exists |
|---|---|---|
| `origin` | `github.com/akshaykeerthi3301-rgb/Saaf` | The original. Still works for push |
| `gitlab` | `gitlab.com/akshaykeerthi3301/Saaf` | Added 2026-09-15 so colleagues can be granted access at all |

⚠️ **THE GITHUB ACCOUNT IS FLAGGED BY GITHUB'S ABUSE DETECTION, AND IT IS NOT
NEW.** Verified 2026-09-15 with an anonymous positive control:

- The profile and all 8 public repos **404 to logged-out visitors**; the same
  test returns 200 for `torvalds`, `vercel` and `supabase`, so the test is real.
- `/users/akshaykeerthi3301-rgb` 404s **even authenticated**, while the same
  endpoint returns data for other users.
- Adding a collaborator is refused at **read, write, maintain AND admin** —
  HTTP 422 `User could not be added`. The block is total, not permission-level.
- **Push, private repo access and the API still work.** That is why this went
  unnoticed.

⚠️ **ACTIONS HAVE BEEN DISABLED ON THIS ACCOUNT SINCE LATE AUGUST**, which a
session already recorded on 2026-09-03 in the header of
`.github/workflows/daily-ingest.yml` — *"Actions has been disabled for this
user"*, still true today. **That is why ingest runs on Vercel Cron and must stay
there.** Do not try to move scheduling back to Actions.

**Most likely cause, inferred and NOT confirmed** — GitHub never publishes a
reason. `oloop-sandbox-spike` (2026-08-17, two commits) dispatches a workflow to
a **self-hosted runner**, writes Python at runtime, executes it, and measures
dispatch-to-result latency. Structurally that is indistinguishable from using
Actions as a general compute service, which is the most-policed abuse on the
platform. Secondary signal: `derivatives-bot` is **60 of 79 commits** authored by
a bot on a daily schedule. A support appeal is open with GitHub (agent "Tessa").

⚠️ **DO NOT CREATE A SECOND GITHUB ACCOUNT TO GET AROUND THIS.** It is a Terms
of Service violation in itself and identical repository content is among the
clearest signals GitHub matches accounts on. Moving to another host is fine and
is not evasion.

### A full backup exists and was verified by restore

`~/Desktop/projects/github-backup/2026-09-15/` — all 12 repos as mirrors, 327
commits, plus `manifest.json` and `RESTORE.md`. **Verified rather than assumed:**
restoring `Saaf.git` produced tree hash `ec2efcb0`, identical to the live working
copy. ⚠️ It holds **only what was committed** — `.env.local`,
`bench/corpus/real/`, the `productos/` templates and `extension-key/key.pem` are
gitignored and are on the Mac alone. **The extension key is still in a session
scratchpad; if it is lost the extension ID changes and every install breaks.**

---

## ✅ DEPLOYED 2026-09-16 — `dpl_ARvB3JR54u71LNmvLYkNpvUCnbDN`

**Migration `0027` was applied by the founder on 2026-09-15 and the whole
Résumé Studio is LIVE at https://saaf-ten.vercel.app.** Verified in a browser
against production, not by grepping HTML:

| Checked on production | Result |
|---|---|
| Five-stage flow, `STEP 1 OF 5` → `STEP 4 OF 5` | ✅ |
| Stage 1 headline | ✅ "A parser reads 100% … 35 of 40 checks came back clean" |
| Gap table rows | ✅ title · experience · skills · qualification |
| Section picker | ✅ |
| `POST /api/extension/score` | ✅ **400**, i.e. the route exists and validated |
| `/`, `/audit`, `/api/audit/today`, `/tools/ats-checker` | ✅ 200 |
| `/api/dev-signin` | ✅ **404** — the dev door is correctly shut in production |

⚠️ **THE PROFILE SAVE WAS NOT TESTED ON PRODUCTION AND HERE IS WHY.**
`/api/dev-signin` 404s there by design, and email sign-in still needs the domain
(TASK-075), so there is no way to reach `/profile` signed in. It **was** verified
end to end on localhost against the SAME live Supabase database — all five
columns written, read back, confirmed by query — and production runs the same
code against the same schema. Treat it as verified-by-proxy, not verified-live.
**Founder: sign in with Google and save your profile once to close this.**

⚠️ **THE DEPLOY NEARLY SHIPPED A 404, AND THE RUNBOOK WAS THE BUG.** Its rsync
excludes were UNANCHORED — `--exclude 'extension'` and `--exclude 'bench'` match
that name at every depth, so they ate `src/app/api/extension/score/route.ts` and
`src/app/dev/bench/page.tsx`. A missing route deploys as a 404, not a failure;
the build would have gone out green with the scoring endpoint simply absent.
**Checks 2 and 3 in the runbook caught it** — they exist for precisely this and
they earned their place. `docs/RUNBOOK.md` now anchors every directory exclude
with a leading slash. Do not remove those slashes.

**Still true:** `main` is pushed to both remotes. Production is current with
`main` as of this deploy.

---

## ⚡ (historic) PHASE 9 WAS COMPLETE AND NOT LIVE — resolved by the deploy above.

**The whole Résumé Studio — five stages, the gap table, the section picker, the
scoped rewrite — is built, tested and pushed to both remotes. Production still
serves the OLD three-screen report.** It cannot ship until migration `0027` is
applied; see the ⛔ section below, unchanged and still correct. That migration
has now been outstanding for seven sessions and is the only thing between this
work and a user.

**What is live vs. what is written, 2026-09-15:** nothing from Phase 9 is live.
Every stage was walked in a local browser against the dev server, with and
without a target role, and both rewrite paths were exercised for real. That is
not production.

### The one thing to know before touching the rewrite

**Scoping the prose barely saves anything, and the copy must not claim it does.**
Measured with a pasted posting: summary-only **8%** cheaper, experience-only
**2%**. The prompt is ~895 of ~997 tokens and cannot shrink — a summary
rewritten without sight of the bullets is grounded in nothing and
`rewriteFailure()` rejects it, spending the tokens for no output. **Skills-only
is the only real saving (100%) because it makes no model call**, and a test
asserts zero calls because stage 3 prints that promise on screen.

⚠️ **The rate limit is now charged ONLY when a model will run.** Do not move
`checkRateLimit` back to the top of `optimise-resume.ts` — it was there, and it
locked candidates out of the free skills reorder for seven minutes.

⚠️ **`provider` can be `null`.** Any surface printing a provider label must
check it, or it will claim "Written with Groq" over a stable sort.

⚠️ **THE PLAN OF RECORD HAS NOW BEEN MEASURABLY WRONG FIVE TIMES** — Stage W's
two, Stage X's cut fourth row, Stage Y's "24 of 31 checks", and Stage Z's cost
premise. Every one was caught by measuring or by opening the page, never by a
test. `npm test` is 630 green and would have shipped all five. **Point it at the
index or at a browser before believing it.**

---

## ⚡ Resuming after TASK-084? (superseded by the block above)

**The Résumé Studio's first four stages are built, tested and committed. They
are not deployed, and they cannot be until migration `0027` is applied** — see
the ⛔ section below, which is unchanged and still correct.

**What is live vs. what is written, 2026-09-15:** production still serves the
OLD three-screen report (`input → report → preview`). The five-stage flow, the
gap table and the section picker exist only on `main` and on GitLab. Walked end
to end in a local browser against the dev server, with and without a target
role; that is not production.

**What a session picking up TASK-085 needs to know:**

- The flow is `input → score → gap → choose → apply → preview`. `input` is
  deliberately **not** a numbered stage; the stepper counts the five things done
  with a score, not the upload.
- Stage 3 (`choose`) already collects `selection.sections` and
  `selection.terms`. **TASK-085 should spend against that selection rather than
  rewriting the whole document** — that is the entire reason the stage exists.
- `reorderSkills()` is exported and wired as the free path. Keep it labelled
  **no model**; a ₹0 product that buries its free option looks like an upsell.
- ⚠️ **`RewriteResult.reverted` must keep rendering.** `ats-flow.tsx` calls it
  "the persuasive half" and it is the clearest proof the fabrication guard is a
  filter and not a badge.

⚠️ **THE PATTERN FROM THE LAST TWO TASKS, STATED PLAINLY BECAUSE IT KEEPS
PAYING:** the plan of record has now been measurably wrong **four times** —
Stage W's two, Stage X's cut fourth row, and Stage Y's "24 of 31 checks". Every
one was caught by measuring or by opening the page, never by a passing test.
`npm test` is 621 green and would have shipped all four. **Point it at the index
or at a browser before believing it.**

---

## ⚡ Resuming after TASK-083? The blocker below is still the blocker.

**Nothing changed about the deploy situation and nothing new is waiting on you
from this session.** The gap table (Phase 9 TASK-083) is committed, adds **no
migration**, and is unreachable in production until `0027` is applied — because
everything on `main` is. Read the ⛔ section immediately below; it is unchanged
and still correct.

**What is live vs. what is written, as of 2026-09-15:** the gap table is
**written and committed, not deployed**. It was walked end to end in a local
browser against the dev server — both the posting path and the no-posting empty
state — and verified against five real postings from the live index. None of
that is production.

**The one new thing worth knowing** is a judgement made against the plan, and it
should not be silently reversed: the plan's fourth table row was **cut** after it
printed six employer names and prose fragments against real postings. Ten prose
terms (`familiarity`, `science`, `computer`, `san`, …) are now filtered out of
the skill vocabulary at read time. **When `skills.json` is next rebuilt**
(`npx tsx scripts/build-skill-vocabulary.ts`, scans 13,919 descriptions), the
same ten are already in the build script's `NOT_SKILLS`, so the read-time filter
in `src/lib/taxonomy/skills.ts` becomes a no-op and should be deleted then —
**not before.** Full reasoning: `docs/PROJECT-STATE.md` Stage X.

---

## ⛔ STOP — read this before deploying anything (2026-09-15, end of session)

**`main` is NOT deployable right now.** Production is fine and is a few commits
behind; deploying `main` as it stands would break profile saving.

### The one blocker

`supabase/migrations/0027_profile_contact_fields.sql` is **written and not
applied**, and code that depends on it is already committed.
`src/app/actions/confirm-profile.ts:122-126` writes `phone`, `linkedin_url`,
`portfolio_url` and `notice_period`. Those four columns **do not exist in the
live database**, so a profile save would fail with a PostgREST error the moment
this reaches production.

```
1. Apply 0027 by hand in the Supabase SQL editor
2. npm run verify:rls
3. Open /profile signed in and SAVE — the four new boxes must persist
4. Only then deploy
```

⚠️ **`full_name` already exists in the live database and is in no migration.**
It is one of **12 undocumented columns** on `profiles` — `headline`,
`current_city`, `current_state`, `target_job_functions`, `years_of_experience`,
`master_resume`, `master_resume_text`, `target_job_types`, `target_location`,
`open_to_remote`, `resume_storage_path`, `onboarding_completed_at`. All are
empty (`{}`, `[]`, `0`, `false`, null) and nothing reads them. Note
`years_of_experience` duplicates the column the app actually uses,
`years_experience`. **A fresh database built from the migration files will not
match production.** Worth a cleanup migration; not urgent.

### Two things committed under a misleading message

`fecfcc6` says "Measure the rewrite by the same rules…" and its score fix is
real, but an over-broad `git add -A` also swept in migration 0027, the profile
contact fields, `extension/config.js`, the manifest changes and three scratch
files from `.tmp-key/`. The scratch files are now removed and gitignored; the
private key was never committed (`.gitignore:51` `*.pem` caught it). Nothing is
lost — just don't trust that commit's subject line to describe its contents.

---

## ⏳ The browser extension is HALF-MIGRATED to account sign-in

Shipped and working: **v0.2.0**, standalone, no account. The founder has it
installed and has tested it on a Greenhouse posting. It scores any posting on 32
ATS hosts and fills application forms from details typed into its own popup.

**In progress and NOT finished: v0.3.0**, which reads the candidate's Saaf
account instead of asking them to retype. Done so far:

| | |
|---|---|
| ✅ Extension identity pinned | id `idbookligbjgjhnohmgpklloakhoecpd`; the `key` is in `manifest.json` |
| ✅ `externally_connectable` | the web app is allowed to message the extension |
| ✅ `extension/config.js` | Supabase URL + anon key, both public by design |
| ✅ Profile contact fields | form + action + migration 0027 (**unapplied — see above**) |
| ❌ **The connect page** | nothing at `/extension`; no button that hands the session over |
| ❌ **Token handling** | no `onMessageExternal` in the service worker, no refresh |
| ❌ **Reading the account** | autofill still uses the popup, not `profiles` |

⚠️ **The private signing key is NOT in the repo** — correctly, since it is a
secret. It sits in this session's scratchpad at `extension-key/key.pem`. **If it
is lost the extension ID changes**, which breaks `externally_connectable` and
every install. Regenerating is easy; migrating installs is not. Move it
somewhere durable.

⚠️ **The founder's own account has NO saved résumé** (`resume_documents` is empty
for them). So the account-backed extension cannot score from a stored résumé.
The profile itself is rich — 20 skills, title, employer, years, city, preferred
role, and 206 scored roles — so **score from the PROFILE the way `/today` does,
not from résumé text.** That is the design change the connect work was heading
towards and it is not yet reflected in the code.

---

## ✅ Migration 0026 — applied by the founder, 2026-09-15

`supabase/migrations/0026_recruiter_foundation.sql`. **Applied and verified.**

| Check | Result |
|---|---|
| `candidate_discoverability` exists | ✅ — proves the migration actually ran, which the positive control alone does not |
| `npm run verify:rls` | ✅ all checks, including `roles: a signed-in CANDIDATE can still read the index (0026 positive control)` |
| `/today` in a browser, signed in | ✅ **456 matched roles, 219 in Bengaluru**, scores intact |

⚠️ **Both checks were needed and neither was sufficient.** The positive control
passes identically whether the new policy works *or* the migration never ran, so
the table-existence probe is what distinguishes them. And `verify:rls` mints a
fresh probe user with no shortlist, so it proves `roles` reads but never
exercises the `gate_results → roles` join that `/today` actually depends on —
which is the join a policy problem would bite first.

⚠️ **THE FAILURE MODE IS NOT AN ERROR.** This migration replaces the two policies
that let a signed-in account read the index — `roles` and `role_requirements`
were `to authenticated using (true)`. If the JWT claim does not evaluate the way
the migration assumes, nothing throws: **every candidate's shortlist silently
returns zero rows.** `verify:rls` now carries a positive control that asserts a
signed-in candidate can still read the index, precisely so this is caught by a
script and not by a user.

**Why it exists.** `roles` carries `company_name` and `apply_url`, so every
authenticated account can largely reconstruct the registry that the `boards`
table exists to protect. That is fine only while every authenticated account is a
candidate — which a recruiter account invalidates on the day it is created,
before any recruiter code is written. Closing it first is the whole point.

**What it does NOT add:** no recruiter UI, no employer identity table, no
candidate search index, and no way to become a recruiter (`account_type` is
service-role-only). `candidate_discoverability` is opt-in, default absent, and
has **no recruiter read policy at all**.

⚠️ **It fails OPEN towards candidates, deliberately.** A missing claim reads as
`candidate` and the row is allowed. With zero recruiter accounts the cost of
that is zero; the cost of failing closed is every shortlist in the product.
**Revisit that line first when recruiters actually exist.**

---

## ✅ Migration 0025 — applied by the founder, 2026-09-14

`supabase/migrations/0025_role_functions.sql` widened `roles.function` to allow
`sales`, `operations`, `support` and `design`. **Applied, and the backfill has
run** — `npm run reclassify:roles -- --write` moved 2,653 roles out of `other`,
which fell from 44.3% to 32.9%. The coverage panel now names nine functions, with
Sales third at 1,390, verified signed-in in a browser. **Nothing further to do
here**; the nightly ingest classifies on write, so the script is not needed again.

⚠️ **ORDER IS NOT OPTIONAL, AND GETTING IT WRONG LOSES POSTINGS.**
`roles.function` carries a CHECK constraint naming the six values migration 0001
allowed. `ingest/classify.ts` now returns four more. Against the old constraint
an ingest run does not mislabel a role — **the INSERT fails**, and the night's
sales, operations, support and design postings are dropped. Schema first, then
the deploy. Same rule as Stage C.

**Why it exists.** 44.2% of the India index was classified `other`, and `other`
is invisible to `coverageByFunction()` — the one reader of this column, feeding
the message a candidate sees when their shortlist is thin. Confirmed in a
browser on `/today`: *"we are strongest here: Engineering 9,096 · Consulting
1,916 · Finance 1,107 · Marketing 412 · HR 375"*. A sales candidate reads five
functions, none of them theirs, against **1,390 live sales roles** sitting in the
index unnamed. The panel exists to blame our coverage rather than the candidate;
omitting a function inverts it into a false claim about our coverage.

**What it does NOT touch.** Migration 0010 replaced function-bucket equality with
free-text matching on `title_tsv`, so retrieval and scoring never read this
column. **No score moves, no shortlist moves.** `npm run bench:match` was run
before and after: unchanged, 0 components paying out at 90%+.

| Measured over 23,184 India roles | |
|---|---|
| sales | 1,390 |
| operations | 640 |
| support | 314 |
| design | 309 |
| `other` | **44.2% → 32.8%** |

⚠️ **The remaining 32.8% is not a fifth missing function.** Stage R's P2 line said
the unclassified 44% "needs sales and operations as functions" — measured, that
framing is about a quarter right. What is left is the long tail a 1,396-board
index of GCC and pharma employers actually contains: *Senior Statistical
Programmer*, *Regulatory Affairs (CMC, Biologics)*, *Specialist, Payroll*,
*Senior Manager - PMO*, *Scrum Master*. Each needs its own function to be named
honestly, and none is a market this product claims to serve. **Do not chase it
with a sixth pattern.**

⚠️ **The backfill deliberately leaves 30 rows alone.** The dry run reports them:
rows stored `other` that the *current* classifier calls engineering or
consulting, because they were ingested under an older version and the ingest
never re-reads. At least one is a defect rather than an improvement — *"Hindi -
AI Voice Data Collection Project"* reaches engineering through the pattern's bare
`\bai\b`. Folding that into a migration about sales would be importing an
unreviewed change under another change's name. **Open question, not a task.**

**Blocks:** the coverage panel stays five functions until this runs. Nothing
else.

---

## ✅ Migration 0024 — applied by the founder, 2026-09-14

`supabase/migrations/0024_resume_score_model.sql` adds `resume_documents.score_model`.
**Apply it by hand in the Supabase SQL editor**, then:

```
npm run rescore:saved            # dry run — prints every old → new score
npm run rescore:saved -- --write # apply
npm run verify:rls               # the 8 resume_documents checks must still pass
```

**Why it cannot be skipped.** The scoring model changed shape on 2026-09-12, so
a score stored before that date and one computed after it are different kinds of
number. Migration `0023` exists specifically to show "was 57, now 84" — across
the change that line would compare two different rulers and present the gap as
progress the candidate made. The old figures are also wrong in a specific way:
they were produced by a parser that returned one line per page for every PDF.

The backfill rescores from `resume_documents.body`, so no uploaded file is
needed and nothing about the privacy posture changes.

**Blocks:** nothing user-facing. Saved résumés keep working; their scores stay
labelled `v1` until you run it.

---

## ✅ Migration 0023 applied — 2026-09-09

`resume_documents` is live. ~~**No migration is pending.**~~ **This is a dated block, not a live status line** — check §2 A1 for the current answer, which has been wrong here twice.

Verified after applying, end to end:

| Check | Result |
|---|---|
| `npm run verify:rls` | 8 `resume_documents` checks pass — A cannot read, UPDATE, DELETE or forge an INSERT against B's saved résumé; A **can** save, read back with the score intact, and delete their own |
| Save from the checker | "Keep this résumé" → **Saved to your account** |
| `/resume` | listed as `Backend Engineer — 9 Sept · 83/100 · saved 9 Sept`, `1 of 10` |
| Delete | one click, row gone, empty state returns |

⚠️ **This is the first table in the product that stores a document**, and it
reversed a promise three screens used to make. The copy changed in the same
commit as the storage, not after — `/resume` now opens "Your uploaded file was
deleted. What you build here, you keep", and the privacy page names the one
thing saved and where to delete it. **The uploaded PDF or .docx is still parsed
in memory and dropped**; that has not changed and the upload screen is untouched.

---

## ⚡ Resuming after 2026-09-07? Read this block first.

**The scale-up shipped.** Live at **https://saaf-ten.vercel.app** with **21,806
India roles from 1,396 company boards**, up from 742 from 31. Migrations `0020`
and `0021` are applied. All four crons are registered and running.

**State of the repository**

| | |
|---|---|
| Branch | `main`, working tree clean |
| Unpushed | **63 commits, none pushed to GitHub.** `git push origin main` when wanted — the remote is a backup only and does not deploy |
| Deployed from | `main`, deployment `dpl_GMH6w7y1MvYs4grZHWgHeaHnptyQ` |

**⚠️ Three things a fresh session will get wrong without reading them**

1. **The prune scoping in `ingest/run.ts` is not an optimisation.** See §5 of this
   file. Reverting it to a global delete empties the index at this registry size.
2. **The deploy procedure in `docs/RUNBOOK.md` is the one that works.** Do not
   move the repo's own `.git`, and do not use `--prebuilt`. Both were tried on
   2026-09-07; the first hangs at `UNKNOWN`, the second cannot resolve its own
   traced paths.
3. **The Review & Approve drawer is deliberately thin.** `docs/PROJECT-STATE.md`
   Stage N. It is the monetisation surface, not an unfinished generator.

**⚠️ Beta users can only sign in with Google.** Resend delivers only to the
founder's own address until a domain is verified, so email magic links reach
nobody else — a candidate who types their email gets "check your inbox" and
nothing arrives. Verified 2026-09-07 that Google OAuth returns a clean 302 with
the production callback, so that path works. Buying a `.in` and verifying it on
Resend fixes both sign-in and the daily digest, which currently reaches only the
founder.

**Where the volume comes from now.** `npm run registry:harvest` reads Common
Crawl's URL index for ATS host patterns; `npm run registry:qualify` probes each
candidate against its own public ATS API and admits only boards with live India
roles. 27,888 candidates are on disk (gitignored, 4 MB) with their probe results,
so a re-run does not redo them. Four high-volume boards are held in
`registry/needs-review.json` as suspected reposters — admitting one is a
deliberate act.

**The one thing that will look broken and is not.** The daily cron sweeps ~180
boards of 1,396 per 52-second window, so the registry is covered every ~8 days.
That rotation is the design, and it is only safe because of point 1 above.

---

*Written 2026-09-03, **revised 2026-09-05** for the Stage A–C pivot. The MVP is built and deployed at https://saaf-akshay-keerthi.vercel.app; **Stage C is committed but not yet deployed.** Read alongside `docs/PROJECT-STATE.md` — its **The pivot** section is the substance, this file is only what still needs you.*

> ⚠️ **Saaf ranks; it does not gate.** Stage A reversed that on 2026-09-04. Two entries in §5 below described the pre-pivot product and have been corrected in place rather than deleted, so the reversal stays visible.

Everything below is split by whether **you** have to do it or whether a coding
session can. Nothing here is blocked on both.

---

## 1. Decisions only you can make

These change what gets built. A session should not resolve them alone.

**D1 · ~~The landing page promises document generation~~ — RESOLVED 2026-09-03.**
Benefit 3 (*"Nothing invented in your documents"*) was cut; the page runs three
benefits. Restore it only when document generation actually ships.
**Blocks:** nothing.

**D2 · ~~The withheld list is capped at 50 rows~~ — MOOT since the pivot.**
There is no withheld list. The live question underneath it moved rather than
disappeared: **how far down the ranked list is worth showing.** A candidate whose
search matches 228 of 650 roles does not want 228 rows, and a tail of weak
matches costs the same attention the withheld list would have. The page applies **no limit at all** — it renders every
scored row, ordered by score; the only bound is upstream, at the 500 roles
`evaluate-user` writes per candidate. *Recommendation: decide it against real session data, not in advance.*
**Blocks:** nothing. Revisit after the first cohort.

**D3 · Which companies go in the registry.**
*Revised 2026-09-07 (Stage M). The question changed shape.* It is no longer "can
we find 30–40 boards" — `scripts/harvest-common-crawl.ts` reads Common Crawl's
URL index for ATS host patterns and `scripts/qualify-boards.ts` admits a board
only when its own public API returns a live India role. That found roughly 1,500
qualifying employers without a slug being typed.

What is left for you is narrower and real: **a staffing agency's ATS board is
technically a company board.** The first sweep surfaced "Endeavor IT Solution"
with 8,476 India roles and "Squircle It Consulting Services" with 1,782, against
a median of 5 — reposters, not employers, and admitting them would reverse the
locked "no aggregators" decision by accident. A volume rule alone cannot separate
them from Bosch (546) or AECOM (340), so boards above 250 India roles are held in
`registry/needs-review.json` instead of the registry. **Deciding those is yours.**
**Blocks:** nothing; the registry works without them.

**D5 · The ingest scheduler holds the service key. ~~And has a 60-second ceiling.~~**
*Revised 2026-09-05: Stage B removed the deadline; the key placement is what's left.*
Moving the scheduler to Vercel had a second consequence beyond the timeout. The
ingest writes roles, requirements and gate results, all of which RLS blocks for
ordinary clients, so `SUPABASE_SERVICE_ROLE_KEY` now lives in the Vercel
production environment. Earlier design notes said it never should — that was
written when GitHub Actions was the runner. It is set for **production only**,
never preview or development, and it remains a server-only variable that cannot
reach a browser bundle, with ESLint blocking app code from importing the client
and the cron route requiring a bearer token. **Migrating to a Supabase Edge
Function removes the key from Vercel entirely**, which is a second reason to do
it beyond the timeout.

~~Vercel Hobby caps a function at 60s and fires cron once daily... it will time out
past roughly 30 boards.~~ **Stage B changed this.** Board fetching runs as a
concurrency-6 pool — measured 7s across the same 20 boards, down from 34s — and
the run stops *starting* new boards after 38s, ordering them least-recently-ingested
first. Outgrowing the budget now degrades into rotation (what's skipped today goes
first tomorrow) rather than into a hard timeout. **There is no longer a board count
that breaks the scheduler**, so "do it at 28 boards" no longer applies; re-measure
before treating any number as a ceiling.

*Recommendation: still migrate, but for the key, not the clock.* A Supabase Edge
Function on `pg_cron` removes `SUPABASE_SERVICE_ROLE_KEY` from Vercel entirely.
**Blocks:** nothing. It is now a security-posture improvement on your own schedule.

**D4 · A domain, before beta.**
Resend will only deliver to your own account email until a domain is verified,
so magic links cannot reach real beta users yet. A `.in` costs a few hundred
rupees a year. **Blocks:** real users, not the build.

---

## 2. Actions only you can perform

A session cannot do these — they need your accounts, your browser, or your card.

| # | Action | Needed for | Notes |
|---|---|---|---|
| A1 | **Run migrations** in the Supabase SQL editor | every schema change | A session copies the SQL to your clipboard and opens the editor; you paste and Run. **No migration is pending as of 2026-09-14** — `0025` was applied and backfilled the same day. ~~No migration is pending as of 2026-09-08~~ — `0018` (`role_requirements.max_years`) was recorded here as outstanding but is APPLIED; verified by selecting the column against the live database. Over-qualification is scored. Re-check by query rather than by this line, which went stale once already |
| A2 | **Configure Resend as SMTP in Supabase** | magic-link sign-in | Project Settings → Authentication → SMTP. Host `smtp.resend.com`, port `465`, user `resend`, password = your `re_` key. **Status: unverified — please confirm** |
| A3 | ~~Create the GitHub repo and push~~ | — | ✅ Done 2026-09-03. 26 commits at `akshaykeerthi3301-rgb/Saaf`, private. Commit emails rewritten to GitHub's noreply address so the founder's real address stays private |
| A4 | ~~Add the Actions secret~~ | — | ✅ Secrets set, but **Actions are disabled on this account** (`HTTP 422`). The scheduler moved to Vercel Cron. See D5 |
| A5 | ~~Deploy~~ | — | ✅ Done 2026-09-03, redeployed 2026-09-07. **Deploy from a copy staged without `.git`** — `vercel --prod` from the repo hangs at `UNKNOWN` with a 0 ms build (observed: 14 minutes), because Vercel will not build a commit whose author it does not recognise. Staged without git metadata it reaches "Building" in 3s. Never move the repo's own `.git` aside. Permanent fix: add `275312729+akshaykeerthi3301-rgb@users.noreply.github.com` as a secondary email on the Vercel account |
| A6 | **Buy and verify a domain in Resend** | beta users | See D4 |

---

## 3. What a session can do with no further input

*Phases 3–5 are complete; TASK-039 (seven-day ingest stability) is the one
roadmap box still open, and it needs elapsed time rather than work.* What a
session can pick up now:

**Deploy Stage C.** The only unshipped code. Safe on its own — migration 0014 is
applied, and the LLM parse stays inert until `GEMINI_API_KEY` is set. Deploy
first, set the key second, so the honest privacy copy is live before the
behaviour it describes.

~~**Grow the registry**~~ **Done 2026-09-05: 20 → 31 boards.** The candidate
list in `scripts/discover-boards.ts` went from ~110 slugs to 219; 30 came back
live and 11 were new. Growing it further means adding more slugs — the script
probes a fixed list, so re-running it unchanged re-probes the same names.

~~**Close the silent function gap, or state it.**~~ **Stated, 2026-09-05.**
`src/match/function-gap.ts` infers the function from the candidate's own
preferred-role text — onboarding no longer asks it — and `/today` names the
requirement their function turns on and says plainly that we don't read it.
**Building the reading is still open**: posting extraction for channel/budget
scale, institute tier and the HR track, the three onboarding questions that fill
`profiles.channel_budget` / `institute_tier` / `hr_track`, and three more score
components. That is the larger piece, and it is what would make the score
honest for those functions rather than explaining why it isn't.

~~**Retire the `rolesWithheld` field** on `/api/audit/today`.~~ ✅ Done 2026-09-05.

**Verify the signed-in shortlist.** `/api/dev-signin` was deleted once magic-link
sign-in worked, so nothing signed-in can be exercised locally any more — the
score-breakdown instrumentation and the "this score looks wrong" control were
built and unit-verified but the assembled page was not. First signed-in session
after deploy settles it.

---

## 4. How to resume

Say **"continue"**. A session should then:

1. Read `docs/PROJECT-STATE.md` — **including its *The pivot* section** — and this
   file. The roadmap and the PRD were written for the gating product and are
   governed by the pivot, not the other way round.
2. Pick from §3 above. The roadmap has one box left and it is a waiting task.
3. `nvm use` first — Node 22.23.2 is pinned in `.nvmrc` and this shell defaults
   to 18.
4. Run `npm test` (130 tests), `npm run lint`, `npm run typecheck` and
   `npm run verify:rls` before committing anything.

**Useful commands**

```
npm run dev              # localhost:3000
npm test                 # 203 tests
npm run verify:rls       # proves RLS denies, by seeding a row first
npm run gates:demo       # requirement extraction against 211 real postings.
                         # The ONLY live caller of src/gates/evaluate.ts's
                         # verdict path — no app code reaches it any more
npm run db:load-fixture   # reload roles into Supabase
npm run db:seed-test-user # recreate the test profile

npm run registry:harvest              # Common Crawl -> registry/candidates.json.
                                      # Reads a URL index; touches no employer
npm run registry:qualify -- --limit N # probe candidates against their own ATS
                                      # API; admits only boards with India roles
npm run registry:qualify -- --regate  # re-apply the review threshold
npm run registry:qualify -- --rename  # re-derive Workday display names, offline
```

**The developer bench:** `/dev/bench` (development only — it 404s in any
production build, including Vercel previews). Drop in several résumés, edit the
parsed fields, and score each against the live index with the real pipeline. It
writes nothing, so it is safe to run while signed in as yourself.

**Signed-in local testing:** visit `/api/dev-signin`. It signs in the seeded
fixture account, refuses to run in production, and **must be deleted** once A2 is
confirmed and real magic-link sign-in works.

---

## 5. Things a fresh session must not undo

Written down because each was reached deliberately and against an obvious default.

- **`boards` has RLS enabled with zero policies.** That is correct — the registry
  is the moat. Company names are denormalised onto `roles` precisely so nobody
  needs to read `boards`.
- **The confidence threshold is 0.7, and an unframed stated minimum scores 0.75**
  (`src/gates/extract.ts`). An earlier 0.6 default cleared 109 of 121 roles for a
  two-year candidate, including Staff and Principal engineering roles. It now
  decides whether a requirement is read into the *score* rather than into a
  refusal, but lowering it still means believing text the extractor barely read.
- **Seniority is judged on the title, never on an invented years figure.** The
  posting's own words are retrieval; a year count nobody wrote down is inference.
- **"Assistant Manager" and "Senior Associate" are junior Indian titles** and are
  deliberately not penalised. Matching bare "Manager" or "Director" manufactures
  false negatives on exactly the jobs the candidate should see.
- **Parsed résumé fields never touch the database before confirmation**, because
  the upload screen promises only confirmed fields are stored. Stage C makes this
  load-bearing rather than tidy: skills feed the score directly, so a hallucinated
  one would move real rankings, and the confirm screen is what contains it.
- ~~**No language model runs anywhere in the MVP.**~~ **Superseded 2026-09-05
  (Stage C), and replaced by a narrower rule that must hold:** a model **reads,
  never decides.** `src/lib/parse/llm.ts` reads skills and domain off the résumé;
  scoring stays deterministic code. The call is **strictly additive** — no key, a
  timeout, malformed JSON or any error returns null and the regex parser's result
  stands. Nothing may make the upload path depend on the model.
- ~~**Marketing, consulting and HR users are told their gate is not live yet.**~~
  **No longer true, and not yet replaced.** There are no gates, onboarding asks
  one unconditional credential question, and those functions' requirement kinds
  are extracted by nothing and scored by nothing. The gap is real and now silent.
  Do not treat its absence as a decision — see PROJECT-STATE open question 4.
- **Nothing is withheld.** A role the candidate cannot get scores badly and sinks;
  it is never hidden. If a future change needs to hide a row, that is a product
  reversal and belongs in PROJECT-STATE's locked table, not in a patch.
- **A thin list must never read as a verdict on the candidate.** The arithmetic
  attributes the shortfall to registry coverage. That principle predates the
  pivot and survived it intact — it is the one thing both products share.
- **⚠️ THE PRUNE IS SCOPED TO BOARDS INGESTED IN THE CURRENT RUN, and that is
  not an optimisation.** `ingest/run.ts` deletes stale roles only for boards that
  came back **complete** this run. The obvious simplification — one global
  `delete where last_seen_at < cutoff` — is what the code used to do, and it is
  catastrophic at any registry too large to sweep in one 52-second function:
  rotation *means* most boards are legitimately unvisited for 30+ days, so the
  global delete reads normal operation as "these jobs are gone" and empties the
  index. Related and equally load-bearing: `fetchAll` returns
  `{ roles, complete }`, and a board that came back incomplete is neither pruned
  nor deactivated. If you find yourself deleting the `complete` flag because
  nothing seems to read it, read this paragraph again.
- **A board is deactivated only on a COMPLETE fetch that found no India roles.**
  A timeout, a 404 or a short read is not evidence about an employer.
- **`registry/boards.json` only ever grows from qualification.** Nothing
  auto-removes; deactivation is the daily ingest's decision, recorded in the
  database, and `syncRegistry()` must never write `active` for a row that already
  exists — doing so resurrects every board the ingest has retired.
- **Copy ships in the same commit as the behaviour it describes.** Stage C
  rewrote the privacy page in its own commit because the old text became false the
  moment the code merged. The deploy order matters for the same reason: Stage C's
  build goes out **before** `GEMINI_API_KEY` is set, never after.

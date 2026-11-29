# /plan-ceo-review — the paid plan (TASK-170)

Reviewed plan: `docs/PAID-PLAN.md` (drafted 2026-10-08). This file is the working review; `PAID-PLAN.md` is not edited until decisions settle.
Run: 2026-11-29, branch `main`, session interactive. Setup answers: D1 = paid plan; D2 = skip /office-hours; D3 = learnings project-only.

## Pre-review audit

- No design doc, no TODOS.md, no stash. Recent work: security deps live (`dpl_7ZLQXGtSqxbJWhWS1xu72fs5cQbB`), TASK-321 live (`dpl_AVkRhZcdzz332tR9pTRfwch5w1Tp`).
- Built and waiting for a price: credits ledger + wallet + promo codes + referrals (`supabase/migrations/0045_credits_referrals.sql`, `src/lib/services/credits.ts:14,24,36,49`, used from `src/app/actions/credits.ts`, `src/app/(app)/profile/page.tsx`, both auth callbacks and `instant-signin.ts`).
- No webhook route exists (CLAUDE.md invariant 2). Taking a payment needs the first one, with signature verification.

## 0A. Premise challenge

**What the plan solves:** which consumer price to charge (credits plus a ₹299/month plan) once hosting moves to paid tiers.

**The real problem, from the repo's own records:**

| Premise | Claim | Receipt | Verdict |
|---|---|---|---|
| P1 | Jobinko has 5–8 real users besides the founder | `docs/PROJECT-STATE.md:3492` (founder's answer, 2026-10-16) | verified (founder-stated) |
| P2 | No conversion rate has ever been measured | `docs/PAID-PLAN.md:47` | verified |
| P3 | ₹299/month needs ≈17 payers just to cover the ≈₹3,960 infrastructure floor | `docs/PAID-PLAN.md:44`; re-derived: 299/1.18 − 299×0.02×1.18 = ₹246.3 → 16.1 payers [measured: arithmetic] | verified |
| P4 | The funding ladder's revenue proof is an institutional pilot ("one paid pilot (even ₹5,000)"), not consumer subscriptions | `docs/STARTUP-POTENTIAL.md:80` | verified |
| P5 | Announcing any paid product needs Vercel Pro first (Hobby is non-commercial) | `docs/PAID-PLAN.md:24`, vendor page read 2026-10-08 | [re-measure before gate] — vendor terms 7 weeks old |
| P6 | Vendor prices: Vercel Pro $20, Supabase Pro $25, Razorpay 2% + GST | `docs/PAID-PLAN.md:18-20` | [re-measure before gate] |
| P7 | ₹88 to the dollar | `docs/PAID-PLAN.md:24` | [estimated] |

`unverified=0` (P5–P7 carry re-measure/estimate tags).

**Finding (premise):** the plan prices a consumer subscription that needs about 17 paying users when there are 5–8 users in total. It answers "what price?" before "who will pay at all?". The funding plan already names a different first proof of payment: one institution paying for a pilot. The do-nothing cost is small and known: ₹0 until Pro is needed, plus the 500 MB database ceiling and the week-idle pause (the daily cron keeps it awake).

## 0B. Existing code leverage

| Sub-problem | Existing code | Notes |
|---|---|---|
| Track what a user may spend | credits ledger, wallet (`credits.ts`) | built, every price empty |
| Promotions and referrals | `redeemPromo`, `claimReferral` | built |
| Take a payment | none | needs Razorpay checkout + the first webhook route, signature-verified |
| Invoice an institution | none | a manual GST invoice needs no code |

## Decision ledger

| ID and owner | Contract and evidence | Current | Proposed | Status | Exact approval and scope |
|---|---|---|---|---|---|
| PREMISE-1 (founder) | Who pays first; P1–P4 | **Consumers: credits + ₹299/month after Pro (`PAID-PLAN.md:35,53-56`)** | ~~B stay free; C institutional pilot first~~ declined | approved | Founder chose A "Consumers, as planned" on D4, 2026-11-29, against the C recommendation. Scope: who pays first only; price points, model mix and timing stay as separate rows. |

## Answered: PREMISE-1 → A (consumers), D4, 2026-11-29

Recorded concern (not a reopening): the plan needs ≈17 payers against 5–8 users; the review sections below must show how the plan reaches paying users, or say it cannot.

### Payload as asked (PREMISE-1)
Commitment comparison:

```text
Commitment              | Source           | Current        | A              | B                 | C
Who pays first          | PAID-PLAN.md:35  | consumers      | consumers      | nobody yet        | one institution
Consumer features       | PAID-PLAN.md:12  | free core      | free core      | all free          | all free
Hosting upgrade (Pro)   | PAID-PLAN.md:53  | before launch  | before launch  | when forced       | before the pilot invoice
Razorpay + webhook code | none built       | needed         | needed         | not needed        | not needed at first
Credits ledger          | 0045 migration   | priced         | priced         | stays unpriced    | stays unpriced
Funding-ladder proof    | STARTUP-POT.:80  | not addressed  | not addressed  | not addressed     | addressed
```

Question: D4 — PREMISE-1: Who should pay Jobinko first?
Project: Jobinko, main branch, reviewing docs/PAID-PLAN.md (TASK-170).
ELI10: The plan picks a price for job seekers (₹299 a month). But Jobinko has 5–8 real users, and that price needs about 17 paying users just to cover hosting. Your funding plan says the payment that impresses grant panels is one college or institute paying for a pilot.
Stakes if we pick wrong: you build checkout and a webhook for buyers who don't exist yet, or you miss the one payment the grant panels ask for.
Recommendation: C because one paying institution is the exact proof the Seed Fund stage asks for.
Note: options differ in kind, not coverage — no completeness score.
Net: the trade is building for consumers who aren't there yet, versus one sales conversation you have to start yourself.
Header: Who pays
A) Consumers, as planned
Credits plus a ₹299 monthly plan, after paid hosting. Effort M, risk medium. ✅ Uses the credits wallet that's already built. ✅ Every new user could become revenue without a sales call. ❌ Needs about 17 payers out of 5–8 users, plus checkout and the first webhook.
B) Nobody yet
Stay free; upgrade hosting only when forced. Effort S, zero implementation work, risk low. ✅ Costs nothing and keeps every hour on getting users. ✅ The "free" promise on the site stays true. ❌ No proof anyone will pay, which the funding ladder asks for.
C) One institution first (recommended)
A college or training institute pays for a pilot; every candidate stays free. Effort S, risk medium. ✅ It's the exact revenue proof the Seed Fund stage names. ✅ A manual invoice needs no checkout code at all. ❌ You have to find and sell one institution yourself.

## 0C. Dream state

```
  CURRENT STATE                    THIS PLAN                          12-MONTH IDEAL
  Free, Hobby hosting,     --->    Pro hosting, Razorpay checkout,  ---> A paid tier that covers hosting
  5–8 users, credits               credits priced + ₹299/month,          and model costs from users who
  ledger unpriced                  "free" copy changed on launch day     came for the free core; a measured
                                                                         conversion rate; refunds handled
```

The plan moves toward the ideal only if users arrive; it contains no step that brings them.

## 0E. Mode (estimate)

Planned changed files, **estimated**: migration for prices/orders, payment service, checkout action, webhook route, pricing page, metering in 3–4 AI actions (tailor, cover letter, rewrite, interview bank), landing and pricing copy, terms and refund pages, tests ≈ 17. Rule: >15 → recommend SCOPE REDUCTION.

**Mode selected: HOLD SCOPE** (founder, D5, 2026-11-29; recommendation was SCOPE REDUCTION). Handoff: `Mode: HOLD SCOPE; approved decisions: PREMISE-1.` No question log (QUESTION_TUNING false). Review depth: implementation-ready (default; not narrowed by the founder).

## 0G. HOLD SCOPE checks

1. **Complexity:** ≈17 files (estimate) and two new services (payments, metering) — over the 8-file line. Fewer moving parts for the same goal: Razorpay hosted Payment Links/Pages instead of an embedded checkout removes the checkout UI and its client script; the webhook stays. Recorded as a pending implementation choice for /plan-eng-review (row CHECKOUT-1), not a scope change.
2. **Minimum changes for the goal** ("a consumer can pay and get what they paid for"): Pro hosting; a purchase → credits path (webhook, signature-verified, idempotent on the payment id); one metered feature; pricing + terms + refund pages; copy change on launch day. The monthly plan is deferrable without blocking that goal — not proposed for deferral, because the founder held scope (D5).
3. **Invariants kept:** never gate users out (`PAID-PLAN.md:12`); auto-apply not priced by volume (`PAID-PLAN.md:35`); copy says free until launch day (`PAID-PLAN.md:59`); webhook signature verified before trusting the payload (CLAUDE.md invariant 2).

## 0I. Temporal interrogation (human team / CC+gstack)

```
HOUR 1 (foundations):  Which features are metered and what free users keep (SCARCITY-1). Entity/KYC for Razorpay (ENTITY-1).
HOUR 2-3 (core):       purchase→ledger webhook; 'purchase' reason in credit_ledger (check constraint today: promo|referral|referral-welcome|grant|spend|refund, 0045:32).
HOUR 4-5 (integration):paid model key so paid capacity exists (MODEL-1); spend race (RACE-1); deletion vs. records (RETAIN-1).
HOUR 6+ (polish):      refunds, receipts (email domain unverified), pricing page states, launch-day copy swap.
Effort: human ~2–3 weeks / CC ~2–3 days (estimate), excluding legal/GST and Razorpay onboarding time.
```

## Facts found in code for the review sections (OBSERVED, 2026-11-29)

| Fact | Receipt |
|---|---|
| Free AI writing has no monthly cap — only short-window burst limits (tailor 10/10 min, studio 5/10 min, cover letter 8/10 min, rewrite 20/10 min) | `src/app/actions/tailor.ts:26`, `tailor-studio.ts:34`, `copilot-tools.ts:42`, `rewrite-bullet.ts:40` |
| Those limits live in server memory, per instance — not a basis for metering | `docs/gstack-runs/2026-11-29/03b-review-resume-engine.md` (rate limiter is per-instance) |
| AI writing runs on a free shared Groq key (~8,000 tokens/min for everyone) plus Gemini | `src/lib/tailor.ts`, `src/lib/parse/llm.ts`, env `GROQ_API_KEY`, `GEMINI_MODEL`; `PAID-PLAN.md:22` |
| ~~`spend_credits` checks the balance then inserts, with no lock~~ **CORRECTED: it already takes `pg_advisory_xact_lock(hashtext(v_user::text))` before the check** (outside voice; re-read 2026-11-29) | `supabase/migrations/0045_credits_referrals.sql:68` |
| The ledger is written only by SECURITY DEFINER functions / service role; users can only read their own rows | `0045_credits_referrals.sql:9-10,40` |
| Deleting an account cascades the credit ledger and referrals | `0045_credits_referrals.sql:30,104-105`; `src/app/actions/delete-account.ts:10` |
| Founder has no registered company | `docs/PROJECT-STATE.md:3492` |

## Section 1: Architecture Review

```
                     (new)                         (new)                      (existing)
  Pricing page ──► Razorpay hosted checkout ──► POST /api/webhooks/razorpay ──► purchase_credits() ──► credit_ledger
       │                                         verify X-Razorpay-Signature      SECURITY DEFINER       (+ 'purchase')
       │                                         idempotent on payment id
       ▼
  AI actions (tailor, studio, cover letter, rewrite) ──► spend_credits() ──► credit_ledger
       │                          (existing, needs lock)
       ▼
  Groq shared free key  ◄── today, for everyone; paid users hit the same 8k tokens/min ceiling (MODEL-1)
```

Findings:
- **CRITICAL GAP — SCARCITY-1:** the plan sells "more AI writing per month" (`PAID-PLAN.md:31`), but free users have no monthly allowance to exceed. Selling more requires first deciding what free users keep per month. Pending founder decision.
- **CRITICAL GAP — MODEL-1:** paid capacity runs on the same free shared key as everyone; at busy times a payer gets the same "try again" as a free user. The plan lists a paid key as "to be measured" (`PAID-PLAN.md:22`), not as a launch requirement.
- **WARNING — CHECKOUT-1:** hosted Payment Links vs embedded checkout; pending for /plan-eng-review.
- Scaling: at 10× (≈80 users) the free Groq key's per-minute ceiling breaks first; Supabase Pro removes the 500 MB ceiling.
- Rollback: turn metering off with one flag (`PAID_PLAN_ENABLED`); payments already taken are refunded through Razorpay; copy returns to "free". Reversibility depends on never deleting purchase records (RETAIN-1).

### Ledger rows opened in Section 1

| ID and owner | Contract and evidence | Current | Proposed | Status | Exact approval and scope |
|---|---|---|---|---|---|
| SCARCITY-1 (founder, S1) | Payer must get more than a free user; never gate scoring/results (`PAID-PLAN.md:12,31`; limits at `tailor.ts:26` etc.) | **A: free users get a monthly allowance of AI writes; payers get more; scoring/results stay free** | ~~B, C~~ declined | approved | Founder chose A on D6, 2026-11-29. Scope: introduce a database-counted monthly allowance for AI writing actions only. The allowance numbers (e.g. 5 tailors, 5 letters) are examples, not approved values — they stay a pending pricing choice (ALLOWANCE-1). |
| MODEL-1 (founder, S1) | Paid capacity must be deliverable (`PAID-PLAN.md:22`) | **A: payers' AI calls use a paid model account with a per-user monthly budget; free users stay on the free key; required before launch** | ~~B, C~~ declined | approved | Founder chose A on D7, 2026-11-29. Scope: routing by plan + per-user budget + launch blocker. Which provider/model and the budget size stay open (MODEL-COST-1, measured first). |
| CHECKOUT-1 (eng review) | Hosted vs embedded checkout | none | pending | unresolved | owner /plan-eng-review |
| MODEL-COST-1 (founder + eng) | Cost per paying user, measured | unmeasured | pending measurement | unresolved | non-blocking here; must be measured before prices are set |
| ALLOWANCE-1 (founder, pricing) | Exact free monthly numbers per action | none | pending — set with prices (`PAID-PLAN.md` §5 #3) | unresolved | non-blocking for this review; owner: founder with `studio-define-pricing` |

## Answered: SCARCITY-1 → A, D6, 2026-11-29

### Payload as asked (SCARCITY-1)
Commitment comparison:

```text
Commitment                  | Source            | Current        | A                     | B                      | C
Free scoring/results        | PAID-PLAN.md:12   | free           | free                  | free                   | free
Free AI writing per month   | tailor.ts:26 etc. | unlimited      | capped allowance      | unlimited              | unlimited
What payers get             | PAID-PLAN.md:31   | "more writing" | writing past the cap  | premium-model + extras | nothing measurable
Metering in the database    | 0045 ledger       | none           | per-month count       | per premium action     | none
```

Question: D6 — SCARCITY-1: What does a paying user get that a free user doesn't?
Project: Jobinko, main branch, reviewing the consumer paid plan (TASK-170).
ELI10: The plan sells "more AI writing per month". But today free users have no monthly limit at all. They can tailor résumés and write cover letters as often as they like, with only a short cool-down. So "more" means nothing until you decide what free users keep each month. Scores and results stay free either way.
Stakes if we pick wrong: people pay and notice they get nothing extra (refunds and trust lost), or free users feel something was taken away.
Recommendation: A because it's the only option where paying visibly buys something, while scoring stays free as the locked rule requires.
Completeness: A=9/10, B=7/10, C=3/10
Net: a monthly limit on free AI writing makes the plan real; leaving free unlimited keeps goodwill but weakens the reason to pay.
Header: Paid gets
A) Free monthly allowance (recommended)
Free users get a set number of AI writes a month (for example 5 tailored résumés, 5 cover letters); payers get more. Effort M, risk medium. ✅ Paying clearly buys something a free user can't do that month. ✅ Uses the credits ledger already built to count usage. ❌ Free users who write a lot today will hit a limit they didn't have before.
B) Free stays unlimited
Paid sells only extras: a stronger AI model for tailoring and the full interview bank. Effort M, risk medium. ✅ Nothing is taken from anyone who uses Jobinko today. ✅ Clear story: free is complete, paid is premium. ❌ "Better quality" is hard to prove, so fewer people will pay.
C) Launch as written
Sell the plan now; decide limits later. Effort S, risk high. ✅ No new limits to build before launch. ✅ Fastest to announce. ❌ Payers get nothing measurable, which invites refunds and complaints.

## Answered: MODEL-1 → A, D7, 2026-11-29

### Payload as asked (MODEL-1)
Commitment comparison:

```text
Commitment                     | Source            | Current           | A                         | B                        | C
Free users' AI calls           | tailor.ts, llm.ts | shared free key   | shared free key           | paid key                 | shared free key
Paying users' AI calls         | PAID-PLAN.md:22   | shared free key   | paid key + monthly budget | paid key                 | shared free key
Launch blocked until in place  | —                 | —                 | yes                       | yes                      | no
Monthly model cost             | unmeasured        | ₹0                | grows with payers only    | grows with every user    | ₹0
```

Question: D7 — MODEL-1: Which AI account should paying users run on?
Project: Jobinko, main branch, reviewing the consumer paid plan (TASK-170).
ELI10: Every AI feature today runs on one free account shared by all users, capped at about 8,000 tokens a minute (roughly a few résumés a minute in total). If a payer uses it at a busy moment, they get the same "try again later" as a free user. Selling "more AI writing" needs AI capacity that is actually there when they pay for it.
Stakes if we pick wrong: payers hit "try again later" right after paying, or the AI bill grows with free users who pay nothing.
Recommendation: A because payers get guaranteed capacity while the cost grows only with people who pay.
Completeness: A=9/10, B=8/10, C=3/10
Net: a paid account just for payers is the safe split; upgrading everyone is simpler but costs more as free use grows.
Header: AI account
A) Paid account for payers (recommended)
Payers' requests go to a paid AI account with a monthly budget each; free users stay on the free one. Required before launch. Effort M, risk low. ✅ Payers never share the free account's limit. ✅ The AI bill grows only with paying users. ❌ Two code paths to keep working, and the cost per user must be measured first.
B) Paid account for everyone
Move all AI calls to one paid account. Required before launch. Effort S, risk medium. ✅ One code path, and free users get faster, more reliable results too. ✅ Simplest to build. ❌ The bill grows with free use, which pays nothing.
C) Keep the free account
Launch on the shared free account. Effort S, zero implementation work, risk high. ✅ Costs nothing. ✅ No change before launch. ❌ Payers can be refused at busy moments, the worst first experience after paying.

Section 1 decision gate: SCARCITY-1 → A (D6), MODEL-1 → A (D7); CHECKOUT-1 pending for /plan-eng-review. Applied to accepted scope: a monthly allowance counted in the database for AI writing actions; payer routing to a paid model account with a per-user budget, launch-blocking.

## Section 2: Error & Rescue Map

```
  CODEPATH                         | WHAT CAN GO WRONG                          | CLASS
  ---------------------------------|--------------------------------------------|-------------------------
  POST /api/webhooks/razorpay      | bad/missing signature                      | SignatureInvalid
                                   | same event delivered twice                 | DuplicateEvent
                                   | event for unknown user/order               | OrphanPayment
                                   | DB down while crediting                    | LedgerWriteFailed
  purchase → credits               | paid but webhook never arrives             | WebhookMissing
  spend_credits() before AI write  | balance too low                            | InsufficientCredits
                                   | two writes at once overspend (RACE-1)      | ConcurrentSpend
  AI write on paid account         | provider 429 / timeout / 5xx               | ModelUnavailable
                                   | empty, malformed or refused output         | ModelBadOutput
                                   | per-user monthly budget used up            | BudgetExhausted
  monthly allowance counter        | month rollover timezone (IST vs UTC)       | AllowanceBoundary
  refund                           | refund issued, credits already spent       | RefundAfterSpend

  CLASS               | RESCUED? | RESCUE ACTION                                        | USER SEES
  --------------------|----------|------------------------------------------------------|---------------------------------
  SignatureInvalid    | Y (plan) | 401, log, no write                                   | nothing (not a user path)
  DuplicateEvent      | Y        | ledger unique (user_id, ref) on payment id (0045:36) | credits once
  OrphanPayment       | N ← GAP  | park in a payments table, alert founder              | support reply
  LedgerWriteFailed   | N ← GAP  | return 5xx so Razorpay retries (it retries for 24h)  | credits arrive late
  WebhookMissing      | N ← GAP  | reconcile job: fetch captured payments daily         | "payment received, credits soon"
  InsufficientCredits | Y        | spend returns false (0045:71)                        | "out of credits — buy more / wait for next month"
  ConcurrentSpend     | N ← GAP  | RACE-1                                               | silent overspend ← BAD
  ModelUnavailable    | N ← GAP  | refund the spent credit (reason 'refund') then error | "nothing was charged, try again"
  ModelBadOutput      | partial  | tailor/parse already handle bad JSON (model-failures.test.ts); must refund the credit | same as above
  BudgetExhausted     | N ← GAP  | fall back to the free account, tell the user         | "running on the standard model"
  AllowanceBoundary   | N ← GAP  | count months in Asia/Kolkata                         | allowance resets at IST midnight
  RefundAfterSpend    | N ← GAP  | refund money; ledger may go negative → block spends  | owner decision in refund terms
```

Gaps (7) are direct requirements of approved scope (PREMISE-1, SCARCITY-1, MODEL-1): a payer must get what they paid for or not be charged. They go to Implementation Tasks without a separate question, except RACE-1 (Section 4).

Section 2 decision gate: no new choice; gaps covered by approved rows. 

## Section 3: Security & Threat Model

| Threat | Likelihood | Impact | Mitigated by plan? |
|---|---|---|---|
| Forged webhook grants free credits | Med | High | Yes, if signature is verified before parsing (CLAUDE.md invariant 2); test required |
| Replayed webhook | Med | Med | Yes — idempotent on payment id via ledger unique index (`0045_credits_referrals.sql:36`) |
| Client sets its own price or credit amount | Med | High | Must be: amount comes from the server-side order, never the browser |
| User writes their own ledger rows | Low | High | Already prevented: no insert policy; definer functions only (`0045:9-10`) |
| Razorpay secret leaks to the browser | Low | High | Server env only, never `NEXT_PUBLIC_*` (CLAUDE.md §6) |
| **Payment records deleted with the account** | High (any deletion) | High (legal) | **No** — `on delete cascade` (`0045:30`). RETAIN-1 |
| Prompt injection via job descriptions into paid model | Med | Low | Same as today; no new surface |
| Founder has no registered company; Razorpay KYC and GST invoices | High | High | **Unverified** — ENTITY-1, founder must check before any build |

New dependency: Razorpay server SDK or plain HTTPS + HMAC (prefer HMAC with `crypto`, no new package — reuse ladder rung 2).

### Ledger rows opened in Section 3

| ID and owner | Contract and evidence | Current | Proposed | Status | Exact approval and scope |
|---|---|---|---|---|---|
| RETAIN-1 (founder, S3) | Account deletion vs payment-record retention (`0045:30` cascade; GST record-keeping — INFERRED, accountant TBD) | **A: payment and refund records survive deletion with name/email removed; all else deleted; delete screen wording updated** | ~~B~~ declined | approved | Founder chose A on D8, 2026-11-29. Scope: payment/refund records only; retention period set by the accountant (TBD). |
| ENTITY-1 (founder, verification) | Razorpay onboarding and GST invoices without a registered company (`PROJECT-STATE.md:3492`) | unverified | founder checks with Razorpay + accountant before any build | unresolved | blocking verification, not a design choice |

## Answered: RETAIN-1 → A, D8, 2026-11-29

### Payload as asked (RETAIN-1)
Commitment comparison:

```text
Commitment                      | Source            | Current        | A                               | B
Profile, résumé, scores deleted | delete-account.ts | yes            | yes                             | yes
Credit spends/promos deleted    | 0045:30 cascade   | yes            | yes                             | yes
Payment + refund records        | none yet          | n/a            | kept, name/email removed        | deleted
Deletion notice wording         | /profile          | "everything"   | "except payment records the law requires" | unchanged
```

Question: D8 — RETAIN-1: When a paying user deletes their account, what happens to their payment records?
Project: Jobinko, main branch, reviewing the consumer paid plan (TASK-170).
ELI10: Today "delete my account" wipes everything, including the credits history. Once people pay, Indian tax rules generally require a business to keep sales records for years (exact rule: your accountant). If deletion wipes them, you could be unable to prove a sale, issue a refund or file GST.
Stakes if we pick wrong: a tax or refund dispute with no records, or a deletion promise that isn't true.
Recommendation: A because it keeps the records the law expects while removing who the person was.
Completeness: A=9/10, B=4/10
Net: an honest "we keep receipts, not you" beats "we delete everything" that breaks tax records.
Header: Deletion
A) Keep receipts, remove the person (recommended)
Payment and refund records stay, with the name and email removed; everything else is deleted. The delete screen says so. Effort S, risk low. ✅ You can still prove a sale, refund or file GST. ✅ The person's résumé, profile and searches are still fully deleted. ❌ "Delete everything" is no longer literally true, so the wording must change.
B) Delete everything, as today
Payment records go with the account. Effort S, zero implementation work, risk high. ✅ Simplest promise to users. ✅ No change to the delete flow. ❌ Likely breaks tax record-keeping and makes refunds impossible to verify.

Section 3 decision gate: RETAIN-1 → A (D8). ENTITY-1 stays an open blocking verification for the founder.

## Section 4: Data Flow & Interaction Edge Cases

Purchase flow:
```
INPUT (Razorpay event) -> VALIDATION (HMAC signature, event type 'payment.captured') -> TRANSFORM (order id -> user, pack -> credits, server-side table)
  -> PERSIST (payments row kept per RETAIN-1; ledger +credits ref=pay_<id>) -> OUTPUT (200 to Razorpay; wallet shows new balance)
shadow: missing signature -> 401 | unknown order -> park + alert | duplicate -> unique ref, 200 no-op | DB error -> 5xx, Razorpay retries | refund event -> ledger 'refund'
```

Spend flow (async ordering):
```
Invariant: balance never goes below 0 from spends.
  op A (tailor)            op B (cover letter)        shared: balance = 1
  sum(delta) = 1  ok        .                          1
  .                         sum(delta) = 1  ok         1
  insert -1                 .                          0
  .                         insert -1                  -1   <- violates invariant (no lock, 0045:71-72)
```
~~Both orders end at −1 … Nothing prevents it today.~~ **CORRECTED:** the advisory lock at `0045:68` serialises the two spends per user, so the second re-checks and fails. The diagram above shows the schedule the lock prevents.

| Interaction | Edge case | Handled? | How |
|---|---|---|---|
| Buy credits | double-click Pay | Partly | Razorpay order is single-use; webhook idempotent |
| Buy credits | closes tab after paying | Yes | webhook credits regardless of the browser |
| Buy credits | paid, webhook late | **No** | "payment received, credits soon" state + daily reconcile (Section 2) |
| AI write | allowance hits 0 mid-request | **No** | spend before calling the model; refund on model failure |
| AI write | two tabs at once | **No** | RACE-1 |
| Month rollover | user in IST at 00:30 | **No** | count months in Asia/Kolkata |

### Ledger row opened in Section 4

| ID and owner | Contract and evidence | Current | Proposed | Status | Exact approval and scope |
|---|---|---|---|---|---|
| RACE-1 (eng, S4) | Balance never negative from spends (`0045:68` lock exists) | **Lock already present; only the concurrent-spend test is missing** | ~~add a lock~~ withdrawn — the question rested on a false fact | approved (corrected) | D9 answer (A) was given on the reviewer's false claim. Factual correction, no behaviour change: the approved scope reduces to the concurrency test. Founder told in chat. |

## Answered: RACE-1 → A, D9, 2026-11-29

### Payload as asked (RACE-1)
Commitment comparison:

```text
Commitment                         | Source      | Current     | A                         | B
Two spends at once can both pass   | 0045:71-72  | yes         | no (second waits, re-checks) | yes
Test proving it                    | none        | none        | concurrent-spend test     | none
Code change                        | —           | —           | one migration, ~3 lines   | none
```

Question: D9 — RACE-1: Should two AI writes at the same moment be able to spend the same last credit?
Project: Jobinko, main branch, reviewing the consumer paid plan (TASK-170).
ELI10: The code that spends a credit checks "do you have enough?" and then subtracts. If someone starts two AI writes at the same instant (two tabs, a double-click), both checks can pass before either subtraction, so they get two writes for one credit and the balance goes below zero.
Stakes if we pick wrong: paid credits leak quietly, and balances go negative, which confuses users and your accounts.
Recommendation: A because it is a three-line lock with a test, and the books stay correct.
Completeness: A=10/10, B=3/10
Net: a tiny fix now versus a slow, silent leak in paid credits.
Header: Overspend
A) Lock it (recommended)
Spending takes a short per-user lock, so the second write waits and re-checks. Add a test that fires two at once. Effort S, risk low. ✅ Balances can never go below zero from spends. ✅ One small database change plus a test. ❌ A second simultaneous write waits a fraction of a second.
B) Leave it
Accept occasional overspend. Effort S, zero implementation work, risk medium. ✅ No change needed. ✅ Overspend is limited to a few credits each time. ❌ Paid credits leak and balances can go negative without anyone seeing.

Section 4 decision gate: RACE-1 → A (D9). Other edge cases (late webhook, mid-request allowance, IST rollover) are direct requirements of PREMISE-1/SCARCITY-1 → tasks.

## Section 5: Code Quality Review

- **Fits existing patterns:** money logic belongs in `src/lib/services/` (invariant 3), the webhook in `src/app/api/webhooks/` (invariant 2), Zod on the webhook body (invariant 5). The credits ledger already follows the definer-function pattern; a `purchase_credits(p_user, p_amount, p_ref)` definer function, callable only by the service role, matches it.
- **Duplication risk:** the plan meters 4+ AI actions (tailor, studio, cover letter, rewrite). One shared `chargeOrAllow(user, action)` in `src/lib/services/credits.ts`, called by each action, avoids four copies of allowance + spend + refund logic. **WARNING** if each action does its own.
- **Rate limits are not metering:** the in-memory `checkRateLimit` (per instance) must not be used to count monthly allowance. Use the ledger.
- **Over-engineering to avoid:** subscription billing engines, proration, plan tiers beyond one monthly plan (HOLD scope).
- No method here should exceed 5 branches; `chargeOrAllow` is the one to watch.

Section 5 decision gate: no new choice. "No issues found" does not apply — 1 warning (shared helper), carried into tasks as the approach for approved scope.

## Section 6: Test Review

```
NEW THING                            | TYPE        | HAPPY                    | FAILURE                         | EDGE
-------------------------------------|-------------|--------------------------|---------------------------------|------------------------------
Webhook signature check              | unit        | valid sig → 200          | bad/missing sig → 401, no write | body tampered after signing
Webhook idempotency                  | integration | captured → +credits once | same event twice → +credits once | refund event after spend
purchase_credits definer fn          | integration | service role adds credits| authenticated user calls → denied | amount ≤ 0 rejected
spend_credits lock (RACE-1)          | integration | one spend → −1           | balance 0 → false               | two concurrent spends on 1 credit → exactly one succeeds
Monthly allowance (SCARCITY-1)       | unit        | under cap → allowed      | over cap, no credits → refused  | IST month boundary (23:59 vs 00:01)
Payer routing (MODEL-1)              | unit        | payer → paid account     | paid account 429 → free account + notice | budget exhausted
Model failure refunds credit         | unit        | output ok → spend kept   | timeout → 'refund' row          | malformed JSON → refund
Deletion keeps receipts (RETAIN-1)   | integration | delete → payments kept, PII removed | — | user with refunds
Scoring stays free                   | unit        | over cap → scoring works | —                               | zero credits, scores visible
```
Assertions: "exactly one of two concurrent spends succeeds and the balance ends at 0" (`no_claim`=real Postgres locking only if the test runs against a real database, not a mock); "signature check rejects any byte change" (`no_claim`=none beyond protects); "a user over the free allowance still sees every score" (protects the locked never-gate-users-out rule; `no_claim`=none beyond protects).
2am-Friday test: a recorded real Razorpay test-mode webhook replayed against a preview deployment. Hostile-QA test: fire the same captured event 50 times concurrently. Chaos test: kill the DB mid-webhook, confirm Razorpay's retry credits exactly once.
Pyramid: mostly unit, 4 integration, 1 end-to-end in Razorpay test mode. Flakiness: month-boundary tests must inject the clock.

Section 6 decision gate: all rows test approved behaviour; no new verification-scope choice.

## Section 7: Performance Review

- Balance = `sum(delta)` over the user's rows each spend (`0045:71`); fine at today's scale; the existing index `credit_ledger_recent (user_id, created_at desc)` covers it. At ~1,000 rows per user, add a cached balance. Not needed now.
- Monthly allowance count: count this month's 'spend' rows per action; needs `reason, created_at` filtering on the same index. **OK.**
- Webhook is one small write; no background job. Daily reconcile job: one Razorpay list call; fits the existing cron pattern (`lib/cron-route.ts`).
- Slowest new path: paid model call (seconds), unchanged from today.

Section 7: No issues found.

## Section 8: Observability & Debuggability Review

Gaps (all launch scope under prime directive 5):
- Log every webhook (event id, type, result) and every spend/refund with user id and action — Sentry is already wired (`api/monitoring`).
- Daily numbers: payments captured, credits granted, spends, refunds, payer model spend vs budget. A short line in the existing daily audit is enough.
- Alert: any parked orphan payment; webhook 4xx/5xx; paid model spend > 80% of a user's monthly budget.
- Runbook entry in `docs/RUNBOOK.md`: "user says they paid but has no credits" → look up payment id, check ledger ref, re-run reconcile.

Section 8: 4 gaps → tasks.

## Section 9: Deployment & Rollout Review

```
1. Founder: ENTITY-1 check, Vercel Pro, Supabase Pro, Razorpay test keys   (before any code ships)
2. Migration: payments table (kept on delete), 'purchase' reason, purchase_credits(), spend lock   (additive, no locks on big tables)
3. Deploy code behind PAID_PLAN_ENABLED=false (metering off, pricing page hidden)
4. Razorpay TEST mode end-to-end on production with founder account
5. Flip flag on + copy change from "free" to real terms, same day (PAID-PLAN.md §5 #7)
```
Rollback: flag off (metering stops, pricing hidden) in one env change + redeploy (~5 min); refunds through Razorpay dashboard; migrations stay (additive). Old/new code side by side: the new migration is additive, old code ignores new columns. Post-deploy: webhook test event, one test purchase, one spend, one refund, within the first hour.

Section 9: 1 risk flagged — production copy and flag must flip together, or the site advertises a plan that is off (or charges while saying free).

## Section 10: Long-Term Trajectory Review

- Debt: two AI routing paths (MODEL-1) — document in code why. Monthly allowance numbers live in one config, not scattered.
- Reversibility: **3/5** — the flag makes the feature reversible, but once anyone has paid, refunds and retained records make it a commitment.
- Ecosystem fit: Server Actions + one webhook route + definer functions match the repo's rules.
- 1-year question: obvious to a new engineer if `chargeOrAllow` is the single entry point and the ledger reasons are documented.

Section 10: 2 debt items.

## Section 11: Design & UX Review

UI scope: pricing page, allowance/credits meter, "out of free writes" state, purchase success/pending states, delete-account wording.
```
 profile/wallet ──► "3 of 5 free writes left this month"
       │
 AI write ──(allowance left)──► result
       │
       └─(0 left, no credits)──► "You've used this month's free writes. Scores stay free.  [Buy credits] [Wait until 1 Dec]"
                                          │
                                   pricing page ──► Razorpay ──► return: "Payment received — credits added" / "…arriving shortly"
```
| Feature | Loading | Empty | Error | Success | Partial |
|---|---|---|---|---|---|
| Pricing | — | — | Razorpay down: "try again" | — | — |
| Purchase return | "checking payment…" | — | failed: "no money taken" | credits shown | paid, credits pending |
| Allowance meter | skeleton | 0 used | can't load: hide, don't block | count | — |

- Must follow `docs/DESIGN.md` tokens; no new colours. The out-of-allowance message must never hide a score (never-gate rule).
- Mobile: the meter and the pay button must work at 360 px (TASK-327 found sub-44 px tap targets elsewhere).
- Recommend `/plan-design-review` before building the pricing page.

Section 11: 3 issues (states, never-gate wording, mobile tap targets).


## Outside Voice — Claude subagent (native fallback; Codex not installed)

OUTSIDE VOICE (Claude subagent): 12 findings, VERDICT: FINDINGS. Full text in the session transcript; summarised with dispositions:

| # | Sev | Finding | Checked | Disposition |
|---|---|---|---|---|
| 1 | Critical | RACE-1 lock already exists (`0045:68`) | **confirmed** | factual correction applied; RACE-1 reduced to the test |
| 2 | High | Ledger cannot count free uses (no action column; `delta <> 0`; spend refuses 0 balance) | **confirmed** (`0045:30-33,71`) | reopens SCARCITY-1 (its pro was false) |
| 3 | High | Instant sign-in makes free allowance and referral welcome credits farmable | **confirmed** (`instant-signin.ts:39-48`; `0045:23`) | new row SIGNUP-1 |
| 4 | High | A typed-email payer cannot sign back in (Google only); email not live | **confirmed** (`instant-signin.ts:47`; `PAID-PLAN.md:21`) | new row SIGNUP-1 |
| 5 | High | ₹299 monthly plan undefined (no plan status, expiry, renewal); "payer" undefined | accepted (no such table exists) | new row MONTHLY-1 |
| 6 | Medium | Three overlapping meters; budget fallback degrades a paid write | accepted | reopens MODEL-1 |
| 7 | Medium | Refund vs idempotent ref conflict; no definer fn writes 'refund' | **confirmed** (`0045:70`: existing ref returns true) | task, ref scheme = request id + attempt |
| 8 | High | Zero-code test of PREMISE-1: Payment Link + manual `grant` row; no success measure or stop rule | accepted ('grant' reason exists, `0045:32`) | new row FIRST-STEP-1 |
| 9 | Medium | ENTITY-1 sets the timeline; individual onboarding means re-KYC later | accepted | ENTITY-1 stays blocking |
| 10 | Medium | A free cap cuts usage the funding path needs | accepted | input to SCARCITY-1 re-ask |
| 11 | Low | Test-mode payments land in undeletable production records; payments FK must be `set null` | accepted | tasks |
| 12 | Low | PAID-PLAN.md stale (Saaf name, 27,882 roles vs Stage BW, prices 7 weeks old) | accepted | task |

### Ledger rows opened by the outside voice

| ID and owner | Contract and evidence | Current | Proposed | Status | Exact approval and scope |
|---|---|---|---|---|---|
| FIRST-STEP-1 (founder) | How to test PREMISE-1 (OV #8) | **A: Razorpay Payment Link + manual 'grant', a goal (e.g. 5 payers in 60 days) and a stop rule; build only if the goal is met** | ~~B build first~~ declined | approved | Founder chose A on D10, 2026-11-30. Scope: the first step only; the goal number is an example, set in TEST-OFFER-1. Vercel Pro and ENTITY-1 still precede any paid offer. |
| SCARCITY-1 | reopened (OV #2, #10) | A approved on a false pro | re-ask after FIRST-STEP-1 | reopened | — |
| MODEL-1 | reopened (OV #6) | A | re-ask after FIRST-STEP-1 | reopened | — |
| SIGNUP-1 (founder) | farming + payer sign-in (OV #3, #4) | any typed email gets an account | pending | unresolved | — |
| MONTHLY-1 (founder) | define or defer the ₹299 plan (OV #5) | undefined | pending | unresolved | — |

## Answered: FIRST-STEP-1 → A, D10, 2026-11-30

Finding while applying it: no feature spends credits today (every price empty, `PAID-PLAN.md:4`), so a manual credit grant buys nothing. The test needs a concrete offer (TEST-OFFER-1).

### Payload as asked (FIRST-STEP-1)
Commitment comparison:

```text
Commitment                 | Source            | Current        | A                                  | B
Who pays first             | PREMISE-1         | consumers      | consumers                          | consumers
Code before first payment  | review est.       | ≈17 files      | 0 files                            | ≈17 files
How money is taken         | —                 | checkout+hook  | Razorpay Payment Link, by hand     | checkout + webhook
How credits are given      | 0045:32 'grant'   | webhook        | founder adds a 'grant' row by hand | webhook
Success measure / stop rule| none              | none           | N payers in 60 days, else stop     | none
Needs Vercel Pro first     | PAID-PLAN.md:24   | yes            | yes (any paid offer)               | yes
```

Question: D10 — FIRST-STEP-1: Test whether anyone will pay before building the full system?
Project: Jobinko, main branch, reviewing the consumer paid plan (TASK-170).
ELI10: You chose "consumers pay first". The full build is about 17 files: checkout, a payment listener, free limits, two AI accounts and legal pages. But you can test the same idea this week with no code. Send your 5–8 users a Razorpay payment link, and when someone pays, add their credits by hand. Build the system only once people actually pay.
Stakes if we pick wrong: weeks of building for buyers who may not exist, or a manual process that annoys the first payers.
Recommendation: A because it answers "will anyone pay?" before any build, and keeps your choice that consumers pay first.
Completeness: A=8/10, B=9/10
Net: one week and zero code to learn the answer, versus weeks of code that assume the answer is yes.
Header: First step
A) Test with a payment link first (recommended)
Send a Razorpay payment link to your users; add credits by hand when someone pays; set a goal (for example 5 payers in 60 days) and stop if it's missed. Effort S, zero code, risk low. ✅ Answers "will anyone pay?" in days, not weeks. ✅ Nothing to undo if nobody pays. ❌ Manual work for you each time someone pays.
B) Build the full system
Build checkout, the payment listener, free limits and the rest, then announce. Effort L, risk high. ✅ Fully automatic from the first payment. ✅ Looks finished on day one. ❌ Weeks of work that assume people will pay, with 5–8 users to test it on.

## Answered: TEST-OFFER-1 → A (founding-member pre-order), D11; PARK-1 → A (park), D12 — 2026-11-30

### Payload as asked (TEST-OFFER-1)
Question: D11 — TEST-OFFER-1: What do people pay for in the test?
Header: Test offer
A) Founding-member pre-order (recommended)
₹299 now for the paid plan when it launches, plus a founding-member price for life; full refund if it never launches. Effort S, zero code, risk low. ✅ Tests the exact plan you want to build. ✅ Nothing has to work differently on the site. ❌ People pay for a promise, which fewer will do than for something they get today.
B) Done-for-you résumé tailoring
₹299 and you (with Jobinko's tools) tailor their résumé to 3 jobs and send it back. Effort S, zero code, risk low. ✅ They get something real this week. ✅ You learn what they value most. ❌ Your time per sale, and it tests a service, not the software plan.

### Payload as asked (PARK-1)
Question: D12 — PARK-1: Park the four build decisions until the test passes?
Header: Build Qs
A) Park until someone pays (recommended)
The free monthly limit, the paid AI account, the sign-up checks and the monthly-plan design wait until the test hits its goal; the corrected facts stay recorded. Effort S, zero code, risk low. ✅ No decisions made for a build that may never happen. ✅ They're answered later with real buyer feedback. ❌ If the test succeeds, building waits a few days for these answers.
B) Decide them now
Answer all four today. Effort S, risk low. ✅ The build can start the day the test succeeds. ✅ Nothing left open. ❌ Decisions made without knowing if anyone pays, or what for.

### Ledger — final state of rows changed after Section 11

| ID | Status | Exact approval and scope |
|---|---|---|
| TEST-OFFER-1 | approved | D11 A: ₹299 founding-member pre-order of the future paid plan, founding price for life, full refund if it never launches. Goal number and window still the founder's to set (example: 5 payers in 60 days). |
| PARK-1 | approved | D12 A: SCARCITY-1 (reopened), MODEL-1 (reopened), SIGNUP-1, MONTHLY-1 parked until the test meets its goal. Their earlier answers stand as history only; the corrected facts (OV #2–#7) must be put to the founder before any build. |
| SCARCITY-1, MODEL-1 | reopened → parked | by D12 |
| SIGNUP-1, MONTHLY-1 | unresolved → parked | by D12 |
| ENTITY-1 | unresolved (blocking verification) | founder; precedes the payment link |
| CHECKOUT-1, MODEL-COST-1, ALLOWANCE-1 | parked with the build | by D12 |
| RACE-1 | approved (corrected) | concurrency test only |
| RETAIN-1 | approved | applies when the build happens; for the test, keep Razorpay's own records |

Approval readiness: PASS — PREMISE-1 (D4), SCARCITY-1 (D6, then reopened and parked by D12), MODEL-1 (D7, reopened, parked D12), RETAIN-1 (D8), RACE-1 (D9, corrected to test-only), FIRST-STEP-1 (D10), TEST-OFFER-1 (D11), PARK-1 (D12). No unapproved remedy is in accepted work.

## Reality rows

REALITY: premise-table pass P1–P7 receipts; unverified=0 (P5–P7 tagged re-measure/estimated) docs/PROJECT-STATE.md:3492
REALITY: already-done pass no commits since 2026-10-08 touch PAID-PLAN.md, credits.ts or 0045 (git log origin/main) docs/PAID-PLAN.md:1
REALITY: surface-check finding review's "no lock" claim was false; corrected supabase/migrations/0045_credits_referrals.sql:68
REALITY: binding-decisions pass never-gate-users-out and webhook-signature invariants honoured CLAUDE.md:62
REALITY: numbers pass break-even re-derived (₹246.3 → 16.1 payers) docs/PAID-PLAN.md:44
REALITY: deferred-asks pass no linked issue docs/ROADMAP.md:934
REALITY: pr-count pass pr_count default 1 (no .gstack/ship-policy.json); first step is zero-code so 0 PRs now docs/gstack-runs/2026-11-29/07-plan-ceo-review-paid-plan.md:1

## NOT in scope
- **Deferred (PARK-1, D12):** free monthly allowance, paid AI account, sign-up checks, monthly-plan design, checkout automation, metering, webhook — until the pre-order test meets its goal.
- **Declined:** institutional pilot first (PREMISE-1 B/C, D4); building before testing (FIRST-STEP-1 B, D10); done-for-you service as the test (TEST-OFFER-1 B, D11).

## What already exists
- Credits ledger, wallet, promo codes, referrals with definer functions and a per-user lock (`0045`, `credits.ts`) — reused when the build happens.
- `'grant'` ledger reason (`0045:32`) — could record founding members, though for a pre-order Razorpay's own payment list is enough.
- Rate limits per action (burst only) — not reusable for monthly metering.

## Dream state delta
The test moves Jobinko from "no one has been asked to pay" to a measured answer within the goal window, at zero code. If it passes, the parked decisions are answered with buyer feedback and the 12-month ideal (a paid tier covering hosting and AI cost) is built on known demand. If it fails, the stop rule sends the founder back to the institutional pilot (PREMISE-1 alternative) with evidence.

## Error & Rescue Registry (for the test; build registry in Section 2 stays parked)

| Capability | Failure | User impact | Safeguard | Owner to verify |
|---|---|---|---|---|
| Payment Link | Razorpay won't onboard an individual | no test possible | ENTITY-1 check first | founder |
| Pre-order promise | plan never launches | refund owed | written refund promise on the link page | founder |
| Hosting | paid offer on Vercel Hobby breaks its terms | account risk | Vercel Pro before sending the link (P5, re-measure) | founder |
| Payer list | buyer not linked to their Jobinko account | founding price lost later | ask for their Jobinko sign-in email on the payment form | founder |

## Failure Modes Registry
```
  CODEPATH            | FAILURE MODE              | RESCUED? | TEST? | USER SEES?            | LOGGED?
  --------------------|---------------------------|----------|-------|-----------------------|--------
  Payment Link        | onboarding refused        | N/A      | N/A   | no link sent          | founder notes
  Pre-order           | never launches            | Y refund | N/A   | refund                | Razorpay
  Founding list       | email mismatch            | Y manual | N/A   | asked to confirm      | founder sheet
  spend_credits lock  | concurrency (exists)      | Y        | N ←   | nothing               | —
```
No CRITICAL GAP (no row is unrescued + untested + silent). The missing concurrency test is a P2 task.

## Diagrams produced
System architecture (S1), data flow + async schedule (S4), error map (S2), deployment sequence (S9), user flow (S11). Stale diagram audit: the S4 race diagram was wrong and is marked corrected.

## Implementation Tasks
Synthesized from this review's findings. Each task derives from a specific finding above. Run with Claude Code or Codex; checkbox as you ship.

- [ ] **T1 (P1, human: ~2h / CC: n/a)** — Founder — Check Razorpay onboarding as an individual and GST with an accountant
  - Surfaced by: Section 3 / OV #9 — ENTITY-1
  - Files: none
  - Verify: Razorpay account approved for Payment Links; accountant's answer recorded in `docs/PAID-PLAN.md` §5 #6
- [ ] **T2 (P1, human: ~30min / CC: n/a)** — Founder — Re-check Vercel's commercial-use terms; move to Pro before sending any paid link
  - Surfaced by: premise P5 [re-measure]
  - Files: none
  - Verify: Vercel dashboard shows Pro
- [ ] **T3 (P1, human: ~2h / CC: ~15min)** — Founder + Claude — Write the founding-member pre-order offer, refund promise, goal and stop rule; create the ₹299 Payment Link collecting the buyer's Jobinko email
  - Surfaced by: D10, D11
  - Files: `docs/PAID-PLAN.md` (new §6: the test), `docs/LAUNCHES.md`
  - Verify: link opens in Razorpay; terms readable; goal and stop date written down
- [ ] **T4 (P1, human: ~1h / CC: ~10min)** — Founder — Send the link to the 5–8 users; log every reply in `docs/LAUNCHES.md`
  - Surfaced by: D10
  - Files: `docs/LAUNCHES.md`
  - Verify: replies logged; payer count against goal at the stop date
- [ ] **T5 (P2, human: ~1h / CC: ~5min)** — credits — Add a concurrent-spend test proving exactly one of two spends on 1 credit succeeds
  - Surfaced by: Section 4 / RACE-1 (corrected)
  - Files: a new integration test beside `src/lib/services/credits.ts` (needs a real Postgres)
  - Verify: test passes against a real database
- [ ] **T6 (P3, human: ~30min / CC: ~5min)** — docs — Refresh `docs/PAID-PLAN.md`: name Jobinko, current role count and DB size, re-check vendor prices
  - Surfaced by: OV #12
  - Files: `docs/PAID-PLAN.md`
  - Verify: every number carries a 2026-11/12 source date

## Completion Summary
```
  +====================================================================+
  |            MEGA PLAN REVIEW — COMPLETION SUMMARY                   |
  +====================================================================+
  | Mode selected        | HOLD SCOPE                                  |
  | System Audit         | 5–8 users; credits built, unpriced; no lock gap (corrected) |
  | Step 0               | HOLD; PREMISE-1 consumers first             |
  | Section 1  (Arch)    | 3 issues found                              |
  | Section 2  (Errors)  | 12 error paths mapped, 7 GAPS (parked)      |
  | Section 3  (Security)| 8 issues found, 2 High severity             |
  | Section 4  (Data/UX) | 6 edge cases mapped, 4 unhandled (parked)   |
  | Section 5  (Quality) | 1 issue found                               |
  | Section 6  (Tests)   | Diagram produced, 1 gap (T5)                |
  | Section 7  (Perf)    | 0 issues found                              |
  | Section 8  (Observ)  | 4 gaps found (parked)                       |
  | Section 9  (Deploy)  | 1 risk flagged                              |
  | Section 10 (Future)  | Reversibility: 3/5, debt items: 2           |
  | Section 11 (Design)  | 3 issues (parked)                           |
  +--------------------------------------------------------------------+
  | NOT in scope         | written (2 groups)                          |
  | What already exists  | written                                     |
  | Dream state delta    | written                                     |
  | Error/rescue registry| 4 rows, 0 CRITICAL GAPS                     |
  | Failure modes        | 4 total, 0 CRITICAL GAPS                    |
  | TODOS.md updates     | 0 items proposed (parked rows in ledger)    |
  | Scope proposals      | 0 proposed, 0 accepted (HOLD)               |
  | CEO plan             | skipped by mode                             |
  | Outside voice        | Codex not installed; Claude subagent completed (native, not outside coverage) |
  | Lake Score           | 3/5 recommendations chose complete option   |
  | Diagrams produced    | 5 (arch, data flow, error, deploy, user flow) |
  | Stale diagrams found | 1 (S4 race diagram, corrected)              |
  | Unresolved decisions | 1 (ENTITY-1 verification) + 4 parked        |
  | Reality rows         | 7/7 rows (PLAN_REALITY pass), 0 unverified  |
  +====================================================================+
```

## Unresolved Decisions
- ENTITY-1: Razorpay and GST without a registered company — founder must verify before the link (T1).
- Parked by D12 until the test passes: SCARCITY-1, MODEL-1, SIGNUP-1, MONTHLY-1.

## GSTACK REVIEW REPORT

| Review | Trigger | Why | Runs | Status | Findings |
|--------|---------|-----|------|--------|----------|
| CEO Review | `/plan-ceo-review` | Scope & strategy | 1 | ISSUES OPEN | mode: HOLD_SCOPE, 0 critical gaps |
| Outside Review | native Claude subagent (Codex not installed) | Independent 2nd opinion | 1 | unavailable (native fallback completed) | 12 findings (native); 12 resolved or dispositioned; 0 unresolved; no completed external review |
| Eng Review | `/plan-eng-review` | Architecture & tests (required) | 0 | — | — |
| Design Review | `/plan-design-review` | UI/UX gaps | 0 | — | — |
| DX Review | `/plan-devex-review` | Developer experience gaps | 0 | — | — |

- **OUTSIDE COVERAGE:** codex, plan-review, unavailable (not installed); native Claude subagent completed with 12 findings — native, not outside coverage.
- **VERDICT:** no review CLEARED; the first step is zero-code, so eng review is required only when the parked build starts — eng review required.

**UNRESOLVED DECISIONS:**
- ENTITY-1: Razorpay onboarding and GST without a registered company (founder verification, blocks the payment link)
- SCARCITY-1, MODEL-1, SIGNUP-1, MONTHLY-1: parked by D12 until the pre-order test meets its goal

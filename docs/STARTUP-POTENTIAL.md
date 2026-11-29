# Jobinko as a startup — potential, funding paths, and the story that can be told today

**Written 2026-10-16 for the founder.** Builds on `docs/FUNDING-READINESS.md` (verdict, scheme terms, dated steps) and does not repeat it. Tags: **MEASURED** = counted in this project · **OBSERVED** = read from a source on 2026-10-16 · **CLAIMED** = secondary source, check before relying · **JUDGEMENT** = my opinion, not a fact · **TBD** = I do not have it.

---

## 1. The answer in five lines

1. **Is there a startup here?** Possibly — but not the one the product looks like today. A free job-matching app for individual candidates is a good product and a weak business; the money in Indian hiring is paid by employers (OBSERVED: Info Edge's Naukri is employer-funded) and the closest funded comparable raised small money (below).
2. **Can you raise equity money now?** No. 3 profiles in the database (MEASURED 2026-10-15), 5–8 real users, ₹0 revenue, no company, no team. A pitch to investors now buys a "come back with numbers" and a first impression you cannot redo.
3. **Can you raise money at all now?** Yes, a little: KSUM's Idea Grant (up to ₹3 lakh) can be applied for before a company exists; money is paid only after incorporation and a KSUM ID (OBSERVED, KSUM portal text via search 2026-10-16).
4. **What makes the story fundable later?** One chosen customer, one number that proves the product works for them (interviews won), and one person who paid. Today you have none of the three.
5. **Biggest single lever:** pick who pays. Everything — the pitch, the grants, the product roadmap — changes with that choice (§4).

## 2. What the comparables say (this is the part to be honest about)

| Company | What it is | Money | Source / confidence |
|---|---|---|---|
| **Jobright** (your closest comparable; the product you mirror) | AI job-matching copilot, US-focused | **$3.2M round, June 2025**, led by Translink Capital with Indeed's venture arm. Revenue estimates range $1M–$7M and the sources disagree | Round: OBSERVED (The Register). Revenue: CLAIMED, unreliable |
| **Final Round AI** | Interview copilot for candidates | **$6.9M seed, Jan 2025** (Uncork Capital) | OBSERVED |
| **Global Work AI** | AI job search + autofill | **$2.4M, Nov 2025** | OBSERVED (one source) |
| **Apna** (India) | Job platform, mass and blue-collar | **>$190M raised, unicorn 2021, no new round since; FY25 loss ₹50 crore, revenue dipped** | CLAIMED (Inc42 headline) |
| **Info Edge / Naukri** (India) | The incumbent; employers pay | Recruitment revenue growing ~13–15% a year | OBSERVED (staffingindustry.com, Q2 FY26) |

**What this means (JUDGEMENT):**
- Candidate-side AI tools raise **single-digit millions**, and the leader in your exact category needed years and a strategic investor to get $3.2M. That is a lifestyle-to-small-venture outcome unless the model changes.
- The one Indian company that scaled the candidate side (Apna) is now shrinking its revenue and has not raised in five years. The market is real; the candidate-pays model is not the way it was monetised.
- The only profitable giant is employer-funded. So a venture story needs an employer or institution on the paying side.

## 3. What you actually own (the asset list an investor would price)

| Asset | Fact | Defensible? |
|---|---|---|
| Job index | ~32,100 open jobs after the first weekly clean-up (MEASURED 2026-10-16); ~2,000 company career sites in the registry | Weak alone — public data, copyable in weeks by a funded team |
| Explained score | Rule-based, shows the posting line behind each number; two benchmarks gate changes | Medium — a real trust feature, but **unproven** until outcome data exists |
| Résumé / ATS tooling, extension, tailoring | Built and deployed | Weak — features, not moats |
| Outcome data (did high scorers get interviews?) | **Does not exist yet** | **This is the only moat worth building** — and nobody can copy data you have not collected |
| Distribution | None | Gap |
| Team | One non-technical founder | Gap |

The honest read: you have **built the product part of a startup and none of the evidence part**. Money follows evidence.

## 4. The four business models — which one makes a fundable startup

| Model | Who pays | Fits today? | Venture-scale? | What you would need |
|---|---|---|---|---|
| **A. Candidate subscription** | Job seeker, ~₹199–499/month | Machinery exists (credits ledger, `docs/PAID-PLAN.md`) | **No** (JUDGEMENT): India job seekers rarely pay; Apna's trend is the warning | Hosting upgrade (~$45/month), Razorpay, a price |
| **B. Colleges / placement cells** | Institution pays a licence for its batch | Fits your Kerala location and the MBA/early-career wedge | **Small–medium**: many colleges, small cheques, slow sales | A pilot with one placement cell; a batch dashboard (not built) |
| **C. Employers** | Employer pays for vetted, consented candidates | Allowed since 2026-10-07 (Stage AK) but **nothing is built**; consent model drafted in `docs/EMPLOYER-CONSENT.md` | **Yes** — this is where Naukri's money is | Employer side, second set of access rules, consent — a long build, and it needs candidates first |
| **D. B2B2C: colleges are the channel, employers are the payer** | Employers (for access to a campus batch), colleges (free) | Matches Indian hiring reality: campus hiring is how freshers get jobs | **Yes, if you win campuses** | Campuses first (C needs them anyway), then employers |

**My recommendation (JUDGEMENT): D, started as B.** Give colleges the product free (it costs ~₹0 per student), collect the outcome data (interviews and offers), and sell employers access to *consenting* candidates only after you have a few hundred per campus. It matches Kerala (many colleges, KSUM's student programmes route through college innovation centres) and it turns your weakest column — distribution — into the thing you are building. It is also the answer to "why won't Naukri copy this": Naukri sells to employers through a database of 118 million résumés (CLAIMED); you would sell a smaller, *consented, outcome-verified* pool. Say this as a hypothesis in any pitch, never as a fact.

## 5. The funding map — every door, ranked by whether you can walk through it now

| # | Door | Size | Can you apply now? | Blocker | Confidence |
|---|---|---|---|---|---|
| 1 | **KSUM Idea Grant** | up to ₹3 lakh | **Yes** — no company or KSUM ID needed to apply; both needed before payment | The grant is for "idea / proof of concept"; Jobinko is further along. Frame it as *validating with real users* | OBSERVED (portal text) |
| 2 | **KSUM Productisation Grant** | up to ₹7 lakh (about ₹4 lakh balance if you already took the Idea Grant) | After incorporation + KSUM ID | Company; you put in 20% margin money (₹1.4 lakh at the full amount); no founder salary or rent paid from it | OBSERVED / CLAIMED on the "balance" rule |
| 3 | **Startup India Seed Fund** (via an incubator) | up to ₹20 lakh grant + ₹50 lakh debt | After DPIIT recognition; company under 2 years old | Company; an incubator must accept you; individuals cannot apply | OBSERVED (`FUNDING-READINESS.md`) |
| 4 | **Accelerator / pre-seed programmes** | varies | Check each | Several want a team; **solo-founder eligibility is unconfirmed for all** | See below |
| 5 | **Angels** | ₹10–50 lakh typical (JUDGEMENT) | **No** | Need users, retention and a first payer; plus a company | — |
| 6 | **Seed VC** | ₹1–5 crore+ | **No** | Needs a team, traction and a venture-scale model (§4 C/D) | — |

**Programmes named in my search (all unverified for you):**
- **Google × Accel "Atoms AI Cohort"** — pre-seed, up to $2M plus Google cloud credits, 3 months; **the 2026 application deadline (26 Jan 2026) has passed** (OBSERVED, Inc42). Watch for a 2027 cohort; solo-founder eligibility is not stated.
- **Antler India** — pre-seed investor; the 2021 figure of $150–200k per team is stale (CLAIMED), and its Residency is built around forming teams, which may actually *help* a solo founder find a co-founder. Unconfirmed.
- I found **no confirmed current information** on 100x.vc, Kerala angel networks, KSIDC, NIDHI-PRAYAS or TIDE 2.0 — so I will not put numbers on them. A call each is the next step.

**Not done by me (and cannot be):** the KSUM portal (`grants.startupmission.in`) shows only a login box to an anonymous visitor, so I could not read the **current** call window, form or deadlines. Aggregator sites say Idea and Productisation grants are rolling (CLAIMED). **You must log in and read the live page before planning dates.**

## 6. What a fundable story looks like, stage by stage

Thresholds below are **my judgement**, not rules from any funder — use them as targets, then test them in conversations with the people who would write the cheque.

| Door | What you should be able to say | Numbers I would want before I walked in |
|---|---|---|
| Idea Grant | "A working product, 5–8 users who say X, now validating with one campus" | The user stories written down; one campus contact |
| Productisation | "100 real users in one college; here is what changed" | Company registered; ~100 users with a saved résumé; a written plan for the margin money |
| Seed Fund (incubator) | "One campus fully onboarded, a first paying pilot, outcome tracking running" | ~500 users, one paid pilot (even ₹5,000), weekly retention measured |
| Angel | "X% of high-scoring users got interviews vs Y% of the rest, in one college" | ~1,000 users, one outcome statistic with a method you can defend, 2–3 paying institutions |

The **outcome statistic** is the only number that makes Jobinko a different company from every other job tool. It needs: users who tell you which jobs they applied to (the tracker and extension already capture this) and which led to interviews. Start recording it now even at 8 users — a method on 8 users is still a method.

## 7. Where I disagree with the current plan, or want a decision

1. **"Free" vs "fundable".** The product's identity is free for candidates. Funders accept that if the story names who pays *later* (§4). Without that sentence, "free" reads as "no business".
2. **Wedge not chosen.** `FUNDING-READINESS.md` suggests MBA / early-career. I agree, and Kerala colleges make it the practical choice. Still your decision, and it should be one college, not "MBA candidates".
3. **Auto-apply is a diligence liability.** It submits applications on candidates' behalf; employers' terms are unread (Amazon, Oracle-hosted). Keep it off by default (it is) and do not feature it in a grant pitch. Get the lawyer's one-page note first.
4. **The product is not the bottleneck.** More features do not move any funding number. The next four weeks are paperwork and people, not code.
5. **Team.** Grants score team first. A technical advisor who can answer "could this run for a month without you and your AI assistant?" is worth more to a KSUM panel than another feature.

## 8. The next 14 days (two lists, kept apart on purpose)

**Only you can do:**
1. Log into `grants.startupmission.in` and read the current Idea Grant form and deadline. Tell me what fields it asks for.
2. Meet the CA (company form: OPC vs Private Limited vs LLP; DPIIT eligibility for an OPC; timeline; fee).
3. Choose one Kerala college or community and send one message to a person there.
4. Write down the 5–8 real users: name or initials, what they did, whether they came back, one sentence in their words.
5. Decide the payer hypothesis (§4): A, B, C or D. My recommendation: D, started as B.

**Claude can do (say which first):**
- Draft the questions for the CA.
- Draft the KSUM Idea Grant application text and a one-page deck from `docs/PRODUCT.md`.
- Write the campus pilot pitch (one page: what the placement cell gets, what you ask).
- Build a user-interview sheet and a weekly "three numbers" sheet (activation, week-4 return, interview outcome). A one-time database count of real users is also possible — it needs your go-ahead because it reads the production database.

## 8b. What the Seed Fund committee actually scores (primary source) and where Jobinko stands

**Source: the scheme's own guidelines PDF, read in full on 2026-10-16** (startupindia.gov.in, "Guidelines for Startup India Seed Fund Scheme", Jan 2021; check for amendments). **OBSERVED.**

**Automatic gates (fail one and the application is not scored):**

| Gate (para 3.1) | Jobinko | Action |
|---|---|---|
| DPIIT-recognised, incorporated ≤ 2 years ago | No company | Incorporate, then DPIIT; the clock starts at incorporation |
| Technology in the core product or distribution | Yes | — |
| Business idea with market fit, viable commercialisation, scope to scale | Argued in §4 | Name the payer (§4 D) in writing |
| **Not more than ₹10 lakh from other Central/State schemes** (prize money, subsidised space and founder allowance are excluded from the count) | None taken | **Trap:** KSUM Idea ₹3L + Productisation ₹7L = exactly ₹10L; Market Acceleration on top would exceed it. Decide the order *before* applying to either — ask the incubator and a CA |
| Indian promoters hold ≥ 51% at application | Sole founder | Keep any advisor/investor shares small and Indian until after the grant |
| Seed support once only per category | — | — |

**Preference sectors** include *education* and *social impact*. Job search is not listed; "etc." leaves room. The honest framing to test (not assume): first-job access for graduates outside the elite campuses. Use it only if your interviews support it.

**Eight scoring criteria (para 7; each incubator sets its own weights):**

| # | Criterion | Committee reads for | Jobinko today | What raises the score |
|---|---|---|---|---|
| 1 | Need | Market size, gap, real problem | Strong persona write-up in `PRODUCT.md`; no interviews on record | 20–30 short structured interviews with students/freshers; a bottom-up market number (TBD, needs a source) |
| 2 | Feasibility | Technical claims, validation method, product roadmap | **Strongest** — deployed, benchmarked, 32,133 open jobs | A milestone roadmap tied to grant tranches |
| 3 | Potential impact | Who benefits, national importance | Unmeasured | Outcome statistic (interviews by score band) from one campus |
| 4 | Novelty / IP | USP of the technology, associated IP | Rule-based explained scoring; no registered IP | State the USP plainly; ask a lawyer about trademark for "Jobinko" (cost TBD); do not claim a patent |
| 5 | Team | Technical and business expertise | **Weakest** — solo, non-technical | A second director with campus/sales strength; a named technical advisor; a KSUM mentor |
| 6 | Fund-utilisation plan | A roadmap of how money is spent | None written | Budget by milestone (below) |
| 7 | Additional | Incubator's own | Unknown | Ask each incubator what they add |
| 8 | Presentation | Overall | Not rehearsed | 10-minute pitch with a live demo of one scored job |

**Structure to know:** an incubator may pass on only 20% of its pool as *grants*; the rest goes out as convertible debentures or debt at no more than the repo rate, up to 5 years, unsecured (paras 8.2–8.3). So the ₹20 lakh grant is the scarce part and the ₹50 lakh is loan-like. Seed money may not create facilities (8.1.3).

**Draft fund-use skeleton (amounts are placeholders to be quoted, except where sourced):**

| Milestone | Spend | Amount |
|---|---|---|
| Legal and data-source opinion | One-page lawyer note | ₹10–25k (`FUNDING-READINESS.md`) |
| Production hosting and database | Vercel Pro + Supabase Pro | ≈ ₹4,000/month (`PAID-PLAN.md`, INFERRED) |
| Campus pilot | Travel, printed material, a student ambassador stipend | TBD |
| Paid model key, email, security review | Per-user budget | TBD (measure first) |
| Part-time technical help | The bus-factor fix | TBD (KSUM Productisation excludes founder pay and rent) |

## 8c. The team (2026-10-18): a builder-strategist and a GTM / sales / networking specialist

**Why this pairing helps (JUDGEMENT):** the Seed Fund scores team on "technical and business expertise"; this covers both, and it puts the person who sells next to the person who builds — the missing half of §3.

**Draft team paragraph (brackets are facts she or you must supply — nothing here is invented):**

> Jobinko is run by two founders. **[Founder 1]** designed and built the product — a daily job shortlist for Indian candidates that shows the line in each posting behind every score — using AI-assisted development, backed by automated checks (type-checks, lint and a 2,000+ test suite; counts re-measure before each use) and two scoring benchmarks that must pass before any change ships. **[Founder 2]** leads go-to-market and partnerships; [her specific record: roles, years, deals closed, campuses or companies she has worked with — to be supplied]. Our technical advisor, **[name — to be found]**, reviews the system and can keep it running independently of the founders' tools.

**Honest gaps a committee will probe:**
1. "Vibe coding": say plainly that the product was built with AI tools and show the tests as evidence of discipline; do not hide it, and do not oversell it.
2. Bus factor: a named technical advisor is worth more than any claim of capability.
3. Her record must be concrete (numbers, names, results). "Sales strategist" without a result reads as a label.

## 9. Sources

- The Register on Jobright's round: https://www.theregister.com/2025/06/24/ai_may_take_jobs_but/
- Final Round AI seed: https://seedtable.com/companies/final-round-ai/funding-rounds/seed-2025-01
- Global Work AI: https://pulse2.com/global-work-ai-2-4-million-funding/
- Apna FY25: https://inc42.com/?p=535991
- Info Edge recruitment growth: https://www.staffingindustry.com/news/global-daily-news/info-edge-q2-revenue-rises-strongly-with-recruitment-solutions-up
- Atoms AI Cohort (Google × Accel): https://inc42.com/?p=539654
- KSUM Idea / Productisation terms (aggregator summaries, check the portal): https://startupflora.com/blog/ksum-idea-grant-2026-amount-eligibility-and-how-to-apply-online · https://www.incorpx.io/grants/productisation-grant · https://grants.startupmission.in

# Prompt 023 — 8. /FINTECH/INSURANCE — INSURANCE COMPARISON

> Source prompt number: 21. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of FinTech and Financial Services from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 41–43.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
8. /fintech/insurance — Insurance comparison
- Aggregation of all insurers
- Filters: category (health/life/auto/home/crop/...), coverage, premium
- Comparison table
- Get quotes from multiple insurers at once (handoff)
9. /fintech/insurance/[id] — Insurance product detail
- Coverage, premium, exclusions
- How claims work
- Reviews
- Handoff: Get a Quote, Buy Policy, File a Claim
10. /fintech/investments — Investment comparison
- Aggregation of all investment products
- Filters: type (MMF/unit-trust/bond/etc), return rate, minimum, risk
- Comparison of returns
- Save to Favourites
11. /fintech/investments/[id] — Investment product detail

12. /fintech/remittance — Remittance comparison
- "Send KES 50,000 to Uganda"
- Compare rates across Western Union, MoneyGram, Wave, etc.
- Show fee + FX rate + total cost + delivery time
- Best option highlighted
13. /fintech/forex — Forex and currency rates
- Live rates
- Currency converter
- Best rates per currency
- Handoffs to exchanges
14. /fintech/stocks — Stock market
- NSE stocks list with prices
- Top gainers / losers
- Ziidi integration
- Handoff: Trade
- Save to watchlist
15. /fintech/betting — Betting sites
- Aggregation of all licensed betting sites
- Odds comparison (for popular matches)
- **Responsible gambling tools prominent**
- Spending limits setup
- Self-exclusion
- Helplines
- Age verification
- Handoffs: Bet, Login
16. /fintech/bills — Pay bills
- Common billers: KPLC, Water, DSTV, Rent, School Fees, Insurance
- Enter account number → amount → pay (via Wallet)
- Bill reminders
- Bill history
17. /fintech/digital-wallets — Digital wallets
- M-Pesa, Airtel Money, T-Kash profiles
- Features comparison
- Save to Favourites
- Handoffs: Login
18. /fintech/payment-gateways — Payment gateways (for merchants)
IMPLEMENTATION STEPS: 1. Identify the feature’s owner (domain vs Shared Kernel), exact users, permissions and
acceptance flow. 2. Create required typed interfaces, database models, migrations and input schemas for every relevant
field/status in the source extract. 3. Create secure server-side APIs/services, role and ownership checks, error handling,
and auditable events. 4. Create the smallest complete accessible responsive frontend journey for this feature, including
loading, empty, validation, success and failure states. 5. Connect relevant Kernel components using real contracts; use
provider adapters for unconfigured external services and do not simulate production success. 6. Document configuration,
dependencies and any source ambiguity. Implement only this prompt’s bounded feature, leaving other features for later
prompts.
SUCCESS CRITERIA / TEST GATE: All specified data fields, user actions, roles, workflows and relevant integrations in this
source extract are traceable to working code or an explicitly blocked regulated/external dependency. Test a normal
authorized journey, invalid input, unauthorized role, missing/expired data, and relevant error/retry paths. Test data isolation
and responsive/keyboard accessibility when UI is created. Run and report actual lint, typecheck, unit/integration tests,
migration checks and production build. Fix all failures before declaring PASS. Report new files, endpoints, test
names/results, unresolved dependencies and the next prompt number. STOP; never advance automatically.


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

# Prompt 022 — - QUICK CHIPS: BANKS | LOANS | INSURANCE | INVESTMENTS | SEND MONEY

> Source prompt number: 20. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

| PAY BILLS | BETTING
OBJECTIVE: Build the following bounded part of FinTech and Financial Services from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 39–41.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Quick chips: Banks | Loans | Insurance | Investments | Send Money | Pay Bills | Betting
- Financial Dashboard (if user is logged in) at top
- Featured institutions rail
- Best rates today
- Featured products rail
- Articles grid
- Recommended for you
2. /fintech/dashboard — Financial Dashboard (killer feature)
- User's saved institutions
- Upcoming bills (with due dates)
- Loan due dates
- Insurance renewals
- Investment snapshots (handoffs to see details)
- Betting balances (optional)
- Currency rates
- Stock prices (NSE)
- Quick actions: Pay Bill, Send Money, Check Rates, Compare
3. /fintech/search — Search
- Filters: type, rate, fees, requirements, region, license status
- Natural language: "cheapest auto insurance"
- Sort by: rate, fees, rating
4. /fintech/banks — All banks in Kenya
- Aggregation view: every licensed bank
- Filters: type (traditional/digital/neobank), services
- Compare view
- Save to Favourites
5. /fintech/banks/[id] — Bank profile
- About, license number, regulator
- Account types (current, savings, fixed, etc.)
- Loan products
- Credit cards
- Interest rates
- Branch locator (map)
- ATM locator (map)
- Reviews

- Handoffs: Online Banking, Mobile Banking, Register, Loan Application, Card Application,
Report Lost Card, Branch Locator, ATM Locator
- Save to Favourites
6. /fintech/loans — Loan comparison
- Aggregation of all lenders
- Filters: amount, term, purpose, employment type
- Comparison table
- **Total Cost of Credit** prominently shown
- Responsible lending warnings
- Save to Favourites
7. /fintech/loans/[id] — Loan product detail
- Amount range, interest rate, term, fees
- **Total Cost of Credit**
- Example: KES 10,000 for 30 days → KES 11,500 (15% total cost)
- Requirements
- Reviews
- Handoff: Apply
- Responsible lending check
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

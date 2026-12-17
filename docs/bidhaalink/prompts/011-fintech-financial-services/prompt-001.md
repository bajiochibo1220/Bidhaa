# Prompt 001 — FINTECH & FINANCIAL SERVICES — DEEP ANALYSIS

> Source prompt number: 1. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of FinTech and Financial Services from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 1–2.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
FINTECH & FINANCIAL SERVICES — DEEP ANALYSIS
PART 1 — WHAT FINTECH IS ON THIS PLATFORM
The One Truth
FinTech on this platform is the aggregation, visibility, and accessibility layer for every
financial service a person touches — from sending money to a friend, to saving for a
child's education, to borrowing for a business, to insuring a car, to investing in stocks, to
paying bills, to exchanging currency, to (optionally) placing a bet.
It is not a bank. It is not a payment processor. It is not a lender. It is not an insurer. It is not
a broker. It is not a PSP (Payment Service Provider). It is not a betting operator.
It is the front door to every financial service — the layer where users discover, compare,
and reach the services they need, while the actual regulated financial activity happens
inside the licensed institution's own system via handoffs.
What FinTech Must Achieve
For Users (everyday financial life):
•

See all banks in one place ("all banks in Kenya" in one search)
•
Compare bank accounts, loan offers, insurance quotes, investment returns,
remittance rates, currency exchange rates, betting odds
•
Save favourites (their bank, their insurer, their loan app, their savings group)
•
Hand off to any institution's own system (banking app, insurance portal, loan app,
M-Pesa)
•
Track their financial life in one dashboard
•
Never miss a bill
•
Never overpay for a loan
•
Never miss an insurance renewal
•
Find the best remittance rate
•
Discover investment opportunities
•
Learn about financial products in plain language
For Institutions:
•
Rich public profile (products, rates, reviews, license)
•
Reach millions of users directly
•
Get discovered for the products they offer
•
Bridge to their own systems via handoffs
•
No system migration
For Society:
•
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

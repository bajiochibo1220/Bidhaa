# Prompt 031 — - INTEGRATION-OPTIONS

> Source prompt number: 28. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of FinTech and Financial Services from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 59–63.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- integration-options
- documentation — links
- merchant-onboarding-info (public)
**Money Transfer:**
- corridors — from/to countries
- rates — fees, FX
- transfer-times
- delivery-methods
**SACCO:**
- membership-requirements
- savings-products
- loan-products
- share-value
- dividend-history
- welfare-fund
**Chama:**
- group-profile
- membership
- contribution-schedule
- payout-schedule (merry-go-round)
**Pension:**
- plan-types
- returns
- fees
- eligibility
**Stock Broker:**
- stocks — available
- bonds — available
- trading-fees
- account-types
- research

**Forex:**
- instruments — currency pairs, crypto
- spreads
- leverage
- risk-warnings
**Microfinance:**
- group-loans
- individual-loans
- savings-products
- training-programs
**Digital Wallet:**
- features — send, receive, pay, save, borrow
- fees
- limits
- partner-services (insurance, investment)
**Bill Payment:**
- billers — KPLC, water, etc.
- fees
- payment-methods
5. CASCADING ADMIN
- Super Admin creates top-level admins per sub-type
- Each creates their own sub-admins
- Every role type has replicated layout
- No sideways visibility
6. FINANCE PRIVACY (institution-level)
- Finance visible only to Super Admin
- No Finance Admin role
7. COMPLIANCE MODULE (mandatory for all sub-types)
- License number
- Regulator (with link)
- License valid until
- Regulatory reporting (public-facing summaries)
- AML/KYC compliance (for licensed institutions)
- Data protection compliance
- Consumer protection compliance
8. RESPONSIBLE TOOLS (for lending + betting)
- Lending: enforce total cost of credit display, prevent predatory terms
- Betting: enforce responsible gambling tools, age verification, spending limits
9. CONTENT COMPOSER
- Product announcements
- Financial tips
- Market updates
- Rate updates
- Regulatory notices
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

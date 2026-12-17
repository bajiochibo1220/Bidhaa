# Prompt 064 — - QUOTE: ID, USERID, SOURCETYPE, SOURCEID, ITEMS (JSON: ARRAY OF

> Source prompt number: 49. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

{TYPE, NAME, BUSINESSID,
OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 102–104.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Quote: id, userId, sourceType, sourceId, items (JSON: array of {type, name, businessId,
businessName, location, price, quantity, subtotal, category}), subtotals (JSON:
by_category, by_requirement), serviceFee, transportEstimate, insuranceCoverage, tax,
total, currency, paymentOptions[], validUntil, status
(draft/finalized/paid/expired/cancelled), createdAt, updatedAt
- QuoteShare: id, quoteId, sharedWith, accessToken, expiresAt
2. Quote builder:
- Reads anchor context
- For each requirement, finds best-priced or best-rated businesses via Matching Engine
- Calculates subtotals
- Adds service fee
- Adds transport estimate
- Adds insurance coverage
- Produces final quote
3. Quote actions:
- Adjust quantities
- Swap businesses
- Remove items
- Add items
- Save
- Share
- Export PDF
- Book everything (one checkout)
- Partial checkout
4. Checkout:
- One payment for everything
- Wallet, insurance, financing
- Split payment
- Confirmation
- Auto-create orders per item

- Auto-schedule deliveries
- Auto-book appointments
5. API:
- POST /api/quote/build
- GET /api/quote/:id
- PATCH /api/quote/:id
- POST /api/quote/:id/checkout
- POST /api/quote/:id/share
- GET /api/quote/:id/pdf
6. Hooks:
- useQuote(id)
- useBuildQuote()
- useCheckoutQuote()
7. Events:
- quote.built
- quote.finalized
- quote.paid
- quote.shared
- quote.expired
8. Tests:
- Integration: build quote from anchor
- E2E: BSc CS quote → 285k total → checkout
Build with tests. Confirm with demo:
- BSc CS: laptop + flash drive + calculator + lab coat + textbook + tuition
- Build quote → KES 285,000
- Adjust → apply scholarship → pay → confirmations per item
Report files, API, hooks, tests, KPIs.
EXPECTED LAYOUT
Phone — Quote:
text
← Quote
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
BSc Computer Science
University of Nairobi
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

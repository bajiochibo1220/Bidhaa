# Prompt 021 — - TRACTORS, HARVESTERS, IRRIGATION, SPRAYERS

> Source prompt number: 19. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Agriculture and Farming from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 36–39.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Tractors, harvesters, irrigation, sprayers
- Filters: type, brand, availability, price, location
- Active/Booked status
- Book for date range
- Let's Talk
8. /agriculture/inputs — Input Marketplace
- Seeds, fertilizer, pesticides, herbicides
- Filters: type, brand, price, location, certification
- Verified suppliers only
- Add to cart
- Let's Talk
9. /agriculture/buyers — Buyer Directory
- Buyers looking for produce
- Filters: crop interest, quantity, location, type
- Contact buyer
10. /agriculture/farm/[id] — Farm Profile
- About, crops, livestock, certifications
- Produce for sale (Active/Taken)
- Equipment for rent
- Reviews
- Contact
11. /agriculture/cooperative/[id] — Cooperative Profile
- About, members count, certifications
- Shared equipment
- Bulk produce available
- Meetings (public ones)
- Reviews
- Join cooperative (request)
12. /agriculture/supplier/[id] — Input Supplier Profile
- Products, prices, verification badge
- Reviews
- Delivery areas
- Contact
13. /agriculture/equipment-dealer/[id] — Equipment Dealer Profile
- Equipment list, rates
- Availability calendar
- Operators
- Reviews
- Book
14. /agriculture/buyer/[id] — Buyer Profile
- About, crops interested
- Quantity, quality requirements
- Location, capacity
- Contact
15. /agriculture/extension/[id] — Extension Officer Profile
- Bio, region, specialty
- Advisories
- Training events
- Contact
16. /agriculture/external-system/[id] — External System Profile

- Name, description, coverage
- Verification badge
- Rating, reviews
- Users count
- Register (redirects to external)
- Save to Favourites
17. /agriculture/ai-agronomist — AI Agronomist Chat
- Symptom reporting
- Photo upload
- Diagnosis
- Recommendations
- Links to: disease systems, input suppliers, agronomists, market prices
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

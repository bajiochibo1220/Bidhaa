# Prompt 018 — CATEGORY-SPECIFIC RETURNS:

> Source prompt number: 16. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Retail Admin - Shared Across Eight Categories from scratch, in the new
BidhaaLink monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 33–36.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Oversized item handling

- Team order coordination
CATEGORY-SPECIFIC RETURNS:
Beauty:
- Unopened only
- Hygiene reasons
- 7-day window
Clothing:
- Unworn, tags attached
- 14-day window
- Free returns
Food:
- Non-perishable only
- Sealed
- 3-day window
Furniture:
- Assembly not damaged
- 7-day window
- Return shipping paid by customer
Appliances:
- Manufacturer warranty
- 14-day window
Hardware:
- Unused, original packaging
- 14-day window
Technology:
- Factory sealed
- 7-day window
- Restocking fee if opened
Sports:
- Unused, tags attached
- 14-day window
REQUIREMENTS SECTION (with inline links):
- Delivery → [Automotive (if external) (34)] →
- Installation → [Home Improvement (56)] →
- Assembly → [Home Improvement (12)] →
- Extended warranty → [FinTech insurance (24)] →
- Financing → [FinTech BNPL (18)] →
- Insurance → [FinTech (34)] →
- Gift wrapping → [Retail (self)] →
- Personalization → [Media (12)] →
- Recycling → [Home Improvement (18)] →
TESTS:
- Integration: each page loads for each of 8 categories
- Integration: category-specific fields display correctly
- Integration: category-specific filters work
- Integration: category-specific order flow works
- E2E: browse → product → add to cart → checkout → order
- E2E: category-specific flow for each of 8 categories
CONFIRMATION:
Report files, pages, tests, KPIs, screenshots for all 8 categories.
EXPECTED LAYOUT
Phone — Clothing Product Detail:
text
← Red Summer Dress
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Image carousel]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Red Summer Dress

KES 2,500 (was 3,500) · SALE
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Brand: Zara
Size: [S] [M] [L] [XL]
Color: [Red] [Blue] [Black]
Fabric: Cotton
Fit: Regular
Gender: Women
Season: Summer
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
l In Stock (M, L)
Low Stock (S)
7 Out of Stock (XL)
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

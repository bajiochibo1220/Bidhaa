# Prompt 030 — CONFIRMATION:

> Source prompt number: 26. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Retail Admin - Shared Across Eight Categories from scratch, in the new
BidhaaLink monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 59–62.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Integration: price drop → interested users notified
- Integration: requirement → businesses
- Integration: cross-category (course requirement → products)
- E2E: full flow for each of 8 categories
- E2E: AI search across categories
CONFIRMATION:
Report files, content types, tests, KPIs, screenshots for all 8 categories.
EXPECTED LAYOUT
Phone — Clothing Product in Feed:
text
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Fashion House 3 · 2h n
n PRODUCT n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n [Product image] n
n n
n Red Summer Dress n
n KES 2,500 (was 3,500) · SALEn
n Sizes: S M L XL n
n Cruelty-Free 3 n
n n

n [ Cart] [ Talk] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n 234 18 89 n 45n
n Save to Favourites n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Phone — Technology Product in Feed:
text
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n TechHub Kenya 3 · 3h n
n PRODUCT n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n [Product image] n
n n
n iPhone 15 Pro Max n
n KES 189,000 n
n 256GB · Blue · New n
n 3 Original · 3 Warranty n
n 3 Trade-In Available n
n n
n [ Cart] [ Talk] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n 456 34 89 n 45n
n Save to Favourites n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Phone — AI Shopping Assistant:
text
← AI Shopping Assistant
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
You: Find a laptop for video
editing under 100k
AI: Here are matching laptops:
1. MacBook Air M3
KES 95,000 · 8GB RAM · 256GB
Apple M3 chip · Excellent for editing
[View] [Add to Cart]
2. Dell XPS 13
KES 89,000 · 16GB RAM · 512GB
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

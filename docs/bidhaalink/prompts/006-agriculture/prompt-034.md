# Prompt 034 — 5. CROP RECOMMENDATION

> Source prompt number: 29. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Agriculture and Farming from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 61–63.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- "What's the price of maize today?"
- AI checks verified market price systems
- AI returns price + trend
- AI advises on best market
5. CROP RECOMMENDATION
- Farmer enters region, soil, season
- AI recommends crops that will grow well
- AI returns expected yield, price, profit
- AI links to seed suppliers
6. INPUT RECOMMENDATION

- AI knows the crop, plot, history
- AI recommends seeds, fertilizer, pesticides
- AI links to verified suppliers
7. BUYER MATCHING
- AI matches farmer's produce to buyers
- AI filters by location, quantity, quality, price
8. MATCHING IN AGRICULTURE
- Produce → Buyer (farmer lists → buyers notified)
- Buyer → Produce (buyer posts requirement → farmers notified)
- Farmer → Equipment
- Equipment → Farmer
- Farmer → Input
- Farmer → Loans
- Farmer → Insurance
- Farmer → Certification
- Farmer → Training
- Cooperative → Members
- Requirement → Business
9. AGRICULTURE REQUIREMENT TEMPLATES (100+)
- Seeds (per crop)
- Fertilizer (NPK, DAP, CAN, organic)
- Pesticides, herbicides
- Irrigation (drip, sprinkler, pivot)
- Tractors, harvesters
- Storage
- Transport
- Packaging
- Loans
- Crop insurance
- Livestock insurance
- Veterinary services
- Certifications
10. REQUIREMENT-TO-CATEGORY LINKS
- Seeds → Agriculture input suppliers + Retail
- Fertilizer → Agriculture input suppliers
- Irrigation → Agriculture equipment + Hardware
- Tractor → Agriculture equipment rental
- Storage → Agriculture storage + Real Estate
- Transport → Automotive + Agriculture transport
- Packaging → Retail + Hardware
- Loans → FinTech
- Insurance → FinTech
11. QUOTE INTEGRATION
- Season plan → quote (seeds + fertilizer + herbicide + equipment)
- Harvest + sale → cash flow projection
12. EXTERNAL SYSTEM LINK MATCHING
- Farmer searches "weather" → verified weather systems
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

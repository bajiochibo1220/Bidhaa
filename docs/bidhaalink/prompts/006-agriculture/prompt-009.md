# Prompt 009 — AGRICULTURE → HEALTH (VETERINARY, FARMER HEALTH)

> Source prompt number: 9. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Agriculture and Farming from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 17–19.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Agriculture → Health (veterinary, farmer health)
•
Agriculture → Events (agricultural shows, farmers markets)
•
Agriculture → Media (farm content, documentaries)
•
Agriculture → Real Estate (farm land, storage facilities)
PART 7 — THE AI IN AGRICULTURE
AI Agronomist (Flagship)
•
Symptom → diagnosis → treatment → suppliers
•
Uses computer vision + knowledge base
•
Cites sources
•
Guardrail: always recommends consulting a local agronomist for severe cases
Weather AI
•
"Will it rain next week in Kisumu?"
•
Checks verified weather systems
•
Returns forecast summary
•
Advises on planting timing
Market AI
•
"What's the price of maize today?"
•
Checks verified market systems
•
Returns price + trend
•
Advises on best market
Crop Recommendation AI
•
Farmer enters region, soil, season
•
AI recommends crops that will grow well
•
Returns expected yield, price, profit
•
Links to seed suppliers
Input Recommendation AI
•
AI knows the crop, plot, history
•

Recommends seeds, fertilizer, pesticides
•
Links to verified suppliers
Buyer Matching AI
•
AI matches farmer's produce to buyers
•
Filters by location, quantity, quality, price
PART 8 — THE MATCHING ENGINE IN AGRICULTURE
Bidirectional Matches
•
Produce → Buyer (farmer lists → buyers notified)
•
Buyer → Produce (buyer posts requirement → farmers notified)
•
Farmer → Equipment (farmer needs → equipment dealers notified)
•
Equipment → Farmer (equipment available → farmers nearby notified)
•
Farmer → Input (input need → suppliers notified)
•
Farmer → Loans (loan need → lenders)
•
Farmer → Insurance
•
Farmer → Certification
•
Farmer → Training
•
Cooperative → Members
•
Requirement → Business (each requirement links to businesses)
The "300 Jobs" Pattern Extended
•
Farmer lists profile with crops they grow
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

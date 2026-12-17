# Prompt 002 — WEATHER PREDICTION SYSTEMS, DISEASE DETECTION, MARKET PRICE

> Source prompt number: 2. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

SYSTEMS
OBJECTIVE: Build the following bounded part of Agriculture and Farming from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 2–4.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Weather prediction systems, disease detection, market price systems
•
Reach farmers through the platform (curated + verified)
For Financial Institutions:
•
Reach farmers with loans and insurance
•
Score credit based on farm data
What Makes Agriculture Unique
1. Seasonal and time-bound.
Everything revolves around planting, growing, and harvesting cycles. Timing is critical. A
farmer needs inputs at the exact right moment.
2. Land-based and location-dependent.
Soil, weather, and micro-climate matter. What works in Kisumu may fail in Mombasa.
3. Weather-dependent.
Weather drives every decision — when to plant, when to spray, when to harvest.
4. Disease and pest vulnerability.
A single disease can wipe out an entire crop. Early detection saves harvests.
5. Market volatility.
Prices fluctuate based on season, supply, demand, and external factors. Farmers need
market intelligence.
6. External systems ecosystem.
Thousands of specialized apps exist (weather, disease, market prices, irrigation). The
platform does not rebuild them. It curates, verifies, and links.
7. Cooperative culture.
Small farmers benefit from collective power — shared equipment, bulk buying, bulk selling,
group credit.
8. Produce marketplace.
Farmers sell produce. Buyers find produce. Direct matching bypasses middlemen.
9. Equipment rental.
Tractors, harvesters, and irrigation systems are expensive. Renting is common.
10. Financial inclusion.
Farmers often lack access to credit and insurance. This platform bridges them to financial
institutions.
PART 2 — WHAT AGRICULTURE IS NOT

Not a Farm Management System
Large commercial farms have their own systems for:
•
Crop planning
•
Yield tracking
•
Input tracking
•
Labor management
•
Financial records
•
Equipment maintenance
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

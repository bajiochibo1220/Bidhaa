# Prompt 005 — THE PLATFORM DOES NOT TRY TO BUILD WEATHER PREDICTION, DISEASE

> Source prompt number: 5. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

DETECTION, OR MARKET PRICE
OBJECTIVE: Build the following bounded part of Agriculture and Farming from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 8–10.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
The platform does not try to build weather prediction, disease detection, or market price
systems. It curates and links to external verified systems.
How it works:
A farmer searches "weather prediction for October."
The platform returns a list of verified weather systems:
•
Kenya Meteorological Department 3 — Official national service
•
aWhere 3 — Global, accurate, farmer-focused
•
Ignitia 3 — Africa-focused, SMS-based
•
Tomorrow.io 3 — Hyperlocal
Each entry shows:
•
System name
•
Link
•
Description
•
Coverage area
•
Verification badge (3)
•
Rating / reviews
•
Users count (optional)
Farmer clicks → external disclaimer → redirected to that system. Farmer registers on that
system. Platform logs the click. Farmer can save preferred systems.
Same pattern for:
•
Disease detection systems (Plantix, PlantVillage)
•
Market price systems (M-Farm, Esoko)
•
Irrigation scheduling systems
•
Soil testing services
•
Livestock management apps
Verification:
•
System owner or anyone submits link
•
Platform admin reviews: legitimacy, data source, reputation, accuracy
•
Approved → 3 badge appears
•
Re-verified annually
Pattern 2 — Active/Taken Status
Produce listings:

•
Farmer lists 500kg tomatoes
•
Status: Active (green blinking dot)
•
Buyer buys → Status: Taken (gray text)
•
Moved to "Taken" section (collapsed)
•
Can be reactivated
Equipment:
•
Available → Booked → Available (auto after return date)
Storage:
•
Available → Occupied
Transport:
•
Available → Assigned
UI:
•
Green blinking dot for active
•
Gray "Taken" text for taken
•
Grouped: Active at top, Taken collapsed below
•
Search defaults to active
•
"Show taken" filter available
Pattern 3 — Season Planning
Farmer creates a season plan:
•
Select season (e.g., Long Rains 2025)
•
Select plot
•
Select crop
•
System provides:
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

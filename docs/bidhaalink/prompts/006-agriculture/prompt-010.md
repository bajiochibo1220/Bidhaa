# Prompt 010 — PART 9 — THE HANDOFFS FOR AGRICULTURE

> Source prompt number: 10. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Agriculture and Farming from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 19–21.

FEATURES AND EXACT REQUIREMENTS TO BUILD:
System matches to buyers interested in those crops
•
Notifies: "5 buyers are looking for tomatoes in your region"
•
Tap → see list → contact → sell
Same for equipment renters, loan providers, etc.
PART 9 — THE HANDOFFS FOR AGRICULTURE
Large farms and cooperatives bridge to their own systems:
•
Farm Management System (e.g., Farmbrite, AgriWebb)
•
Inventory System
•
Weather Integration
•
Sales Portal
•
Financial System (QuickBooks, Xero)
•
Compliance System
•
Certification Portal
Small farms and individual farmers use the platform as their system.
PART 10 — THE FAVOURITES IN AGRICULTURE
Farmers save to Favourites:
•
Input suppliers (seeds, fertilizer, pesticides)
•
Equipment dealers (tractor, harvester, irrigation)
•
Buyers (for their crops)
•
Weather systems (their preferred one)
•
Market price systems
•
Extension officers
•
Veterinarians
•
Storage facilities
•
Transport services
•
Cooperatives
Once saved, they access them in one tap forever.
PART 11 — THE AGGREGATION IN AGRICULTURE
Farmers and buyers search:
•
"All seed suppliers in Kenya"
•
"All tractor rentals in Kisumu"
•
"All tomato buyers in Nairobi"
•
"All cooperatives in Nyanza"
•
"All verified weather systems for East Africa"

•
"All agricultural loans"
The platform returns clean, verified, filterable lists.
PART 12 — THE KPIs FOR AGRICULTURE
Farmer KPIs
•
Farmers onboarded
•
Farms created
•
Plots tracked
•
Crops planted
•
Harvest recorded
•
Produce sold via platform
•
Inputs purchased via platform
•
Equipment rented via platform
•
Loans received
•
Insurance purchased
•
External system link clicks
•
AI Agronomist usage
•
Yield improvement (season over season)
•
Revenue improvement
Cooperative KPIs
•
Cooperatives onboarded
•
Members per cooperative
•
Bulk sales volume
•
Distribution accuracy
•
Meeting attendance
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

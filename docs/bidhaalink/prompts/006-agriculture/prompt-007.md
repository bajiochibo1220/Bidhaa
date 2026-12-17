# Prompt 007 — AGRICULTURE TRANSPORT, AUTOMOTIVE

> Source prompt number: 7. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Agriculture and Farming from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 12–14.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Agriculture transport, Automotive
Packaging
Retail, Hardware
Loans
FinTech
Crop insurance
FinTech
Livestock insurance
FinTech
Veterinary services
Health (veterinary), Agriculture
Training
Education
Certification
Professional Services
Market price systems
External verified links
Each requirement has an inline link: "[Category] (N) businesses →"
Pattern 8 — Handoffs for Large Farms
Large commercial farms have their own systems. The platform bridges:
•
Farm Management System
•
Inventory System
•
Weather Integration
•
Sales Portal
•
Financial System
•
Compliance System
Pattern 9 — Feed Content
•
HarvestUpdate — "Fresh tomatoes just harvested"
•
FarmStory — "From 2 acres to 20 acres"
•
InputPromotion — "New drought-resistant maize seeds"
•
MarketPrice — "Tomatoes at KES 80/kg in Nairobi today"
•
WeatherAlert — "Heavy rains expected in Kisumu"
•
DiseaseAlert — "Fall armyworm reported in Murang'a"
•
EquipmentForSale — "Tractor for sale, 2018 model"
•
ProduceForSale — "500kg tomatoes, ready Nov 20"
•
TrainingEvent — "Free training on drip irrigation"
PART 5 — THE ADMIN MODEL (DETAILED)
Agriculture has no sub-types. One adaptive admin. Small farm = Super Admin only. Large

farm/cooperative = full cascade.
Super Admin (Farm Owner / Cooperative Chairman)
Creates ONLY these top-level admins:
For a Farm:
•
Farm Manager (if large)
•
Plot Managers (one per plot)
•
Crop Manager
•
Livestock Manager
•
Input Manager
•
Equipment Manager
•
Harvest Manager
•
Sales Manager
•
Buyer Relations Manager
•
Weather & Data Manager
•
Disease & Pest Manager
•
Certification Manager
•
Storage Manager
•
Transport Manager
•
Workers Supervisor
•
Finance Officer (view-only, private — NOT an admin)
•
Security Officer
For a Cooperative:
•
Cooperative Manager
•
Membership Manager
•
Shares & Contributions Manager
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

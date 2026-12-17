# Prompt 006 — O PLANTING WINDOW (FROM WEATHER SYSTEMS)

> Source prompt number: 6. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Agriculture and Farming from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 10–12.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
o Planting window (from weather systems)
o Input requirements (seeds, fertilizer, pesticides)
o Expected harvest date
o Estimated yield
o Input cost estimate
o Expected market price (from market systems)
o Expected revenue
o Expected profit
o Alerts (weather, disease, market)
Each input requirement links to suppliers via the Anchor Window.
Pattern 4 — AI Agronomist
Farmer asks: "My maize is yellowing."
AI walks through:
•
Where is the crop? (region + soil)
•
When was it planted?
•
Have you applied fertilizer recently? Which?
•
Has it been raining?
•
Are other parts of the plant affected?
•
Upload a photo
AI returns:
•
Likely causes (nitrogen deficiency, maize streak virus, fall armyworm, waterlogging)
•
Confidence level for each
•
Recommended actions
•
Links to: disease detection systems, agronomists nearby, input suppliers, market
prices
•
Farmer can order treatment (add to cart)
•
Farmer can book visit from field officer
Pattern 5 — Market Transparency
•
Farmer lists produce
•
Buyers see it
•
Buyers see market prices (from external systems)
•
Farmer sees what buyers are offering
•
Negotiation happens via Let's Talk
•
Once agreed → produce marked "Taken"
Pattern 6 — Cooperative Management

•
Members and shares
•
Contributions (money, produce, labor)
•
Distributions
•
Meetings and votes
•
Shared equipment
•
Bulk selling
•
Group loans
•
Group certification
•
Training
Pattern 7 — Requirements Linking
Every crop, plot, or farm has requirements:
Requirement
Links To
Seeds
Agriculture input suppliers
Requirement
Links To
Fertilizer
Agriculture input suppliers
Pesticides
Agriculture input suppliers
Irrigation
Agriculture equipment, Hardware
Tractor
Agriculture equipment rental
Harvester
Agriculture equipment rental
Storage
Agriculture storage, Real Estate
Transport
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

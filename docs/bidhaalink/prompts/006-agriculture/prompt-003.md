# Prompt 003 — THE PLATFORM DOES NOT REPLACE THESE. IT BRIDGES TO THEM VIA

> Source prompt number: 3. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

HANDOFFS.
OBJECTIVE: Build the following bounded part of Agriculture and Farming from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 4–5.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
The platform does not replace these. It bridges to them via handoffs.
Not a Weather App
Weather prediction is highly specialized. Systems like Kenya Meteorological Department,
aWhere, Ignitia do this. The platform curates and links to them. It does not build them.
Not a Disease Detection App
Disease detection uses computer vision and specialized databases. Systems like Plantix,
PlantVillage do this. The platform curates and links.
Not a Trading Exchange
The platform is not a commodity exchange. It is a matching and connection layer.
Farmers list produce. Buyers find produce. They negotiate directly. Payment can happen via
the platform or externally.
Not a Full Cooperative Management System
For very large cooperatives with complex financial operations, the platform provides a light
cooperative admin. For deeper operations, they use their own systems and hand off.
PART 3 — WHO USES AGRICULTURE ON THE PLATFORM
Smallholder Farmers (1-5 acres)
Their needs:
•
What to plant this season?

•
Where to buy seeds and fertilizer?
•
When will it rain?
•
My crop is sick — what is it?
•
Where to sell my harvest?
•
What's the current market price?
•
Can I get a loan?
What they get:
•
AI Agronomist (symptom → diagnosis → treatment)
•
Weather system links (verified)
•
Disease system links (verified)
•
Market price systems (verified)
•
Input supplier discovery
•
Equipment rental discovery
•
Buyer matching
•
Loan/insurance discovery
•
Save favourite suppliers to Favourites
Their admin: Usually just Super Admin (they are the only user).
Medium Farmers (5-50 acres)
Their needs:
•
Everything smallholder needs
•
Plus: plot management, workers, equipment, storage
Their admin: Super Admin + Plot Managers + Workers Supervisor
Commercial Farmers (50+ acres)
Their needs:
•
Everything medium needs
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

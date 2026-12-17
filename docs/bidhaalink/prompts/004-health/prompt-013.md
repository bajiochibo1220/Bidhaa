# Prompt 013 — - COUNSELING (HEALTH, PROFESSIONAL SERVICES)

> Source prompt number: 12. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Health from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 23–26.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Counseling (Health, Professional Services)
- Cleaning (Home Improvement)
- Meal delivery (Food & Dining)
- Insurance (FinTech)
- Travel insurance (FinTech)
- Medical loans (FinTech)
- Hotel near hospital (Hospitality)
- Assisted living (Real Estate, Health)
- Nursing home (Real Estate, Health)
- Medical records (Health)
- Referral letter (Health)
- Insurance forms (FinTech, Professional Services)
Register each with the matching engine.
6. REGISTER HEALTH ENTITIES WITH SEARCH
Register entity types: Facility, Department, Provider, Service, Technology, HealthCamp
7. SEED DATA
Seed:
- 3 countries (Kenya, Nigeria, Tanzania)
- 5 cities (Nairobi, Mombasa, Kisumu, Lagos, Dar es Salaam)
- 10 landmarks
- 5 facilities:
- 1 small clinic
- 1 medium dental clinic
- 1 large hospital
- 1 diagnostic lab
- 1 pharmacy
- 20 departments
- 50 services
- 100 providers
- 200 requirement templates (Health-specific)
- Sample handoff links for each facility
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CONFIRMATION
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Report:
1. Migration created successfully
2. Seed data loaded
3. Health registered with Category Registry
4. Content types registered with Social Feed

5. Requirement templates registered with Matching Engine
6. Entities indexed in Search
7. Ready for Prompt 35 (Health Public View)
EXPECTED LAYOUT
No UI yet — this is data + registration only.
Folder structure created:
text
/categories/health/
nnn /models
nnn /services
nnn /api
nnn /components
nnn /pages/public
nnn /pages/admin
nnn /hooks
nnn /types
nnn /constants
nnn /content-types
nnn /feed-integration
nnn /ai-integration
nnn /matching-integration
nnn /role-types
nnn /replication
nnn /handoffs
nnn /finance
Database seeded with:
•
5 facilities
•
20 departments
•
50 services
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

# Prompt 034 — CONFIRMATION:

> Source prompt number: 30. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Service Admin - Shared Across Seven Categories from scratch, in the new
BidhaaLink monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 65–67.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Integration: service posted → matching customers notified
- Integration: availability opened → waitlisted users notified
- Integration: requirement → businesses
- Integration: cross-category (contractor → materials)
- E2E: full flow for each of 7 categories
- E2E: AI booking across categories
CONFIRMATION:
Report files, content types, tests, KPIs, screenshots for all 7 categories.
EXPECTED LAYOUT
Phone — Beauty Service in Feed:
text
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Glow Salon 3 · 2h n
n SERVICE n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n [Before/After image] n
n n
n Bridal Makeup Package n
n KES 15,000 · 180 min n
n Popular n
n Slots open this weekend 3 n
n n
n [ Book] [ Talk] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n 234 18 89 n 45n
n Save to Favourites n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Phone — Restaurant in Feed:
text
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Fogo Gaucho 3 · 3h n
n RESTAURANT n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n [Restaurant image] n
n n
n Brazilian Steakhouse n
n KES 3,500/person n
n Popular n
n Reservations open tonight 3 n
n n
n [ Reserve] [ Talk] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n 456 34 89 n 45n
n Save to Favourites n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Phone — AI Service Booking:
text
← AI Assistant
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
You: Haircut near me this
weekend
AI: Here are nearby salons
with available slots:

1. Glow Salon (Westlands)
1.2 km · 4.8H
Haircut from KES 2,500
Slots: Sat 10:00, Sat 2:00
[Book] [View]
2. Hair Studio (Kilimani)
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

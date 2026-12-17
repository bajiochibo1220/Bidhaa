# Prompt 035 — PHONE — QUOTE WITH CROSS-CATEGORY ITEMS:

> Source prompt number: 30. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Health from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 64–67.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Phone — Quote with Cross-Category Items:
text
← Quote
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Coronary Angiography
Aga Khan Hospital
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Medical:
Angiography · Aga Khan
KES 120,000
BP monitor · TechHub
KES 4,500
Wheelchair · MedEquip
KES 12,000
Subtotal: KES 136,500
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Pharmacy:
Metformin · Pharmacy A
KES 800
Atorvastatin · Pharmacy A
KES 1,200
Subtotal: KES 2,000
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Transport:
Medical transport · KES 3k
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Insurance:
Coverage: -KES 100,000
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
TOTAL: KES 41,500
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Pay with wallet]
[Pay with insurance]

[Book everything]
Phone — Emergency SOS:
text
← Emergency
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[ SOS ]
Tap to call nearest ER
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Your location shared
Nearest ERs:
nnnnnnnnnnnnnnnnnnnnnnnnnnn
n Aga Khan Hospital n
n 2.3km · 5 min drive n
n ER wait: 12 min n
n 24/7 · Trauma Center n
n [Call] [Directions] n
nnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnn
n Nairobi Hospital n
n 3.1km · 8 min n
n ER wait: 25 min n
n [Call] [Directions] n
nnnnnnnnnnnnnnnnnnnnnnnnnnn
Emergency Contacts:
[Notify family]
[Request ambulance]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
EXPECTED FUNCTIONALITY
•
AI handles Health context correctly
•
Emergency detection works
•
Matching returns correct results
•
Requirement templates work
•
Quote builds with cross-category items
•
Emergency flow works
•
Notifications fire
•
Cross-category items flow correctly
KPIs
•
Emergency detection: ≥ 95%
•
Symptom → correct providers: ≥ 85%
•
Requirement → businesses: ≥ 90%
•
Quote accuracy: 100%
•
Cross-category items per quote: ≥ 30%
•
Notification open rate: ≥ 40%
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

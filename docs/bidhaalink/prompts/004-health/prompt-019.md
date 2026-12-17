# Prompt 019 — CONFIRMATION

> Source prompt number: 17. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Health from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 34–37.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Integration: each page loads correctly
- E2E: search → facility → department → service → requirements → book
- E2E: requirements click → business list → return → quote
- E2E: handoff click → disclaimer → redirect → return
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CONFIRMATION
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Report:
1. All 11 pages built
2. Requirements link to businesses
3. Anchor window persists
4. Handoffs work with disclaimer
5. Favourites work
6. All tests pass
7. Screenshots on phone + desktop
EXPECTED LAYOUT
Phone — Health Homepage:
text
Nairobi EN
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[ Search symptoms, doctors...]
[Near me][Emergency][Free][Open]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Emergency? Get help now
[Call] [Share location]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Cholera outbreak in Westlands
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Stories:
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Categories:
[Hospitals] [Clinics] [Dental]
[Eye] [Mental Health] [Cardio]
[Cancer] [Maternal] [Child]
[Emergency] [Labs] [Pharmacy]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Featured facilities See all →
[Card] [Card] [Card]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Free services See all →
[Card] [Card] [Card]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Top-rated doctors See all →
[Card] [Card] [Card]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[ ][ ][ ][ ][ ]
Phone — Facility Profile (with Handoffs):
text
← Aga Khan Hospital 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Cover photo]

[LOGO]
Aga Khan Hospital 3
Hospital · 2.3km · 4.8H
Languages: EN, SW
Insurance: NHIF, AAR, Jubilee
[Follow] [Message] [ Save]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Quick Actions:
Patient Portal [Open →]
Book Appointment [Open →]
Lab Results [Open →]
Telehealth [Open →]
Health Records [Open →]
Insurance Claims [Open →]
Prescription Refill [Open →]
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

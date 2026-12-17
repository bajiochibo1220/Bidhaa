# Prompt 017 — - ETA COUNTDOWN

> Source prompt number: 15. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Automotive and Transport from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 30–33.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- ETA countdown
- Route display
- Driver info + photo
- Vehicle info + plate
- Share live location
REQUIREMENTS SECTION (with inline links):
- Auto insurance → [FinTech (24)] →
- Financing → [FinTech (18)] →
- Fuel → [Automotive (56)] →
- Parts → [Automotive (78)] →
- Registration → [Government (2)] →
- Inspection → [Automotive (12)] →
- Parking → [Real Estate (34)] →
- Emergency kit → [Pharmacy (56)] →
- GPS/telematics → [Technology (24)] →
- Child car seat → [Retail (34)] →
HANDOFF DISCLAIMER:
Same pattern.
TESTS:
- Integration: each page loads
- E2E: search → vehicle → book test drive
- E2E: search → rental → book → return
- E2E: service booking → tracking → completion
- E2E: ride-hailing → match driver → track → complete → rate
- E2E: logistics → track shipment
- E2E: fuel station finder
- E2E: EV charging finder
- E2E: towing request (urgent)
CONFIRMATION:
Report files, pages, tests, KPIs, screenshots.
EXPECTED LAYOUT
Phone — Automotive Homepage:
text
Nairobi EN
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[ Search vehicles, rentals...]
[Buy][Rent][Service][Parts][Ride]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Featured vehicles See all →
[Card] [Card] [Card]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Rentals See all →
[Card] [Card] [Card]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Garages See all →
[Card] [Card] [Card]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Parts See all →
[Card] [Card] [Card]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[ ][ ][ ][ ][ ]
Phone — Vehicle Detail:
text

← 2018 Toyota Hilux
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Image carousel] [360°] [Video]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
2018 Toyota Hilux
KES 2,300,000 · Negotiable
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
l Available
NTSA Verified 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Specs:
• 2.8L Diesel
• Automatic
• 4WD
• 45,000 km
• Double cab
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

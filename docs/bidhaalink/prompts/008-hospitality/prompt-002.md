# Prompt 002 — 1. MULTI-DAY STAYS:

> Source prompt number: 2. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Hospitality and Accommodation from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 2–4.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
1. Multi-day stays:
Unlike services (single appointment) or retail (single purchase), hospitality involves check-
in and check-out dates. Availability must be date-aware.
2. Room inventory:
A hotel has many rooms of different types. Each room type has its own availability, price,
and capacity.
3. Seasonal and dynamic pricing:
Prices change by season, day of week, events nearby, occupancy. High season, low
season, holidays.
4. Multi-service property:
Hotels offer rooms PLUS restaurants, spa, gym, pool, conference facilities, airport
transfers. Each is a separate offering.
5. Guest lifecycle:
•
Discovery → Booking → Pre-arrival → Check-in → Stay → Check-out → Post-stay review
6. Housekeeping operations:
Rooms must be cleaned between guests. Turnover is critical. Housekeeping tasks drive
operations.
7. Trust and photos:
Guests book based on photos. Fake photos destroy trust. Verification and real photos are
critical.
8. Reviews dominate:
Hospitality is one of the most review-driven industries. Verified reviews from real guests.
The Admin Model (Hospitality-Specific)
Hospitality has no sub-types. One adaptive admin.
Small Property (guesthouse, Airbnb, small lodge):
•
Super Admin (Owner) — no sub-admins
•
Uses platform operational tools
Medium Property (boutique hotel, 10-50 rooms):
•
Super Admin
•
Front Office Manager
•
Housekeeping Manager
•
F&B Manager (if applicable)
•
Revenue Manager (if applicable)
•
2-5 staff
Large Hotel / Resort:

•
Super Admin (General Manager)
•
Front Office Manager
•
Housekeeping Manager
•
F&B Manager
•
Revenue Manager
•
Reservations Manager
•
Guest Relations Manager
•
Maintenance Manager
•
Security Manager
•
HR Manager
•
Marketing Manager
•
Finance Officer (view-only, private)
•
Procurement Manager
Super Admin creates ONLY these top-level admins:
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

# Prompt 019 — nnnnnnnnnnnnnnnnnnnnnnnnnnnnn

> Source prompt number: 17. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Automotive and Transport from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 35–38.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Tracking: SND-2025-12345
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Map with live tracking]
Status: In transit
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Pickup: Nairobi, Nov 15 9:00 AM
Current: Nakuru (12:30 PM)
Estimated delivery: Kisumu, Nov 15 6:00 PM
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Driver: Peter K.
Vehicle: Truck KDA 456Y
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Call] [Message]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Updates:
3 Picked up (9:00 AM)
3 In transit (10:30 AM)
n Out for delivery
n Delivered
Phone — Fuel Stations:
text
← Fuel Stations Near You
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Map with fuel station pins]
Petrol: KES 179.50/L
Diesel: KES 168.20/L
Nearby:
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Shell Westlands n
n 1.2 km · Open 24/7 n
n Petrol: KES 180.20 n
n Diesel: KES 169.50 n
n [Navigate] [ Save] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Total Westlands n
n 1.5 km · Open 24/7 n
n Petrol: KES 179.50 n
n Diesel: KES 168.20 n
n [Navigate] [ Save] n

nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Phone — EV Charging:
text
← EV Charging
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Map with charger pins]
Nearby chargers:
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Two Rivers Mall n
n 2.3 km · Available now 3 n
n Type: DC Fast (150 kW) n
n Price: KES 25/kWh n
n [Navigate] [Reserve] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Sarit Centre n
n 3.1 km · In use (2/4) n
n Type: AC (22 kW) n
n Price: KES 15/kWh n
n [Navigate] [Notify me] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
EXPECTED FUNCTIONALITY
•
All pages load
•
Vehicle marketplace works with Active/Taken
•
Rental booking works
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

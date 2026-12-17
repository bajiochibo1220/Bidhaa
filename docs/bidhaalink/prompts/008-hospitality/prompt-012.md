# Prompt 012 — HHHHH

> Source prompt number: 10. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Hospitality and Accommodation from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 20–23.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
HHHHH
Serena Hotel 3
5-star · Nairobi · 4.8H
[ Save] [Share]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Quick Actions:
Book a Room [Open →]
Check-In Online [Open →]
Restaurant [Open →]
Spa [Open →]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[About][Rooms][Amenities][Dining][Spa][Reviews][Contact]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
About:
Located in the heart of
Nairobi, walking distance
from Parliament...
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Rooms:
Standard Room KES 15,000/night
Deluxe Room KES 25,000/night
Suite KES 50,000/night
[Check availability →]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Amenities:
Pool · Gym · Spa · WiFi
Parking · Airport Shuttle
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Reviews (234):
"Excellent service..."
· Jane D. · Verified
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Book Now] (sticky)
Phone — Search Results with Dates:
text
← Mombasa · Nov 15-18
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[ Search] [Dates: Nov 15-18] [2 guests]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n [Property image] n
n Serena Beach Resort 3 HHHHH n

n 4.8H · Nyali · Beach n
n KES 25,000/night n
n Pool · Spa · 3 restaurants n
n [View] [ Save] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n [Property image] n
n Voyager Beach Resort 3 HHHH n
n 4.6H · Nyali · Beach n
n KES 18,000/night n
n [View] [ Save] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Phone — Booking Flow:
text
← Booking
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Serena Hotel
Deluxe Room
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Check-in: [Nov 15 n]
Check-out: [Nov 18 n]
Guests: [2 adults, 0 children n]
Rooms: [1 n]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Available: 3 3 nights
Price: KES 25,000 × 3 = KES 75,000
Tax: KES 12,000
TOTAL: KES 87,000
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

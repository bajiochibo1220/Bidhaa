# Prompt 024 — nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn

> Source prompt number: 21. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Automotive and Transport from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 46–49.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Quick Actions:
[Vehicles][Listings][Test Drives][Inquiries]
[Financing][Insurance][Analytics][Compliance]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Top Models:
1. Hilux — 45 sold — KES 103M
2. RAV4 — 23 sold — KES 92M
3. Corolla — 34 sold — KES 78M
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Recent Activity:
• New listing: 2020 Land Cruiser
• Test drive booked: Jane D.
• Marked sold: 2017 Prado
Desktop — Ride-Hailing Dashboard:

text
RideNow · Dashboard
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Drivers Online: 234
Trips Today: 1,234
Revenue Today: KES 456,000
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Quick Actions:
[Drivers][Vehicles][Trips][Dispatch]
[Live Map][Pricing][Earnings][Compliance]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Live Map:
[Map with driver locations]
Pending Trips: 12
Avg Wait Time: 4 min
Avg Trip Value: KES 380
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Recent Activity:
• Driver John M. completed trip
• New driver registered: Peter K.
• Surge pricing activated in CBD
Desktop — Logistics Dashboard:
text
Sendy · Dashboard
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Shipments Today: 456
In Transit: 234
Delivered Today: 210
On-Time Rate: 94% 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Quick Actions:
[Shipments][Drivers][Vehicles][Routes]
[Live Map][Pricing][Customers][Analytics]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Live Tracking:
[Map with vehicle locations]
Active Routes:
Nairobi → Mombasa (8 in transit)
Nairobi → Kisumu (5 in transit)
Nairobi → Nakuru (12 in transit)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Recent Activity:
• Shipment SND-2025-12345 delivered
• New driver: Peter K.
• Fuel cost up 3% this week
Desktop — Fleet Management Dashboard:
text
Safaricom Fleet · Dashboard
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Total Vehicles: 145
Active: 89
Maintenance: 12
Idle: 44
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

# Prompt 016 — - PAY VIA WALLET

> Source prompt number: 14. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Automotive and Transport from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 27–30.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Pay via Wallet
- Rate driver
13. /automotive/logistics — Logistics marketplace
- Compare Sendy, Pick-up Mtaani, G4S, courier services
- Enter pickup + dropoff + parcel → compare prices + ETAs
- Track shipment
- [Book via Sendy] [Book via Courier] (handoffs)
14. /automotive/logistics/track/[trackingNumber] — Track shipment
- Real-time location
- Status updates
- ETA
15. /automotive/driving-schools — Driving schools
- All schools
- Filters: location, price, success rate

- Courses: theory, practical, refresher
- [Enroll]
16. /automotive/driving-school/[id] — Driving school detail
17. /automotive/inspection — Vehicle inspection
- NTSA-licensed inspection centers
- Book inspection
18. /automotive/towing — Towing services
- 24/7 towing services
- Coverage area
- Response time
- [Request tow] (urgent)
19. /automotive/fuel — Fuel stations
- Map of fuel stations
- Fuel prices per station
- Amenities
- [Navigate]
20. /automotive/ev-charging — EV charging stations
- Map of EV chargers
- Charger types, power output
- Availability (real-time)
- Prices
- [Navigate]
21. /automotive/dealer/[id] — Dealer profile
- About, inventory, reviews
- Handoffs (if large): Book Test Drive, Reserve Vehicle, Check Financing, Schedule Service
22. /automotive/garage/[id] — Garage profile
- Services, reviews, hours
- Handoffs (if large): Book Service, Track Service, Parts Order
23. /automotive/fleet — Fleet management
- For businesses
- Handoffs to fleet management systems
24. /automotive/favourites — Saved dealers, garages, vehicles, fuel stations
ACTIVE/TAKEN STATUS UI:
Vehicles: Available (green) / Reserved (amber) / Sold (gray)
Rentals: Available (green) / Booked (amber) / In Use (gray)
Parts: In Stock (green) / Low Stock (amber) / Out of Stock (gray)
REAL-TIME TRACKING UI:
- Live GPS on map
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

# Prompt 015 — - ALL VEHICLES FOR SALE

> Source prompt number: 13. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Automotive and Transport from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 25–27.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- All vehicles for sale
- Active/Sold/Reserved status
- Grouped
- Filters
- Save to Favourites
4. /automotive/vehicle/[id] — Vehicle detail
- Image carousel + video + 360° view
- Full specs (make, model, year, VIN, mileage, fuel, transmission, etc.)
- Condition
- Features
- Service history
- Accident history
- Number of owners
- Price (negotiable or not)
- Location with landmarks
- Dealer info
- NTSA verification badge
- [Contact Dealer] [Book Test Drive] [Let's Talk] [ Save]
- Similar vehicles
- Financing estimate (loan calculator)
- Insurance estimate
5. /automotive/rentals — Rental marketplace
- All rental vehicles
- Filters: type, dates, price, location
- Active/Booked status
- Book for date range
6. /automotive/rental/[id] — Rental detail
- Same as vehicle + rental rates (hourly, daily, weekly, monthly)
- Availability calendar
- [Book Now]
7. /automotive/services — Garage/service marketplace
- All garages
- Filters: type (repair, maintenance, inspection), location, price
- Book a service
8. /automotive/service/[id] — Service detail
- Service type, description, duration
- Price range
- Garage info
- Reviews
- Book

9. /automotive/parts — Parts marketplace
- All parts
- Filters: category, brand, compatible vehicles, price, stock
- In Stock / Out of Stock
- [Add to Cart]
10. /automotive/part/[id] — Part detail
- Full specs, compatibility, warranty
- Reviews
- [Add to Cart]
11. /automotive/ride — Ride-hailing (aggregator)
- Compare Uber, Bolt, Little, taxis
- Enter pickup + dropoff → compare prices + ETAs
- [Book via Uber] [Book via Bolt] etc. (handoffs)
- OR platform-native ride dispatch (if small operator)
12. /automotive/ride/book — Book a ride (platform)
- Select pickup, dropoff
- Choose vehicle type
- Fare estimate
- Match driver
- Real-time tracking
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

# Prompt 006 — VEHICLE → BUYER (VEHICLE LISTED → MATCHING BUYERS)

> Source prompt number: 6. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Automotive and Transport from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 12–14.

FEATURES AND EXACT REQUIREMENTS TO BUILD:
Vehicle → Buyer (vehicle listed → matching buyers)
•
Buyer → Vehicle (buyer needs → matching vehicles)
•
Rental → Renter
•
Service → Vehicle owner
•
Parts → Buyer
•
Trip → Rider
•
Driver → Employer
•
Requirement → Service (insurance, financing, towing)
The AI in Automotive & Transport
•
Find vehicles by natural language ("used Toyota Hilux under 2M in Nairobi")
•
Compare vehicles side-by-side
•
Estimate value (based on make, model, year, mileage)
•
Estimate loan payment (via FinTech)
•
Find nearby fuel stations / EV chargers
•
Book a ride
•
Track shipment
•
Report breakdown (find nearby towing)
•
Service reminders
•
Fuel cost calculator
•
Route planning
•
Traffic advice
•
Booking a service
The Favourites in Automotive & Transport
Users save:
•
Favorite dealers
•
Favorite garages
•
Favorite fuel stations
•
Favorite towing services
•
Favorite drivers
•
Favorite routes
•
Preferred vehicle models

The Aggregation in Automotive & Transport
•
"All Toyota Hilux for sale in Kenya"
•
"All car rentals in Nairobi"
•
"All auto repair shops in Westlands"
•
"All spare parts for Toyota"
•
"All driving schools in Nairobi"
•
"All fuel stations near me"
•
"All EV charging stations in Nairobi"
•
"All logistics companies in Kenya"
The KPIs for Automotive & Transport
Dealer KPIs:
•
Vehicles sold
•
Time on market
•
Inquiries per listing
•
Test drives booked
•
Financing conversions
Rental KPIs:
•
Rentals per day
•
Utilization rate
•
Average rental value
•
Return rate on time
Service KPIs:
•
Service bookings
•
Average service value
•
Turnaround time
•
Customer satisfaction
Ride KPIs:
•
Rides completed
•
Average fare
•
Driver utilization
•
ETA accuracy
•
Driver ratings

Logistics KPIs:
•
Shipments delivered
•
On-time delivery rate
•
Cost per km
•
Customer satisfaction
Ecosystem KPIs:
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

# Prompt 005 — ON TRIP DRIVER

> Source prompt number: 5. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Automotive and Transport from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 9–12.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
On trip driver
•
Off-duty driver
Fleet:
•
Available vehicle
•
In use
•
Maintenance
•
Out of service
Handoffs for Large Operators
Large operators use their own systems. The platform bridges:
For Toyota Kenya / large dealers:
•
Book a Test Drive
•
Reserve a Vehicle
•
Manage Booking
•
Check Financing
•
Schedule Service
•
Track Service
For Uber / Bolt / Little:
•
Book a Ride → app

•
Drive with Us
•
Manage Account
•
Earnings
For Sendy / logistics:
•
Track Shipment
•
Book Delivery
•
Manage Account
•
Pay Invoice
For Toyota Service Center:
•
Book Service
•
Track Service
•
Vehicle History
•
Parts Order
For insurance:
•
Get Quote → FinTech
•
File Claim → FinTech
Cross-Category Requirements
Every automotive need has requirements that link to other categories:
Requirement
Links To
Auto insurance
FinTech
Vehicle financing
FinTech
Fuel
Automotive (self)
Spare parts
Automotive (self)
Vehicle registration
Government
NTSA inspection
Automotive (self)
Driving license
Government
Requirement
Links To
Parking
Real Estate
Toll
Government
Emergency kit
Pharmacy, Hardware
Car accessories
Retail (Technology, Clothing)
Car wash

Automotive (self)
Towing
Automotive (self)
Maintenance
Automotive (self)
GPS/telematics
Technology
Dash cam
Technology
Child car seat
Retail, Baby
Roof rack
Hardware
Bike rack
Hardware
The Feed Content Types
•
VehicleForSale — "2018 Toyota Hilux, 45,000km"
•
RentalOffer — "Weekend car rental KES 3,500/day"
•
MaintenanceTip — "How to check your brake pads"
•
RouteAnnouncement — "Traffic on Mombasa Road"
•
ServicePromotion — "20% off brake service this month"
•
LogisticsUpdate — "New route: Nairobi → Kisumu"
•
DrivingSchoolPromo — "New driving school opening"
•
FleetShowcase — "Our new fleet of electric buses"
The Matching Engine in Automotive & Transport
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

# Prompt 003 — •

> Source prompt number: 3. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Hospitality and Accommodation from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 4–7.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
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
Finance Officer (view-only — private)
•
Procurement Manager
Finance is private to Super Admin. No Finance Admin.
Room Types and Amenities
Room types:
•
Standard Room
•
Deluxe Room
•
Superior Room
•
Suite (Junior, Executive, Presidential)
•
Family Room
•
Twin Room
•
Double Room
•
Single Room
•
Studio
•
Apartment (1BR, 2BR, 3BR)
Amenities:
•
WiFi
•
Air conditioning
•
TV
•
Mini-bar
•
Safe
•
Balcony
•
Ocean view / Mountain view / City view
•
Kitchenette
•

Bathtub
•
Rain shower
•
Room service
•
Laundry
Property amenities:
•
Swimming pool
•
Gym
•
Spa
•
Restaurant
•
Bar
•
Conference rooms
•
Business center
•
Parking
•
Airport shuttle
•
Concierge
•
24/7 reception
•
Pet-friendly
•
Wheelchair accessible
Handoffs for Large Hotels
Large hotels use their own PMS. The platform bridges:
•
Book a Room → their booking engine
•
Manage Booking → their guest portal
•
Check-In Online → their check-in system
•
Loyalty Program → their loyalty system
•
Restaurant Reservation → their F&B system
•
Spa Booking → their spa system
•
Airport Transfer → their transport system
Cross-Category Requirements
Every hotel stay has requirements that link to other categories:
Requirement
Links To
Airport transfer
Automotive, Travel
Tours and activities
Travel, Events

Dining
Food & Dining
Spa
Beauty & Personal Care
Shopping
Retail (Clothing, etc.)
Medical services
Health
Currency exchange
FinTech
Travel insurance
FinTech
Luggage
Retail
Clothing (weather-appropriate)
Clothing & Footwear
The Feed Content Types
•
PropertyShowcase (rooms, amenities)
•
RoomPromotion (deals)
•
SpecialOffer (seasonal)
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

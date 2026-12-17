# Prompt 023 — - REVIEWS — RESPOND

> Source prompt number: 20. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Automotive and Transport from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 44–46.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- reviews — respond
**For EV Charging:**
- chargers — CRUD
- prices — per kWh
- availability — real-time
- bookings — reserve charger
- reviews — respond
4. CASCADING ADMIN
- Super Admin creates top-level admins
- Each creates own sub-admins
- Every role type replicated
- No sideways visibility
5. FINANCE PRIVACY
- Finance visible only to Super Admin
6. COMPLIANCE MODULE
- NTSA license (dealers, rentals, driving schools)
- Business permit
- Insurance (for rentals)
- PSV badge tracking (ride-hailing drivers)
- Vehicle inspection certificates
- Emissions certificates
7. ACTIVE/TAKEN MANAGEMENT
- Mark vehicles Available / Reserved / Sold
- Mark rentals Available / Booked / In-Use
- Mark parts In Stock / Out of Stock / Low Stock
- Bulk actions
8. HANDOFF MANAGEMENT
Sub-type-specific:
- Dealer: Book Test Drive, Reserve, Manage Booking, Check Financing
- Service: Book Service, Track Service
- Ride-Hailing: Book a Ride, Drive with Us, Manage Account
- Logistics: Track Shipment, Book Delivery, Pay Invoice
9. CONTENT COMPOSER
- Vehicle for sale
- Rental offer
- Maintenance tips
- Route announcements
- Service promotions
- Logistics updates
- Driving school promos

- Fleet showcases
10. TESTS
- Integration: create vehicle → appears on public
- Integration: book service → appears in bookings
- Integration: ride dispatch → driver assigned → tracking works
- Integration: shipment → tracking works
- Integration: mark vehicle sold → moves to Sold group
- E2E: full flow for each business type
CONFIRMATION:
Report files, pages, tests, KPIs, screenshots.
EXPECTED LAYOUT
Desktop — Dealership Dashboard:
text
Toyota Kenya · Dashboard
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Vehicles in Stock: 245
Listings Active: 180
Test Drives Today: 12
Revenue This Month: KES 45M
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

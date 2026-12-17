# Prompt 010 — ACCIDENTHISTORY (JSON), OWNERSCOUNT, PRICE, CURRENCY,

> Source prompt number: 9. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

NEGOTIABLE, RENTALRATEHOURLY,
OBJECTIVE: Build the following bounded part of Automotive and Transport from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 17–19.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
accidentHistory (JSON), ownersCount, price, currency, negotiable, rentalRateHourly,
rentalRateDaily, rentalRateWeekly, rentalRateMonthly, deposit, images[], videoUrl,
view360Url, locationId, gpsCoordinates, status
(available/sold/reserved/in_use/maintenance), verified (NTSA check), listedAt, expiresAt,
views, inquiries, featured
- Part: id, businessId, name, brand, category
(engine/brakes/suspension/electrical/body/interior/accessories), compatibleVehicles[]
(JSON), OEM (bool), sku, price, currency, stock, minStock, warranty, images[], status
(in_stock/out_of_stock/low_stock), listedAt
- Service: id, businessId, name, type
(repair/maintenance/inspection/upgrade/diagnostics), description, priceFrom, priceTo,
currency, duration, requirements[], images[], status
- ServiceBooking: id, customerId, vehicleId, serviceId, businessId, scheduledAt, duration,
notes, status (scheduled/in_progress/completed/cancelled/no_show), totalCost,
createdAt

- RentalBooking: id, customerId, vehicleId, businessId, pickupDate, pickupLocation,
returnDate, returnLocation, totalCost, deposit, status
(pending/confirmed/active/completed/cancelled), specialRequests, createdAt
- Driver: id, businessId, userId (nullable), name, licenseNumber, licenseExpiry, psvBadge
(nullable), psvExpiry, experienceYears, languages, photoUrl, bio, ratings, availability (JSON
per day), status (available/on_trip/off_duty/suspended), vehicleId (nullable), verified
- Trip: id, customerId, driverId, vehicleId, businessId, pickupLocation, pickupGps,
dropoffLocation, dropoffGps, distanceKm, durationMinutes, fare, currency, status
(requested/accepted/in_progress/completed/cancelled), startedAt, completedAt, rating,
feedback, createdAt
- Shipment: id, businessId, senderId, receiverId, pickupLocation, pickupGps,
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

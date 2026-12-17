# Prompt 011 — DROPOFFLOCATION, DROPOFFGPS, PARCELDESCRIPTION, WEIGHTKG,

> Source prompt number: 10. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

DIMENSIONS, VALUE, FEE,
OBJECTIVE: Build the following bounded part of Automotive and Transport from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 19–20.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
dropoffLocation, dropoffGps, parcelDescription, weightKg, dimensions, value, fee,
currency, status (booked/picked_up/in_transit/out_for_delivery/delivered/failed),
trackingNumber, driverId, vehicleId, estimatedDelivery, actualDelivery, createdAt
- Route: id, businessId, from, to, distanceKm, durationMinutes, waypoints (JSON), status
- Fleet: id, ownerId, name, vehicles[], drivers[], routes[], status
- FleetVehicle: id, fleetId, vehicleId, assignedDriverId, currentLocation, status, fuelLevel,
odometer
- MaintenanceSchedule: id, vehicleId, serviceType, nextServiceDate, nextServiceMileage,
estimatedCost, businessId, status
- FuelStation: id, businessId, name, locationId, gpsCoordinates, fuelTypes (JSON), prices
(JSON per fuel type), amenities[], hours, images[], status
- EVChargingStation: id, businessId, name, locationId, gpsCoordinates, chargerTypes
(JSON), powerOutput, prices (JSON), amenities[], hours, status, available (bool)
- DrivingSchool: id, businessId, name, license, instructors[], vehicles[], courses[] (JSON:
theory, practical, refresher), prices (JSON), duration, successRate, images[], reviews
- Inspection: id, businessId, name, type (NTSA roadworthiness/emissions/verification),
services[], prices (JSON), locationId, hours, status
- TowingService: id, businessId, name, coverageArea, vehicleTypesTowed[], availability247
(bool), prices (JSON), locationId, responseTimeMinutes, reviews, status
- Review: id, businessId, vehicleId (nullable), serviceId (nullable), driverId (nullable), userId,
rating, title, text, photos[], verified (bool), createdAt
- RequirementTemplate (automotive): auto insurance, vehicle financing, fuel, spare parts,

registration, inspection, driving license, parking, toll, emergency kit, accessories, car wash,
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

# Prompt 008 — - PACKAGE: ID, AGENCYID, NAME, TYPE

> Source prompt number: 7. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Travel and Leisure from scratch, in the new BidhaaLink monorepo. This is
a real implementation task, not a documentation rewrite. Original source pages: 11–12.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Package: id, agencyId, name, type
(safari/beach/adventure/cultural/city_break/business/cruise/pilgrimage/wellness),
description, destinations[], durationDays, durationNights, difficulty
(easy/moderate/challenging), groupSizeMin, groupSizeMax, priceFrom, priceTo, currency,
inclusions[], exclusions[], highlights[], itinerary[], images[], videoUrl, brochureUrl,
availableFrom, availableTo, availability (JSON), seasonalPricing (JSON), status, featured,
verified
- Itinerary: id, packageId, day, title, description, activities[], meals[], accommodation,
transport, images[]
- Destination: id, name, country, region, description, attractions[], bestSeason,
worstSeason, weather (JSON), language, currency, visaInfo (JSON), images[], videos[],
locationId

- Tour: id, packageId, startDate, endDate, guideId, groupSize, spotsRemaining, price, status
(scheduled/confirmed/full/cancelled)
- Booking: id, customerId, packageId, tourId (nullable), travelersCount, totalPrice,
currency, depositPaid, balanceDue, status
(pending/confirmed/paid/travelled/completed/cancelled), specialRequests, createdAt
- Traveler: id, bookingId, fullName, passportNumber, passportExpiry, nationality,
dateOfBirth, visaStatus, healthRequirements[], emergencyContact
- Guide: id, agencyId, name, languages, specialties, certifications, experienceYears, rating,
availability[], photoUrl, bio
- Visa: id, country, type (tourist/business/transit), requirements[], processingDays, fee,
documentsRequired[], applicationUrl, notes
- Insurance: id, provider, name, coverage, duration, priceFrom, currency, benefits[],
exclusions[]
- Review: id, agencyId, packageId (nullable), tourId (nullable), userId, rating, title, text,
photos[], verified (bool — verified traveler), createdAt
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

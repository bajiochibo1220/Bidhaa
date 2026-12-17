# Prompt 014 — - BOOKINGITEM: ID, BOOKINGID, SERVICEID, STAFFID, PRICE, DURATION

> Source prompt number: 13. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

(FOR MULTI-SERVICE BOOKINGS)
OBJECTIVE: Build the following bounded part of Service Admin - Shared Across Seven Categories from scratch, in the new
BidhaaLink monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 21–23.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- BookingItem: id, bookingId, serviceId, staffId, price, duration (for multi-service bookings)
- Customer: id, userId, businessId, name, email, phone, preferences (JSON: preferred
stylist, preferred time, allergies, etc.), bookingHistory[], loyaltyPoints, membershipId
(nullable), notes (internal), createdAt
- Review: id, serviceId, businessId, staffId (nullable), userId, rating, title, text, photos[],
verified (bool), helpfulCount, businessResponse, businessResponseAt, createdAt
- Promotion: id, businessId, type (discount/package/membership/seasonal), name,
description, discountValue, discountType, applicableServices[], startDate, endDate,
conditions, status
- Package: id, businessId, name, description, serviceIds[], sessionCount, price,
validityDays, status
- Membership: id, businessId, name, description, benefits[], monthlyPrice, annualPrice,
minimumCommitment, status
- ClientMembership: id, customerId, membershipId, startDate, endDate, status,
autoRenew
- GiftVoucher: id, businessId, code, value, balance, purchaserId, recipientId, expiresAt,
status
- Tip: id, bookingId, customerId, staffId, amount, currency, createdAt
- NoShow: id, bookingId, customerId, reason (nullable), recordedAt
- ClientNote: id, customerId, businessId, staffId (nullable), note, isPrivate (bool), createdAt
- CategoryConfig (per category):
- id, categoryId (beauty/food/home-improvement/hardware/sports/professional/media)

- serviceFields (JSON: field name, type, required, options, validation)
- bookingFlow (JSON: steps, options)
- staffRoles (JSON: role definitions)
- compliance (JSON: requirements)
- filters (JSON: filter definitions)
- searchFacets (JSON: facet definitions)
- feedCardTemplate (JSON: card design)
- analyticsMetrics (JSON: category-specific metrics)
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

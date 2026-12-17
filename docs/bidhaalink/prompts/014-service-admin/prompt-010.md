# Prompt 010 — 4. CATEGORY-SPECIFIC STAFF MANAGEMENT (STYLISTS, TRAINERS,

> Source prompt number: 9. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

LAWYERS)
OBJECTIVE: Build the following bounded part of Service Admin - Shared Across Seven Categories from scratch, in the new
BidhaaLink monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 16–18.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
4. Category-specific staff management (stylists, trainers, lawyers)
5. Category-specific compliance (health, food safety, licensing)
6. Handoffs for large service businesses
7. Small mode (1 admin) vs Full mode (cascade)
8. Cross-category requirements (materials, insurance)
9. Recurring bookings (for ongoing services)
10. Packages and memberships (e.g., 10-session package, gym membership)

nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CATEGORY-SPECIFIC CONFIGURATIONS
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Each of the 7 categories has a configuration:
1. BEAUTY & PERSONAL CARE (salon, spa, barbershop, nails, makeup)
Extra service fields: serviceType (haircut/color/facial/massage/nails/makeup),
stylistRequired, productsUsed, beforeAfter, genderPreference, aftercareInstructions,
duration
Booking flow: service → stylist (or any) → date → time → add-ons → confirm
Staff: Stylists, Therapists, Nail Technicians (each with specializations + availability +
ratings)
Compliance: health/safety, sanitation, licensed practitioners
Special features: client photos (with consent), service history per client, preferred stylist
2. FOOD & DINING (restaurant, cafe, catering, cloud kitchen)
Extra service fields: menu (items + prices), cuisineType, tableCapacity, diningDuration,
dietaryOptions (vegan/gluten-free/halal), chef, alcoholAvailable, deliveryRadius, takeaway
Booking flow: date → time → party size → table preference → pre-order menu (optional) →
confirm
Staff: Chefs, Waiters, Hosts (usually not individually booked)
Compliance: food safety, health inspection, alcohol license, fire safety
Special features: table availability, menu management, pre-orders, delivery orders,
takeaway orders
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

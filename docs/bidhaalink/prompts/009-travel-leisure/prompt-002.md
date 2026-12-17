# Prompt 002 — HANDOFF TO AIRLINE'S OWN BOOKING SYSTEM

> Source prompt number: 2. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Travel and Leisure from scratch, in the new BidhaaLink monorepo. This is
a real implementation task, not a documentation rewrite. Original source pages: 2–3.

FEATURES AND EXACT REQUIREMENTS TO BUILD:
Handoff to airline's own booking system
•
No GDS migration
•
Direct reach to travelers
For Small Operators (guides, boutique tours, single-person agencies):
•
Rich public profile
•
AND full operational tools: itinerary builder, booking management, customer CRM,
payments
For the Ecosystem:
•
Every travel option in one place
•
Cross-category links (hotels, transport, insurance, events)
•
Verified reviews and trust
What Makes Travel Unique
1. Multi-leg, multi-service itineraries:
A travel package is a bundle: flight + hotel + transport + tours + meals. Multiple suppliers,
multiple days, one price.
2. Group bookings:
Family trips, corporate groups, student groups, tours. Group pricing, group management.
3. Complex bookings:
Flights have classes, baggage rules, cancellation policies. Hotels have room types. Tours
have availability. Custom itineraries require human design.
4. Visa and documentation:
Travel requires passports, visas, vaccinations, travel insurance. Visa requirements vary by
nationality and destination. The platform links to visa services, and provides guidance.
5. Seasonal and dynamic pricing:
Peak season, off-season, holidays. Prices vary dramatically.
6. High-trust, high-value:
A traveler is often spending significant money on a once-in-a-lifetime trip. Trust, verified
reviews, and transparency are critical.
7. Destination discovery:
Travelers explore destinations before choosing. The platform provides destination pages
with attractions, best season, costs.
8. Multi-currency:
Travelers pay in different currencies. Prices are often quoted in USD but paid in local
currency.
9. Coordination with many suppliers:
A single package may involve airline + hotel + transport + guide + activities. The platform
coordinates via cross-category links.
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

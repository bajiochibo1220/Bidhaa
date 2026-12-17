# Prompt 009 — VISION & MISSION

> Source prompt number: 8. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Service Admin - Shared Across Seven Categories from scratch, in the new
BidhaaLink monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 15–16.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- This admin is REUSED. It lives in /admin-layouts/service, NOT in a single category folder.
- Each of the 7 categories will reference it via the Category Registry.
- Category-specific fields are DECLARATIVE (from config), not hardcoded.
- If you build it 7 times, you will fail the review.
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
VISION & MISSION
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
VISION:

Give every service business — from a one-person salon to a national gym chain — the
same powerful tools to offer services, manage availability, take bookings, and grow. One
admin. Seven categories. Category-specific fields injected automatically.
MISSION:
- Small businesses: register, post services, set availability, take bookings, done
- Large businesses: cascade with Service Managers, Location Managers, Staff Managers
- Category-specific fields (duration for salon, menu for restaurant, license for contractor)
- Category-specific booking flows (salon: stylist + service; restaurant: date + party size;
contractor: site visit + quote; gym: class + trainer)
- Category-specific staff management
- Category-specific compliance
- Handoffs for large service businesses (their own booking systems)
- Cross-category requirements (materials, equipment, insurance)
SERVICE ADMIN HAS NO SUB-TYPES (but adapts to 7 categories):
- Base schema (services, availability, bookings, customers)
- Injected category fields
- Injected category booking flows
- Injected category staff management
- Injected category compliance
FINANCE PRIVACY (universal):
- No Finance Admin ever created
- Finance private to Super Admin
UNIQUE PATTERNS:
1. Shared admin across 7 categories
2. Declarative category-specific fields
3. Category-specific booking flows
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

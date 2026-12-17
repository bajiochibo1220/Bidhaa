# Prompt 016 — - TOURS — SCHEDULED DEPARTURES, GUIDE ASSIGNMENT, SPOTS

> Source prompt number: 13. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Travel and Leisure from scratch, in the new BidhaaLink monorepo. This is
a real implementation task, not a documentation rewrite. Original source pages: 27–29.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- tours — scheduled departures, guide assignment, spots
- destinations — CRUD
- bookings — CRUD, payment tracking, traveler info
- travelers — traveler records
- guides — CRUD, availability
- visas — visa requirements per nationality + destination
- insurance — insurance products
- inquiries — customer inquiries
- reviews — respond
- announcements — post to feed
- events — post travel fairs
- jobs — post jobs (guides, etc.)
- requirements/templates — CRUD
- handoffs — manage handoffs for large agencies
- analytics — bookings, revenue, top packages
- settings

4. ITINERARY BUILDER (for small operators):
- Drag-drop day planning
- Add activities, meals, accommodation, transport per day
- Attach images, videos
- Save as package
- Duplicate for variations
- Preview as public would see it
5. CASCADING ADMIN:
- Super Admin creates Operations Manager, Tour Manager, Booking Manager, Customer
Service Manager, Visa Officer, Transport Coordinator, Accommodation Coordinator, Guide
Manager, Marketing Manager
- Each creates their own sub-admins
- Every role type has replicated layout
- No sideways visibility
6. FINANCE PRIVACY:
- Finance visible to Super Admin only
- No Finance Admin role
7. HANDOFF MANAGEMENT (for large agencies/airlines):
- Book a Flight → airline system
- Manage Booking → guest portal
- Check-In Online → check-in system
- Baggage Tracking → airline system
- Loyalty Program → loyalty system
- Flight Status → airline system
- Book a Tour → tour system
- Visa Application → visa system
- Travel Insurance → insurance system
- Each with title, description, URL, disclaimer, order, active
8. CONTENT COMPOSER:
- Destination showcases
- Package promotions
- Travel tips
- Customer stories
- Event announcements
9. PAYMENT TRACKING:
- Deposits received
- Balance due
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

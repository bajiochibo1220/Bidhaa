# Prompt 017 — - MERCHANDISE — CRUD

> Source prompt number: 14. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Events and Entertainment from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 29–31.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- merchandise — CRUD
- check-in — scan QR codes, real-time attendance
- reviews — respond
- inquiries — respond
- announcements — post to feed
- jobs — post jobs (staff, volunteers)
- requirements/templates — CRUD
- handoffs — manage handoffs for large organizers
- analytics — ticket sales, attendance, revenue
- settings
4. EVENT CREATION WORKFLOW:
- Basic info (name, type, dates, venue)
- Description, images, video
- Lineup (add performers)
- Agenda (for conferences)
- Ticket types (prices, quantities, sales windows)
- Sponsors (add sponsors, tiers)
- Requirements (attach templates)
- Live stream (enable/configure)
- Merchandise (add items)
- Publish
5. TICKET MANAGEMENT:
- View all sold tickets
- Refund requests
- Transfer tickets
- Guest list management
- Bulk QR generation
- Will-call list
6. CHECK-IN:
- QR scanner (mobile)
- Real-time attendance count
- Manual check-in (search by name)
- Anti-fraud (single-use validation)
- Multiple gates support
7. CASCADING ADMIN:
- Super Admin creates Event Manager, Production Manager, Box Office Manager,
Marketing Manager, Sponsor Relations Manager, Artist Relations Manager, Venue Manager,
Security Manager, Volunteer Coordinator

- Each creates their own sub-admins
- Every role type has replicated layout
- No sideways visibility
8. FINANCE PRIVACY:
- Finance visible to Super Admin only
- No Finance Admin role
9. HANDOFF MANAGEMENT (for large organizers):
- Buy Tickets → ticketing system
- Manage Tickets → guest portal
- Transfer Tickets → system
- Refund Request → system
- Check-In Online → system
- Live Stream → streaming platform
- Event Schedule → agenda system
- Merchandise → merchandise system
10. CONTENT COMPOSER:
- Event announcements
- Lineup reveals
- Behind-the-scenes
- Ticket sale alerts
- Event recaps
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

# Prompt 013 — REAL ESTATE ADMIN VIEW

> Source prompt number: 51. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

THE PROMPT

text
Prompt 50 (Real Estate Public View) is complete.
NOW BUILD: Real Estate Admin View.
GOES IN: /categories/real-estate/pages/admin
DELIVERABLES:
1. /real-estate/admin/layout.tsx — Role-aware
2. /real-estate/admin/dashboard — KPIs, charts, recent activity
3. Admin pages:
- properties — CRUD, images, virtual tours, mark status
- units — CRUD (for multi-unit properties)
- plots — CRUD
- listings — manage listings, expiration
- viewings — manage scheduled viewings
- leases — create, manage
- tenants — manage tenant records
- rent-collection — invoices, payments, reminders
- maintenance — requests, assignments
- agents — manage agents
- reviews — respond
- inquiries — respond
- announcements — post to feed
- requirements/templates — CRUD
- handoffs — manage handoffs for large agencies
- analytics — listing performance
- settings
4. ACTIVE/TAKEN MANAGEMENT:
- Mark property Available / Taken / Reserved / Sold
- Auto-move to Taken group
- Reactivate
- Bulk actions
5. CASCADING ADMIN:
- Super Admin creates Sales Manager, Rentals Manager, Property Manager, Agents
- Each sees only their scope
- Every role type has replicated layout
- No sideways visibility
6. FINANCE PRIVACY:
- Finance visible to Super Admin only
- No Finance Admin role
7. HANDOFF MANAGEMENT:
- Property Management Portal
- Tenant Portal
- Owner Portal
- Rent Payment Portal
- Maintenance Requests
- Document Repository
8. CONTENT COMPOSER:
- New listing announcements
- Price drops
- Open houses
- Market updates
- Property tours
- Success stories
TESTS:
- Integration: create property → appears on public
- Integration: mark taken → moves to Taken group
- Integration: create viewing → agent notified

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

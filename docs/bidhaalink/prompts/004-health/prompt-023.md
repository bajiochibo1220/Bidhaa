# Prompt 023 — TEXT

> Source prompt number: 20. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Health from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 41–43.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
text
Prompt 35 (Health Public View) is complete.
NOW BUILD: Health Admin View.
GOES IN: /categories/health/pages/admin
PURPOSE: Visibility admin for large hospitals + light operations for small clinics. Role-
aware. Cascading hierarchy. No Finance Admin.
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
DELIVERABLES
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
1. /health/admin/layout.tsx — Role-aware admin shell
- Detects role (Super Admin, Dept Admin, Provider, Nurse, Staff)
- Renders sidebar (desktop) + bottom nav (phone)
- Top bar with facility switcher
2. /health/admin/dashboard — Super Admin dashboard
- KPIs: Profile views, Inquiries, Appointments booked, Handoff clicks, Reviews
- Charts: profile performance, handoff analytics
- Recent activity
- Quick action grid
3. VISIBILITY admin pages (for large hospitals):
- profile — public profile content (logo, cover, vision, mission, about, history)

- departments — CRUD with replication
- providers — public provider bios (opt-in)
- services — CRUD with requirements
- technologies — CRUD with requirements
- reviews — respond to reviews
- inquiries — respond to user messages
- announcements — post announcements to feed
- events — post health camps
- jobs — post jobs
- warnings — post health warnings
- requirements/templates — CRUD requirement templates
- handoffs — manage handoff links
- analytics — profile performance
- settings — facility settings
4. LIGHT OPERATIONS pages (for small clinics):
- appointments — calendar, CRUD
- patients — basic list
- records — basic records
- prescriptions — basic
- payments — basic
5. CASCADING ADMIN ENGINE:
- Super Admin creates top-level admins
- Department Admin creates Providers, Nurses (replicated layouts)
- Each role type has ONE dashboard layout (from role-types registry)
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

# Prompt 018 — - SENIOR SECONDARY DASHBOARD

> Source prompt number: 15. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Education and Training from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 27–29.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Senior Secondary dashboard
- TVET dashboard
- Polytechnic dashboard
- Vocational dashboard
- College dashboard
- University dashboard (with full cascade)
- Postgraduate dashboard
- Online/Bootcamp dashboard
- Lifelong Learning dashboard
- Special Needs dashboard
- International School dashboard
3. VISIBILITY ADMIN PAGES (per sub-type)
- profile — public profile content
- leadership — current + past leadership
- student-leadership — records (secondary) or profiles (higher)
- schools/departments — CRUD with replication
- courses/programmes — CRUD with requirements
- units — CRUD with materials
- lecturers — public bios (opt-in)
- admissions — public admissions info
- fees — public fee structure
- facilities — photos, virtual tour
- hostels — CRUD
- health-services — CRUD
- sports — teams, coaches, captains (records for secondary; admins for higher)
- clubs — patrons, chairs
- religious-communities — patrons, leaders
- entertainment — events, history
- alumni — directory, mentorship
- achievements — academic, sports, arts
- news-events — announcements, articles
- graduations — by year
- history — founding story, timeline
- exam-rules — regulations
- codes-of-conduct — student, staff
- jobs — post jobs
- attachments — post attachments
- internships — post internships
- scholarships — post scholarships
- requirements/templates — CRUD
- handoffs — manage handoff links
- analytics — profile performance
- settings — institution settings
4. LIGHT OPERATIONS pages (for small training centres)
- admissions — applications
- students — basic list (small centres)
- fees — basic collection
- scheduling — classes, timetables
- analytics
5. CASCADING ADMIN ENGINE
- Super Admin creates ONLY top-level admins (from role-types registry)
- Each top-level admin creates their own sub-admins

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

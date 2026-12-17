# Prompt 020 — 13. TESTS

> Source prompt number: 17. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Education and Training from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 31–33.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Schedule events
- Take attendance
- Upload photos, videos
- Communicate with members
- Report to staff patron
13. TESTS
- Integration: Headteacher creates 23 top-level admins → each creates their own
- Integration: VC creates 10 top-level admins → cascades 6 levels
- Integration: try to create student admin at secondary → blocked
- Integration: try to create Finance Admin → blocked
- Integration: try to create student admin at university → allowed
- E2E: full flow from Principal creating admins to teacher uploading materials
- E2E: Student President (higher) posts announcement
CONFIRMATION:
Report files, pages, tests, KPIs, screenshots.
EXPECTED LAYOUT
Desktop — Secondary School Principal Dashboard:
text
School · Dashboard
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Students: 1,245
Staff: 45
Forms: 4

Fees: 12M collected
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Quick Actions:
[Students][Staff][Timetable][Fees]
[Analytics][Announcements][Jobs]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Enrollment (30 days): [Chart]
Fees collected (30 days): [Chart]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Recent Activity:
• Form 4 East teacher uploaded material
• New fee payment: Jane D. KES 45,000
• CU Patron created new CU leader
Desktop — University VC Dashboard:
text
UoN · Dashboard
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Students: 45k
Staff: 1.2k
Schools: 10
Programs: 250
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Quick Actions:
[Profile][Schools][Programs][Handoffs]
[Analytics][Announcements][Jobs]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Handoff Analytics:
Student Portal: 12,450 clicks
E-Learning: 8,200 clicks
Fee Payment: 4,300 clicks
Results Portal: 3,200 clicks
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Recent Activity:
• Dean, Business approved BCom intake
• Student President posted announcement
Phone — Teacher Dashboard:
text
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

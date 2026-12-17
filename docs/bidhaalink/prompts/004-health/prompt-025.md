# Prompt 025 — CONFIRMATION

> Source prompt number: 22. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Health from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 45–48.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Integration: Provider prescribes (small clinic) → requirements pushed to patient
- Integration: Handoff added → appears on profile
- E2E: full flow from Super Admin creating admins to provider consultation
- E2E: Finance privacy enforced
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CONFIRMATION
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Report:
1. All admin pages built
2. Cascading works
3. Handoff management works
4. Finance privacy enforced
5. Content composer works
6. Tests pass
7. Screenshots on phone + desktop
EXPECTED LAYOUT
Desktop — Health Admin Dashboard:
text
Aga Khan Hospital
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Profile Views: 45,234 ↑15%
Inquiries: 234 (23 pending)
Appointments: 156
Handoff Clicks: 892
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Quick Actions:
[Profile][Departments][Providers]
[Services][Handoffs][Analytics]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Handoff Analytics:
Patient Portal: 456 clicks
Book Appointment: 234 clicks
Lab Results: 120 clicks
Telehealth: 82 clicks
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Recent Activity:
• New inquiry from Jane D.
• New review posted (4.8H)
• Department added: Oncology
Desktop — Department Admin Dashboard (Cardiology):
text
Aga Khan · Cardiology
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Dr. Jane Smith · Head of Dept
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Today's KPIs:
[28 Appointments] [5 New Patients]
[2 Pending Reviews] [1 Alert]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Quick Actions:
[Patients][Appointments][Messages]
[Providers][Services]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn

Today's Schedule:
09:00 Jane D. – Consultation
10:00 John S. – Follow-up
11:30 Amy W. – Procedure
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Recent Activity:
• New review (5H) from Grace W.
• Lab result ready for John S.
Desktop — Handoff Management:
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

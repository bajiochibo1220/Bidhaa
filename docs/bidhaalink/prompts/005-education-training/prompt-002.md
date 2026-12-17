# Prompt 002 — RICH PUBLIC PROFILE: COURSES, PROGRAMMES, SCHOOLS, HISTORY,

> Source prompt number: 2. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

GRADUATIONS, ALUMNI
OBJECTIVE: Build the following bounded part of Education and Training from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 2–4.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Rich public profile: courses, programmes, schools, history, graduations, alumni
•
Handoff links to their own systems (Student Portal, E-Learning, Fee Payment,
Results)
•
No SIS migration
•
Manage visibility via cascade
For Small Training Centres:
•
Same rich profile
•
AND operational tools: admissions, basic records, fees, scheduling
For Employers:
•
Post jobs, attachments, internships
•
Match candidates via Matching Engine
For Alumni:
•
Give back, mentor, hire
The Student Admin Rules (Enforced Automatically)
Institution Level
Student Admins Allowed?
Primary
No (records only)
Junior Secondary
No (records only)
Senior Secondary
No (records only)
TVET
Yes
Polytechnic
Yes
Vocational Training Centre
Yes
College
Yes
University
Yes
Postgraduate
Yes
Online / Bootcamp
Yes
Primary/Secondary: Students are records, not accounts. Student leaders (Head Boy,
Head Girl, Class Prefects, Sports Captains, CU Chairman) are displayed on the public
profile with pictures and names — but they are records, not accounts.
Higher Learning: Students have full accounts. They can be admins (team captains, club
chairs, religious leaders, student council).
The system blocks student admin creation at Primary/Secondary level.
The Cascading Admin Hierarchy
Super Admin creates ONLY top-level admins (8–25). Each cascades. Visibility inherited

downward. No sideways. Super Admin sees everything.
University Cascade (Example)
Super Admin: VC creates ONLY 10:
•
DVC Academics, DVC Admin & Finance, DVC Research, DVC Students Affairs,
Registrar, Director of ICT, Director of QA, Director of International Relations, Director
of Partnerships, Director of Innovation
DVC Academics creates Deans → Deans create Chairs → Chairs create Programme
Admins → Programme Admins create Course Admins → Course Admins create Unit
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

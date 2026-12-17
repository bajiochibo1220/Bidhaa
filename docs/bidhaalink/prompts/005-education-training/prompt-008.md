# Prompt 008 — 3. REGISTER EDUCATION WITH CATEGORY REGISTRY

> Source prompt number: 7. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Education and Training from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 11–12.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- HandoffLink (education-specific): Student Portal, E-Learning, Library, Exam Portal, Fee

Payment, Results, Hostel Booking, Transcript, Alumni, Email
- RequirementTemplate (education): textbooks, lab coats, calculators, laptops (4GB RAM
Lenovo), uniforms, hostel items, insurance, etc.
- Review (education): institution reviews, lecturer reviews, course reviews
3. REGISTER EDUCATION WITH CATEGORY REGISTRY
registry.registerCategory({
name: "Education & Training",
slug: "education",
icon: " ",
hasSubTypes: true,
subTypes: [
"primary", "junior-secondary", "senior-secondary",
"tvet", "polytechnic", "vocational", "college",
"university", "postgraduate", "online-bootcamp",
"lifelong-learning", "special-needs", "international"
],
roleTypes: {
"primary": ["Super Admin (Headteacher)", "Deputy Headteacher", "HOD", "Grade
President", "Class Teacher", "Boarding Master", "Sports Master", "Librarian", "Finance
Officer (view-only)", "Nurse", "Security", "CU Patron", "Muslim Patron", "Guidance"],
"secondary": ["Super Admin (Principal)", "Deputy Principal", "HOD", "Form President",
"Class Teacher", "Boarding Master", "Sports Master", "Librarian", "Finance Officer (view-
only)", "Nurse", "Security", "CU Patron", "Muslim Patron", "SDA Patron", "Catholic Patron",
"Guidance", "PTA Chair"],
"university": ["Super Admin (VC)", "DVC Academics", "DVC Admin & Finance", "DVC
Research", "DVC Students Affairs", "Registrar", "Director of ICT", "Director of QA", "Director
of International Relations", "Director of Partnerships", "Director of Innovation", "Dean",
"Chair", "Programme Admin", "Course Admin", "Unit Admin (Lecturer)", "HOD", "Sports
Director", "Coach", "Football Captain (STUDENT ADMIN)", "CU Patron", "CU Chairman
(STUDENT ADMIN)", "Muslim Patron", "Student President (STUDENT ADMIN)"],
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

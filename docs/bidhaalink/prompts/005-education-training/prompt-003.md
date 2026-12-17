# Prompt 003 — ADMINS (LECTURERS)

> Source prompt number: 3. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Education and Training from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 4–6.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Admins (Lecturers)
DVC Students Affairs creates Dean of Students → Sports Director → Coach → Football
Captain (STUDENT ADMIN ); CU Patron → CU Chairman (STUDENT ADMIN ); etc.
VC sees everything but does nothing.
Secondary School Cascade
Principal creates 23 top-level admins:
•
Deputy Principal, 6 HODs, 4 Form Presidents, Boarding Master, Sports Master,
Librarian, Finance Officer, Nurse, Security, CU Patron, Muslim Patron, SDA Patron,
Catholic Patron, Guidance, PTA Chair
Each cascades their own sub-admins. No student admins.
The Scholarship Ad Flow (Killer UX)
1. Scholarship ad appears on TikTok/Facebook
2. User clicks
3. Lands on platform's scholarship profile
4. Sees the scholarship + the full institution profile
5. Explores departments, courses (masters, PhD), graduation history, hostels, pools,
alumni
6. Trusts the institution
7. Taps "Apply Now" → handoff to institution's own application system
8. Applies
Education Requirements Link to Businesses
Every course has requirements. Each requirement links to businesses:
•
4GB RAM Lenovo laptop → Technology

•
8GB flash drive → Technology
•
Scientific calculator → Stationery
•
Lab coat → Clothing
•
Textbook → Books
•
Hostel bedding → Furniture
•
Toiletries → Beauty
•
Student insurance → FinTech
•
Transport pass → Automotive
•
Gym membership → Sports
The 9 Education Content Types for Feed
•
CourseAnnouncement
•
InstitutionNews
•
StudentAchievement
•
GraduationAnnouncement
•
ScholarshipAnnouncement
•
EventAnnouncement
•
CoursePromotion
•
AttachmentAnnouncement
•
JobAnnouncement
The AI Features (Education-Specific)
•
AI Career Advisor — grades → top 10 courses with cut-off, fees, market demand,
salary, alumni outcomes, scholarships
•
AI Attachment Finder
•
AI Scholarship Matcher
•
AI Job Matcher
•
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

# Prompt 013 — WHAT IT CONTAINS

> Source prompt number: 13. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 18–19.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Save anything. Organise by category. One-tap access forever.
Why It Matters
A user uses 5 banks, 3 universities, 2 hospitals, 1 e-learning platform, 1 fee portal. Every
time they need one, they find it, open it, log in. Favourites solves this. Everything they use
often, one tap away.
What It Contains
•
Favourite — user_id, entity_type, entity_id, category, custom_label, order, notes
•
FavouriteFolder — custom folders
What Can Be Favourited
Institutions, businesses, providers, courses, scholarships, products, services, events, jobs,
locations.
UI
Grouped by category (Banks, Universities, Hospitals, Salons, etc.). Search within. Reorder.
Custom folders. Notes. One-tap handoff to institution's system.
The Killer
Once a user saves favourites, they don't leave the platform. Favourites becomes their
home base.

3.20 Handoffs — The One Bridge (NEW)
What It Is
Bridges to institutions' own systems. Labelled. Disclaimed. Logged. Return-to-context.
Why It Matters
Large institutions have their own systems. Banks have core banking. Hospitals have HMS.
Universities have SIS. The platform does not duplicate them. It bridges to them.
What It Contains
•
HandoffLink — institution_id, title, description, icon, url, category,
disclaimer_required, opened_in_new_tab, active, order
•
HandoffClick — logging
Handoff Types
•
Universities: Student Portal, E-Learning, Library, Exam Portal, Fee Payment,
Results, Hostel Booking, Transcript, Alumni, Email
•
Hospitals: Patient Portal, Book Appointment, Lab Results, Insurance Claims,
Telehealth, Health Records, Prescription Refill
•
Banks: Online Banking, Mobile Banking, Register, Loan Application, Card
Application, Report Lost Card, Branch Locator, ATM Locator
•
Hotels: Book Room, Manage Booking, Check-In, Loyalty, Restaurant, Spa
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

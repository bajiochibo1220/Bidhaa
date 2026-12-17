# Prompt 014 — - STICKY: APPLY + GET FULL QUOTE

> Source prompt number: 12. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Education and Training from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 20–22.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Sticky: Apply + Get Full Quote
- Anchor window
5. /education/unit/[id] — Unit detail
- Unit name, code, lecturer, credit hours, description, learning outcomes, syllabus
- Materials (uploaded by lecturer): books, notes, slides, videos, past papers, assignments,
quizzes
- Schedule, assessment structure
6. /education/lecturer/[id] — Lecturer profile
- Avatar, name, title, verified, rating

- Bio, qualifications, publications, awards
- Units taught, videos, reviews, office hours
7. /education/scholarship/[id] — Scholarship detail (KILLER FLOW)
- Scholarship info (coverage, eligibility, deadline)
- Provider institution full profile preview
- Departments, courses (masters, PhD), graduations, hostels, alumni
- Apply Now → handoff to institution's application system
8. /education/attachment/[id] — Attachment detail
9. /education/job/[id] — Job detail
10. /education/event/[id] — Event detail
11. /education/graduation/[id] — Graduation detail
12. /education/sport/[id] — Sport team page
13. /education/club/[id] — Club page
14. /education/religious/[id] — Religious community page
15. /education/alumni — Alumni page
16. /education/jobs — Jobs board
17. /education/scholarships — Scholarships board
18. /education/attachments — Attachments board
19. /education/my-applications — Application tracking
20. /education/favourites — Favourited institutions, courses, scholarships
STUDENT LEADERSHIP DISPLAY RULES:
- Secondary/Primary: Records only (pictures + names)
- Higher Learning: Full profiles with videos, manifestos, admin dashboards
LINK WEB COMPONENTS:
Same as Health + <RelatedCourses/>, <SimilarCourses/>, <RelatedInstitutions/>,
<RelatedScholarships/>, <RelatedJobs/>, <RelatedAttachments/>
ICONS: Universal + words for education concepts
TESTS:
- Integration: each page loads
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

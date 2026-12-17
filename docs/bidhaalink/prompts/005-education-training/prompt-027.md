# Prompt 027 — - AI CAREER ADVISOR (FLAGSHIP)

> Source prompt number: 22. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Education and Training from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 43–45.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- AI Career Advisor (flagship)
- AI Attachment Finder
- AI Scholarship Matcher
- AI Job Matcher
- AI Course Tutor (guardrail: no assignments)
- AI Study Planner
- AI Institution Finder (for parents)
- AI Performance Analyzer (for teachers)
- AI Content Generator (for teachers)
2. AI CAREER ADVISOR (deep)
Flow:
- Student enters KCSE grades per subject
- Enters subjects taken, interests, career goals, location preference, budget, willingness
to relocate
- AI analyzes:
- Matches grades to cluster points across all courses
- Filters courses the student qualifies for
- Filters courses the student almost qualifies for
- Market demand per course
- Salary ranges
- Employment rates
- Future trends
- Fees per institution
- Hostel conditions
- Scholarships available
- Bursaries available
- HELB eligibility
- AI produces top 10 recommendations with:
- Course name
- Institution
- Why it's a good fit
- Fees
- Cluster points
- Market demand
- Salary range
- Alumni outcomes
- Employer connections
- Location and hostel info
- Career path
- Alternative pathways
- Student selects → guides to apply
3. AI ATTACHMENT FINDER
- Knows student's course, year, location, skills
- Searches institution attachments, partner employers, alumni-posted, external
- Returns matches with match score, distance, employer
- Student applies with one tap
4. AI SCHOLARSHIP MATCHER
- Matches student profile to scholarships
- Checks eligibility
- Suggests applications
- Tracks deadlines
- Notifies on new scholarships
5. AI JOB MATCHER

- Matches profile to jobs
- Filters by course, year, skills, location
- Suggests applications
- Helps with CV, cover letter, interview prep
6. AI COURSE TUTOR (with guardrails)
- Answers questions about course content
- Explains concepts
- Recommends resources
- Prepares for exams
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

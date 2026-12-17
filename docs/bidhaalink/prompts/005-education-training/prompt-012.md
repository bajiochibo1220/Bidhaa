# Prompt 012 — DELIVERABLES:

> Source prompt number: 10. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Education and Training from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 17–19.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
PURPOSE: All public-facing Education pages. Uses kernel + feed + favourites + handoffs +
aggregation.
DELIVERABLES:
1. /education — Education landing page
- Search bar: "Search schools, courses, scholarships, or jobs"
- Quick filter chips: Near me | Public | Private | Boarding | Day | Scholarships | Free
- Featured institutions rail
- Free courses / free services rail
- Scholarships rail
- Career fairs rail
- Top-rated institutions rail
- Articles grid
- Jobs rail

- My Requirements (active course requirements with quick links)
- Recommended for you (AI)
- Footer
2. /education/search — Education search
- Filters: distance, fees, performance, boarding/day, gender, facilities, clubs, sports,
religious communities, scholarships, cut-off points, duration, mode, language, institution
type, sub-type
- Natural language: "universities in Nairobi with computer science"
- AI search
- Voice search
3. /education/institution/[id] — Institution profile (25 tabs)
Header: logo, cover, name, type, level, curriculum, verification, rating, distance
Quick actions: Apply, Call, Message, Directions, Save to Favourites
Tabs:
1. About — vision, mission, values, history, motto, anthem, colors, flag, coat of arms,
prayer, counts, accreditations, affiliations, awards, milestones, external links
2. Leadership — VC/Principal/Head Teacher welcome video + message + bio, DVCs,
School Heads, Department Heads, Registrar, Directors, Board/Council
3. Student Leadership — Head Boy, Head Girl (secondary — RECORDS), Student
President (higher — PROFILES)
4. Schools/Faculties/Departments — links
5. Courses — all courses
6. Admissions — requirements, process, deadlines, cut-off points, application form
7. Fees — structure, methods, schedule, financial aid, fees calculator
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

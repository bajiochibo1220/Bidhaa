# Prompt 031 — ATTACHMENT MATCH: ≥ 70%

> Source prompt number: 26. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Education and Training from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 53–55.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Attachment match: ≥ 70%
•
Scholarship match: ≥ 85%
•
Job match: ≥ 85%
•
Course Tutor accuracy: ≥ 90%
•
Course Tutor assignment refusal: 100%
•
Quote accuracy: 100%
•
Cross-category items per quote: ≥ 50%
•
Notification open rate: ≥ 40%
EDUCATION COMPLETE
After Phase 4, Education is fully built:
•
Prompt 39: Vision & Mapping (13 sub-types, data models, kernel integration, seed
data)
•
Prompt 40: Public View (all public pages, requirements, anchor, quote, favourites,
handoffs, student leadership display)
•
Prompt 41: Admin View (cascading hierarchy per sub-type, no Finance Admin,
student admin rules enforced)
•
Prompt 42: Feed Integration (9 content types, moderation rules, notifications,
scholarship ad flow)
•
Prompt 43: AI & Matching (Career Advisor, Attachment Finder, Scholarship Matcher,
Job Matcher, Course Tutor, Study Planner, Institution Finder, cross-category links)
Education is now a complete sub-typed category with all 13 sub-types.
WHAT COMES NEXT
Phase 5 — Remaining Categories:
1. Agriculture & Farming (5 prompts) — unique admin with external system links +
cooperatives
2. Real Estate (4 prompts) — unique admin with Active/Taken status
3. Hospitality (4 prompts) — unique admin with rooms and bookings
4. Travel (4 prompts) — unique admin with packages and itineraries
5. Events & Entertainment (4 prompts) — unique admin with ticketing
6. FinTech (5 prompts) — sub-typed admin (12 sub-types)
7. Automotive & Transport (4 prompts) — unique admin with fleet
8. Retail Admin (4 prompts) — shared by 8 categories
9. Service Admin (4 prompts) — shared by 7 categories
10. Final Polish (1 prompt)
Total remaining: ~40 prompts.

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

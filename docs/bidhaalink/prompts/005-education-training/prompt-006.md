# Prompt 006 — LEADERS DISPLAYED WITH PICTURES AND NAMES.

> Source prompt number: 5. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Education and Training from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 8–10.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
leaders displayed with pictures and names.
- TVET/Polytechnic/Vocational/College/University/Postgraduate/Online: Students are
ACCOUNTS. Can be admins (team captains, club chairs, religious leaders, student
council).
FINANCE PRIVACY (universal):
- No Finance Admin is ever created
- Finance is private to Super Admin
- Optional read-only views granted per permission (not role)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
DELIVERABLES
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
1. FOLDER STRUCTURE

Create /categories/education/ with:
- /models
- /services
- /api
- /components
- /pages/public
- /pages/admin
- /hooks
- /types
- /constants
- /content-types
- /feed-integration
- /ai-integration
- /matching-integration
- /sub-types (13 sub-folders: /primary, /junior-secondary, /senior-secondary, /tvet,
/polytechnic, /vocational, /college, /university, /postgraduate, /online-bootcamp, /lifelong-
learning, /special-needs, /international)
- /role-types
- /replication
- /handoffs
- /finance (private)
2. PRISMA MODELS
Core:
- Institution: id, name, type (public/private/faith-based/NGO/international), subType,
curriculum, vision, mission, values, about, history, motto, anthem, colors, locationId,
contact, hours, languages, logo, cover, gallery, verified, accreditationBadges[], founded,
studentCount, staffCount, alumniCount, campusCount
- School: id, institutionId, name, description, deanId
- Department: id, schoolId, name, description, chairId
- Programme: id, departmentId, name, level
- Course: id, programmeId, name, code, level, duration, mode, description, whyItMatters,
careerOutcomes, marketDemand, salaryRange, entryRequirements, clusterPoints,
cutOffPoints, feesPerSemester, scholarshipOpportunities, bursaryOpportunities,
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

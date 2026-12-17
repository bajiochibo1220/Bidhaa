# Prompt 003 — PRINCIPLE 8 — CONSENT-FIRST, ALWAYS

> Source prompt number: 3. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 3–4.

FEATURES AND EXACT REQUIREMENTS TO BUILD:
Principle 8 — Consent-First, Always
Every kernel component respects user consent. Data is never shared without consent.
Every consent is granular, revocable, audited.
Principle 9 — Accessibility-First
Every kernel component works on the oldest phone, the worst network, the least educated
user. Multilingual, low-bandwidth, voice-enabled, offline-capable.
Principle 10 — Performance
Every kernel component has performance budgets. Response times are measured.
Optimization is continuous.
PART 3 — THE 22 KERNEL COMPONENTS (DEEP DESCRIPTION)
3.1 Identity — The One Account
What It Is
Identity is the foundation of everything. Every user — customer, business owner, student,
patient, provider, parent, alumnus, staff, admin — has one account. They register once.
They use the same account everywhere.
Why It Matters
Without identity:
•
A user has a patient account at Aga Khan, another at Nairobi Hospital, another at
KNH
•
They have a student account at UoN, another at Strathmore
•
They have 5 bank accounts across 5 banks
•
They have 20 separate logins for 20 categories
This is the fragmentation that breaks everything.
With identity:
•
One account across all 20 categories
•
One platform ID
•
One profile
•
Multiple roles (patient, student, customer, provider, business owner, parent,
alumnus)
•
Role switcher re-renders context
What It Contains
•
User — platform ID (UUID, permanent), name, email, phone, password, DOB,
gender, language, avatar
•
UserProfile — bio, interests, preferences, location
•
UserRole — role per category (customer, business_owner, admin, provider, parent,
alumnus, staff, student)
•
UserSession — devices, sessions, revoke
•
UserMFA — TOTP, SMS, email
•
UserFamily — linked family members, guardians
Auth Flows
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

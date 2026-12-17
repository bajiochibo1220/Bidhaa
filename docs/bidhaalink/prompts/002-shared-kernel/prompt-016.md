# Prompt 016 — 1. USER ASKS "CHEST PAIN" → AI CHATBOT DETECTS EMERGENCY

> Source prompt number: 16. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 22–24.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
1. User asks "chest pain" → AI Chatbot detects emergency
2. AI shows SOS → user taps
3. Location captures GPS
4. Matching Engine finds nearest ERs
5. Notifications alerts emergency contacts
6. Audit Log logs the emergency
7. Consent records emergency break-glass
PART 5 — HOW CATEGORIES USE THE KERNEL
Every category follows the same pattern:
1. Register with the Category Registry — declare category, sub-types, role types,
content types, requirement templates
2. Extend the kernel — add category-specific data models
3. Use kernel services — identity, consent, wallet, inbox, notifications, calendar,
search, location, media, design, navigation, icons, AI, matching, anchor, quote,
audit, recommendation, favourites, handoffs, aggregation
4. Never duplicate — categories never rebuild kernel components
5. Never import from other categories — all cross-category communication goes
through kernel services
Example — Health category:
•
Registers with Category Registry (no sub-types, 15 role types)
•
Adds Facility, Department, Provider, Service, Technology models
•
Uses Identity, Consent, Wallet, Inbox, Notifications, Calendar, Search, Location,
Media, Design, Navigation, Icons, AI, Matching, Anchor, Quote, Audit,
Recommendation, Favourites, Handoffs, Aggregation
•
Never duplicates any kernel component
•
Never imports from Education, Agriculture, etc.
Example — Education category:
•
Registers with Category Registry (13 sub-types, role types per sub-type)
•
Adds Institution, School, Department, Programme, Course, Unit models

•
Uses the same kernel components
•
Never duplicates
PART 6 — WHAT THE KERNEL ENABLES
For Users
•
One account across all 20 categories
•
One wallet for all payments
•
One inbox for all messages
•
One calendar for all events
•
One AI for all questions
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

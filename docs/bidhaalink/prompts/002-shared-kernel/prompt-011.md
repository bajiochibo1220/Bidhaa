# Prompt 011 — THE "300 JOBS" PATTERN

> Source prompt number: 11. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 14–16.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Produce → Buyer
•
Buyer → Produce
•
Attachment → Student
The "300 Jobs" Pattern
User registers with skills. Every time a job is posted, matching engine scans. Matched users
notified: "You qualify for 12 jobs." User taps → sees list → applies.
3.15 Anchor Window — The One Persistent Context
What It Is
A persistent context holder. Desktop: sticky right rail. Phone: floating pill → sheet.

Why It Matters
When a user explores requirements, businesses, or content, they should never lose their
place.
What It Contains
•
Anchor — user_id, source_type, source_id, source_title, context, requirements,
quotes, exploration_history
What It Does
•
Holds the source (course, service, prescription)
•
Holds the requirements
•
Inline links to businesses: "[Category] (N) businesses →"
•
Progress tracking
•
Quote builder
•
Persists across navigation
Example
A patient on a coronary angiography page sees requirements: fasting, insurance, blood
tests, ECG, transport, companion, clothing, medications after, rest, diet, follow-up,
medical equipment, physiotherapy.
Each requirement has a link: "[Category] (N) businesses →"
The patient clicks "Medications (56)" → sees pharmacies in the main area → explores one →
returns to requirements. Anchor stays visible.
3.16 Quote Engine — The One Bundler
What It Is
Bundles all requirements + service fee into one quote, one payment, one confirmation.
Why It Matters
A patient needs coronary angiography (KES 120,000) + BP monitor (KES 4,500) + wheelchair
(KES 12,000) + medications (KES 2,000) + transport (KES 3,000) + insurance (-KES 100,000).
Without bundling, 6 separate payments. With bundling, one quote, one checkout.
What It Contains
•
Quote — user_id, source_type, source_id, items, subtotals, service_fee,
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

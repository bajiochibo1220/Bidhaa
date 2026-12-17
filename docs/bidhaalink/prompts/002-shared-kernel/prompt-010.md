# Prompt 010 — CHAT — USER_ID, CONTEXT_CATEGORY, CONTEXT_ENTITY, CREATED_AT

> Source prompt number: 10. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 13–14.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Chat — user_id, context_category, context_entity, created_at
•
ChatMessage — role, content, attachments, metadata
Capabilities
•
Health: symptom check, find facility, book, explain terms, emergency detection
•
Education: Career Advisor, Attachment Finder, Scholarship Matcher, Course Tutor
•
Agriculture: AI Agronomist, weather query, market price query
•
Commerce: find product, compare, build quote
•
Cross-category: navigate, translate, summarize, recommend
•
Emergency: SOS + nearest ER + offer call
Guardrails
No diagnosis. No prescription. No legal advice. No financial advice. Always recommend
professional consultation. Refuse harmful. Cite sources. Emergency routing.
Placement
Floating button bottom-right. Expandable to full-screen (phone) or right panel (desktop).
Persists across navigation.
3.14 Matching Engine — The One Intelligence
What It Is
Extract, Match, Rank, Notify. The intelligence layer that connects needs to solutions.
Why It Matters
A user needs "4GB RAM Lenovo laptop." A job is posted for a cardiologist. A farmer lists
500kg tomatoes. A scholarship is posted for female engineers. The matching engine finds

matches, ranks them, notifies users.
What It Does
Extract: Pulls keywords, entities, attributes, intent, location, timing, quantity, budget from
any text.
Match: Compares against all entities across all categories. Exact, partial, semantic,
category, capability, skill, credential, location, price, availability.
Rank: By relevance, distance, rating, price, availability, response time, reliability,
verification, trust, user preference. Transparent.
Notify: Proactively alerts users when matches appear.
Bidirectional
•
Requirement → Supplier
•
Supplier → Requirement
•
Job → Candidate
•
Candidate → Job
•
Scholarship → Student
•
Student → Scholarship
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

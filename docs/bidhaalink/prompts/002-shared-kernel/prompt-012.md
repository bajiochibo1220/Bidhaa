# Prompt 012 — WHAT IT DOES

> Source prompt number: 12. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 16–18.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
transport_estimate, insurance_coverage, tax, total, payment_options, status
•
QuoteShare — shared links
What It Does
•
Reads anchor context
•
Finds best-priced/best-rated businesses per requirement
•
Calculates subtotals
•
Adds service fee + transport + insurance + tax
•
Produces final quote
•
Supports adjustments (swap, remove, add)
•
One checkout
•
Auto-creates orders
•
Auto-schedules deliveries
•
Auto-books appointments
3.17 Audit Log — The One Log
What It Is
One immutable log across all categories.
Why It Matters
Trust requires accountability. Every action must be logged. Every access must be
auditable.
What It Contains
•
AuditLog — actor_id, actor_type, action, entity_type, entity_id, category, changes,
ip, device, user_agent, metadata, timestamp
•
Immutable (append-only, no updates, no deletes)
Logged Events
Auth, consent, data access, admin actions, transactions, break-glass, moderation,
external links, handoffs, consent acceptances, config changes.
Access
•
Users see their own activity log
•
Admins see their scope
•
Compliance officers see everything
•
Never deleted (only archived)
3.18 Recommendation Engine — The One Ranker
What It Is
Powers "For You" feed, suggested businesses, suggested products, similar entities.
Why It Matters
Users should discover content that is relevant to them. Not paid ads. Not random.

Relevant.
Ranking Signals
Engagement probability, interest match, category affinity, location relevance, freshness,
quality score, business rating, follow graph, diversity, calmness.
Consent-First
•
User sees why they're seeing content
•
User can tune (more of X, less of Y)
•
User can reset
•
Works without personalization (fallback to trending + location)
3.19 Favourites — The One Shortcut (NEW)
What It Is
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

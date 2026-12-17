# Prompt 017 — - STICKY BOOK BUTTON

> Source prompt number: 15. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Health from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 30–32.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Sticky Book button
- Anchor window
5. /health/service/[id] — Service detail (HUB)
- Hero image/video
- Service name, department link
- Facts: duration, price, rating, providers count
- Tabs: Overview, Providers, Videos, Reviews, FAQs, Requirements
- Overview: description, what to expect, preparation, risks, benefits, alternatives, related
services (rail), similar services (rail), complementary (rail), follow-up (rail), technologies
used (rail), conditions treated (chips), articles (grid), videos (rail)
- Requirements: each with inline link "[Category] (N) businesses →"
- Sticky bottom: Book This Service + Get Full Quote
- Anchor window
6. /health/provider/[id] — Provider profile
- Avatar, name, title, verified
- Rating, reviews, experience
- Quick actions: Book, Call, Message
- Bio
- Tabs: About, Services, Videos, Reviews, Availability
- Sticky Book button
- Anchor window
7. /health/technology/[id] — Technology page

- Hero image/video
- Name, category
- Facts
- Tabs: Overview, Facilities, Providers, Videos, FAQs, Requirements
- Related technologies, similar technologies
- Sticky Book consultation
- Anchor window
8. /health/book/[facilityId] — Booking flow
- Step 1: Select service
- Step 2: Select provider
- Step 3: Date & time
- Step 4: Requirements checklist (with inline links to businesses)
- Step 5: Dynamic form
- Step 6: Documents
- Step 7: Consent
- Step 8: Payment (service fee + requirements total)
- Step 9: Confirmation
- Anchor window persistent
- NOTE: If facility has handoff to their own booking system, use handoff instead (with
disclaimer)
9. /health/emergency — Emergency
- Big SOS button
- Categories: Medical, Trauma, Mental health, Poisoning, Domestic violence, Child
protection, Disaster
- Helplines per country
- Nearest ER list with ER wait times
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

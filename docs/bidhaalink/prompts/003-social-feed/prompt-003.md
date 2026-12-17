# Prompt 003 — EVERY CARD IS A DOORWAY. TAP AVATAR → PROFILE. TAP PRODUCT →

> Source prompt number: 3. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

PRODUCT DETAIL. TAP LET'S TALK →
OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 3–4.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Every card is a doorway. Tap avatar → profile. Tap product → product detail. Tap Let's talk →
DM. Return to the feed at exactly the position you left.

11. Favourites-integrated.
Every card has a "Save to Favourites" action. Users save what matters and access it forever.
12. Handoff-ready.
When a card is from a large institution (bank, university, hospital), the commerce action
may hand off to their own system — with a disclaimer, click logging, and return-to-context.
What the Feed Must Achieve
For Users:
•
Discover anything across all 20 categories
•
Engage socially (like, comment, share, save)
•
Transact (add to cart, book, apply, buy)
•
Post their own content
•
Never lose their place
•
Never feel manipulated
•
Save favourites
•
Filter by category
•
Search anything
For Businesses:
•
Reach customers at the moment of need
•
Post products, services, jobs, events, articles
•
Get discovered through the feed, not just search
•
Convert views to transactions
•
Build an audience
•
Measure performance
•
Post for free
•
Bridge to own systems (large institutions)
For the Platform:
•
Be the reason users open the app daily
•
Drive cross-category discovery
•
Generate commerce revenue
•
Feed the recommendation engine
•
Feed the matching engine
•
Feed the AI chatbot
•
Create network effects
The Feed's Structure

Top bar: Search, notifications, messages, profile.
Stories rail: 24-hour ephemeral content from followed accounts.
Feed tabs: For You | Following | Nearby | Trending.
Category filter: Sticky chips — All + 20 categories.
Feed cards: Mixed content, infinite scroll.
Bottom nav (phone): Feed | Search | Create | Favourites | Profile.
Sidebar (desktop): Full navigation with categories, favourites, trending.
Right rail (desktop): Trending, suggested, nearby.
The 14 Card Types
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

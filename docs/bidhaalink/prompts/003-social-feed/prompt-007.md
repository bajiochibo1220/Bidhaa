# Prompt 007 — THE CARDS. IT IS THE DATA MODEL, THE RANKING, THE PAGINATION, AND

> Source prompt number: 6. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

THE API THAT DELIVERS THE
OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 7–9.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
the cards. It is the data model, the ranking, the pagination, and the API that delivers the
feed to every user.
The Feed Core manages:
•
Posts — every piece of content in the feed
•
Feed views — For You, Following, Nearby, Trending
•
Feed filters — by category, content type, source
•
Ranking — using the recommendation engine
•
Pagination — cursor-based, infinite scroll
•
Preloading — for smooth scroll
•
Caching — for speed
The Feed Core is the foundation on which all 14 card types and all 20 category content
types sit.
THE PROMPT
text
Prompt 22 (Category Registry) is complete. The entire kernel is built.
NOW BUILD: The Social Feed Core.
GOES IN: /kernel/social-feed/core
PURPOSE: The engine of the feed. Posts, views, ranking, pagination, caching. All content
types flow through this.
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
DELIVERABLES
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
1. PRISMA MODELS
Add to schema:
model Post {
id String @id @default(cuid())
authorId String? // nullable if from business
authorBusinessId String?
authorType String // "user" or "business"
category String // "health", "education", "commerce", "beauty", ...
contentType String // "user_post", "product", "service", "job", "event", "article",
"property", "scholarship", "course", "produce", "equipment", "reel", "live"
title String?
body String @db.Text
media String[] // array of MediaFile IDs
hashtags String[]
mentions String[] // array of user IDs
locationId String?
privacy String @default("public") // public, followers, friends, private
status String @default("published") // draft, published, archived, deleted
pinned Boolean @default(false)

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

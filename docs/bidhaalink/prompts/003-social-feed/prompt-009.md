# Prompt 009 — @@UNIQUE([POSTID, USERID, COLLECTION])

> Source prompt number: 8. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 12–14.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
@@unique([postId, userId, collection])
@@index([postId])
@@index([userId])
@@index([collection])
}
model PostShare {
id String @id @default(cuid())
postId String
userId String
channel String // "feed", "story", "dm", "whatsapp", "sms", "email", "external", "copy_link"
createdAt DateTime @default(now())
post Post @relation(fields: [postId], references: [id], onDelete: Cascade)
@@index([postId])
@@index([userId])
}
model PostView {

id String @id @default(cuid())
postId String
userId String
viewedAt DateTime @default(now())
durationMs Int?
post Post @relation(fields: [postId], references: [id], onDelete: Cascade)
@@index([postId])
@@index([userId])
@@index([viewedAt])
}
model FeedRanking {
id String @id @default(cuid())
userId String
postId String
score Float
reason Json? // why this was ranked
createdAt DateTime @default(now())
post Post @relation(fields: [postId], references: [id], onDelete: Cascade)
@@index([userId])
@@index([postId])
@@index([userId, score])
}
2. FEED VIEWS
Four views:
- **for_you** — algorithmic via recommendation engine
- **following** — from followed accounts
- **nearby** — location-based via location kernel
- **trending** — hot right now (engagement velocity over last 24h)
3. FEED FILTERING
- By category (20 categories + All)
- By content type (user_post, product, service, job, event, article, property, scholarship,
course, produce, equipment, reel, live)
- By source (businesses, users, verified only)
- By location (nearby, specific landmark)
- By date range
4. FEED PAGINATION
- Cursor-based (not offset)
- Infinite scroll
- Preload next 10 posts when user scrolls to 5 from bottom
- Cache preloaded posts client-side for instant display
5. FEED RANKING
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

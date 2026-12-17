# Prompt 030 — 4. SAVE

> Source prompt number: 25. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 58–61.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Send via SMS
- Send via Email
- Copy link
- Share externally (Facebook, Twitter)
- Share count updates
4. SAVE
- Tap opens collections picker
- Default collections: All, Health, Education, Products, Places
- Custom collections
- View saved in profile
- Remove from saved
5. FOLLOW
- Follow/unfollow business/user
- Following feed shows their content
- Notifications for new content
- Follower count
6. REACTIONS
- Long-press to reveal reactions

- Reactions visible on card
- User can change reaction
- Reaction breakdown
7. NOT INTERESTED
- From n menu
- Feed learns to show less
- Undo option (7 days)
8. REPORT
- Reasons: spam, harassment, misinformation, violence, nudity, hate, other
- Additional notes
- Anonymous or identified
- Track report status
9. BLOCK / MUTE
- From n menu
- Block: hidden + can't message
- Mute: hidden but still following
- Manage lists in settings
10. API ROUTES
app/api/feed/:
- POST /api/feed/posts/:id/like
- POST /api/feed/posts/:id/reaction
- POST /api/feed/posts/:id/comment
- PATCH /api/feed/comments/:id
- DELETE /api/feed/comments/:id
- POST /api/feed/comments/:id/like
- POST /api/feed/posts/:id/share
- POST /api/feed/posts/:id/save
- DELETE /api/feed/posts/:id/save
- POST /api/feed/follow
- DELETE /api/feed/follow
- POST /api/feed/report
- POST /api/feed/block
- POST /api/feed/mute
- POST /api/feed/not-interested
11. HOOKS
- useLike()
- useComment()
- useShare()
- useSave()
- useFollow()
- useReport()
- useBlock()
- useMute()
12. EVENTS
- feed.post.liked
- feed.post.unliked
- feed.post.reacted
- feed.post.commented
- feed.comment.liked
- feed.post.shared
- feed.post.saved
- feed.post.unsaved
- feed.follow.created
- feed.follow.deleted
- feed.report.created
- feed.user.blocked
- feed.user.muted
- feed.user.not_interested

13. NOTIFICATIONS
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

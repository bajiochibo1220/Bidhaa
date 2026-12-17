# Prompt 010 — 6. FEED SERVICE

> Source prompt number: 9. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 15–17.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Uses recommendation engine from Prompt 18
- Balances relevance + diversity + freshness
- Returns score + reason for transparency
- Falls back to trending + location when no personalization
6. FEED SERVICE
/kernel/social-feed/core/service.ts:
- getFeed(userId, { view, filters, cursor, limit }) → { posts[], nextCursor }
- createPost(authorId, authorType, data) → Post
- updatePost(postId, data) → Post
- deletePost(postId) → soft delete
- getPost(postId) → Post with engagement
- getTrending(filters) → Post[]
- trackView(postId, userId, durationMs)
7. API ROUTES
app/api/feed/:
- GET /api/feed?view=for_you&cursor=&limit=20&category=&type=
- GET /api/feed?view=following
- GET /api/feed?view=nearby&lat=&lng=
- GET /api/feed?view=trending
- POST /api/feed/posts
- PATCH /api/feed/posts/:id
- DELETE /api/feed/posts/:id
- GET /api/feed/posts/:id
- POST /api/feed/posts/:id/view
8. HOOKS
/kernel/social-feed/core/hooks/:
- useFeed(view, filters) — feed with infinite scroll
- usePost(id) — single post
- useCreatePost() — create
- useUpdatePost() — update
- useDeletePost() — delete
- useTrackView() — track view
9. EVENTS
- feed.post.created
- feed.post.updated
- feed.post.deleted
- feed.post.viewed
- feed.feed.loaded
10. PERFORMANCE
- Feed load: ≤ 500ms (first page)
- Infinite scroll: 60fps
- Image lazy-load: 100%
- Preload: next 10 posts
- Cache: preloaded posts in memory
11. ACCESSIBILITY
- Keyboard scroll
- Screen reader labels for cards
- Alt text on images
- Captions on videos
12. TESTS
Unit (/tests/unit/feed/):
- Post creation validation
- Feed filtering logic

- Cursor pagination
- Ranking score calculation
Integration (/tests/integration/feed/):
- Create post → appears in feed
- Filter by category → only matching posts
- Follow user → their posts appear in Following feed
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

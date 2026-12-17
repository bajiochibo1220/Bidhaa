# Prompt 039 — - REEL: ID, USERID, BUSINESSID, VIDEOURL, THUMBNAILURL, CAPTION,

> Source prompt number: 32. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

HASHTAGS, SOUND, DURATION,
OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 79–82.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Reel: id, userId, businessId, videoUrl, thumbnailUrl, caption, hashtags, sound, duration,
views, likes, comments, shares, saves, createdAt
Features:
- Short-form vertical video (up to 60s)
- Full-screen swipeable feed
- Music, effects, filters
- Like, comment, share, save
- Business reels can tag products
- Discoverable via reels tab
- Distinct from TikTok in style (calmer, cleaner)
3. LIVE
Prisma model:
- LiveStream: id, hostId, hostType (user/business), title, description, status
(scheduled/live/ended), startedAt, endedAt, viewersCount, recordingUrl
- LiveViewer: id, streamId, userId, joinedAt, leftAt
- LiveMessage: id, streamId, userId, content, createdAt
Features:
- Real-time streaming (RTMP/HLS)
- Viewers, chat, reactions
- Business live: product showcase, Q&A, event broadcast
- User live: personal
- Save to profile after
- Notify followers when going live
- Report, block, moderate during live
4. API ROUTES
app/api/feed/:
- POST /api/feed/stories

- GET /api/feed/stories
- GET /api/feed/stories/:id
- DELETE /api/feed/stories/:id
- POST /api/feed/stories/:id/view
- POST /api/feed/stories/:id/reply
- POST /api/feed/reels
- GET /api/feed/reels
- POST /api/feed/live/start
- POST /api/feed/live/end
- POST /api/feed/live/join
5. HOOKS
- useStories()
- useCreateStory()
- useReels()
- useLive()
6. EVENTS
- feed.story.created
- feed.story.viewed
- feed.reel.created
- feed.live.started
- feed.live.ended
7. UI
- Stories rail at top of feed
- Story viewer (full-screen)
- Reels tab
- Live viewer + chat
8. TESTS
Unit:
- Story expiry (24h)
- Story auto-advance
- Reel validation
Integration:
- Create story → appears in rail
- View story → marked viewed
- Create reel → appears in reels tab
- Go live → viewers see → end live
E2E:
- Full story creation and viewing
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

# Prompt 019 — DELIVERABLES

> Source prompt number: 16. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 32–35.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
DELIVERABLES
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
1. CONTENT COMPOSER
Types:
- Photo post (1-10 images)
- Video post (up to 10 minutes)
- Text-only post
- Reel (short vertical video, up to 60s)
- Story (24h ephemeral)
- Live (streaming)
- Poll (question with options)
2. FIELDS
- Media (1-10 items)
- Caption (text, up to 2200 chars)
- Hashtags (#)
- Mentions (@)
- Location tag (search landmarks + administrative)
- Tagged people (search users)
- Privacy (public, followers, friends, private)
- Allow comments (toggle, default on)
- Allow shares (toggle, default on)
- Allow saves (toggle, default on)
- Schedule (optional — publish later)
- Cross-post to story (optional)
3. MEDIA FEATURES
- Crop (1:1, 4:5, 16:9, 9:16)
- Basic filters (brightness, contrast, saturation, warmth)
- Text overlay (draggable)
- Stickers (emoji, location, mention, hashtag)
- Music (for video/reel — search music library)
- Trim video (start/end)
- Cover image selection (for video)
- Add multiple (carousel)
4. DRAFTS
- Save draft
- Resume later
- Drafts list at /account/drafts
5. SCHEDULING
- Schedule for later (date + time)
- View scheduled posts
- Edit/cancel scheduled
6. PUBLISHING
- Publish now
- Publish to feed
- Cross-post to story (if applicable)
- Cross-post to other categories (if multi-category)
7. API ROUTES

app/api/feed/:
- POST /api/feed/posts (create)
- POST /api/feed/drafts (save draft)
- GET /api/feed/drafts (list drafts)
- PATCH /api/feed/drafts/:id
- DELETE /api/feed/drafts/:id
- POST /api/feed/schedule (schedule post)
- GET /api/feed/scheduled
8. HOOKS
- useCreatePost()
- useDrafts()
- useSchedulePost()
9. EVENTS
- feed.post.published
- feed.post.scheduled
- feed.draft.saved
- feed.draft.deleted
10. UI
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

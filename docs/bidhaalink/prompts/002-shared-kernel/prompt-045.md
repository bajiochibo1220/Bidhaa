# Prompt 045 — - CHUNKED UPLOAD FOR LARGE FILES

> Source prompt number: 37. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 71–73.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Chunked upload for large files
- Resumable
- Crop, resize, optimize on client-side (optional)
- Alt text, captions
- Privacy per file
4. Components (built as kernel modules for reuse):
- VideoPlayer — HLS + MP4, custom controls, captions, chapters, transcript, PiP, theater
mode
- ImageFrame — aspect ratio wrapper
- ImageCarousel — swipe phone, arrows desktop
- ImageLightbox — full-screen, pinch zoom, download
- ImageGallery — Instagram-style grid
- AudioPlayer — waveform, speed
- DocumentViewer — PDF, DOCX preview
- MediaUploader — drag-drop / tap
- StoryCircle — Instagram-style ring
- CoverPhoto — Facebook-style
- VideoFeed — vertical TikTok-style
- VideoRail — Netflix-style horizontal
- VideoGrid — YouTube-style grid
5. Hooks:
- useMediaUpload() — upload files
- useMediaLibrary(filters) — user's media
- useMedia(id) — get media info
- useMediaUrl(id, transform) — get URL with transform
6. API:
- POST /api/media/upload

- POST /api/media/upload/chunk
- GET /api/media/:id
- GET /api/media/library
- DELETE /api/media/:id
- POST /api/media/transform
7. Events:
- media.uploaded
- media.processed
- media.deleted
8. Performance:
- Upload: chunked, resumable
- Image lazy-load
- Video stream start: ≤ 1s
- CDN delivery worldwide
9. Accessibility:
- Alt text required for images
- Captions for videos (user-uploaded or auto-generated)
- Transcripts for audio
- Keyboard controls in players
10. Tests:
- Unit: chunked upload
- Integration: upload → view → delete
- E2E: upload image → use in post → appears in feed
Confirm with demo:
- Upload image (drag-drop on desktop, tap on phone)
- Upload video → auto-generate thumbnail → play
- Upload document → preview
- Use in feed post → appears correctly
Report files, components, API, hooks, tests, KPIs.
EXPECTED LAYOUT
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

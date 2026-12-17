# Prompt 044 — MEDIA

> Source prompt number: 9. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

THE PROMPT
text
Prompt 8 (Location) is complete.
NOW BUILD: The Media kernel component.
GOES IN: /kernel/media
PURPOSE: One uploader. One CDN. One player. Images, videos, audio, documents, 3D. All
categories.
DELIVERABLES:
1. Prisma models:
- MediaFile: id, ownerId, type (image/video/audio/document/3d), url, cdnUrl,
thumbnailUrl, sizeBytes, mimeType, width, height, durationSeconds, altText, category,
entityType, entityId, status (uploading/processing/ready/failed), createdAt
- MediaUpload: id, userId, status, progress, chunks[], startedAt, completedAt
2. Storage:
- S3-compatible (Cloudflare R2, Backblaze B2, or AWS S3)
- CDN delivery

- Image transformations (WebP, AVIF, on-the-fly resizing)
- Video streaming (Mux or Cloudflare Stream for HLS)
3. Upload:
- Drag-drop (desktop)
- Tap-to-pick (phone)
- Multi-file
- Progress per file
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

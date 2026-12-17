# Prompt 025 — - EQUIPMENT NAME, TYPE, BRAND

> Source prompt number: 21. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 47–49.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Equipment name, type, brand
- Photos
- Rate (hourly, daily)
- Availability calendar
- Location
- Status (Available/Booked)
- Book enabled
- Talk enabled
2. PUBLISHING OPTIONS
- Publish now
- Schedule for later
- Boost (paid promotion — appears as "Sponsored" in feed)
- Pin to profile (appears at top of profile)
- Cross-post to multiple categories (if business operates in multiple)
- Cross-post to story (optional)
3. API ROUTES
app/api/feed/business/:
- POST /api/feed/business/posts (create any type)
- PATCH /api/feed/business/posts/:id
- DELETE /api/feed/business/posts/:id
- GET /api/feed/business/posts
- POST /api/feed/business/boost/:postId
- POST /api/feed/business/pin/:postId
4. HOOKS
- useCreateBusinessPost()
- useBusinessPostTypes()
- useBoostPost()

- usePinPost()
5. EVENTS
- feed.business.post.created (per type)
- feed.business.post.updated
- feed.business.post.deleted
- feed.business.post.boosted
- feed.business.post.pinned
6. UI
/kernel/social-feed/creation/business/:
- Business composer
- Type selector (12 types)
- Type-specific fields
- Preview panel (shows how it will appear in feed)
- Publish options
- Boost option
- Pin option
- Cross-post options
7. INTEGRATION
When a business creates content:
- Product → ProductCard in feed
- Service → ServiceCard in feed
- Job → JobCard in feed + Matching Engine notified for candidate matching
- Event → EventCard in feed
- Article → ArticleCard in feed
- Property → PropertyCard in feed
- Scholarship → ScholarshipCard in feed + Matching Engine notified for student matching
- Course → CourseCard in feed
- Attachment → JobCard in feed + Matching Engine notified
- Produce → ProduceCard in feed + Matching Engine notified for buyer matching
- Equipment → EquipmentCard in feed + Matching Engine notified for renter matching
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

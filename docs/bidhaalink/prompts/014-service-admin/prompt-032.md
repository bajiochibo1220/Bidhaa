# Prompt 032 — THIS SERVES ALL 7 CATEGORIES

> Source prompt number: 28. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Service Admin - Shared Across Seven Categories from scratch, in the new
BidhaaLink monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 61–63.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
GOES IN: /admin-layouts/service/feed-integration and /ai-integration
THIS SERVES ALL 7 CATEGORIES
PURPOSE: Service content flows into the social feed. Service uses feed cards. AI helps
booking. Matching engine connects services to customers.
DELIVERABLES:
1. FEED CONTENT TYPES (8 per category):
- ServicePost → ServiceCard
- Availability → ServiceCard (with "SLOTS OPEN" badge)
- Transformation → UserPostCard (before/after)
- Testimonial → UserPostCard
- Promotion → ServiceCard (with SALE badge)
- BehindTheScenes → UserPostCard
- Tutorial → ArticleCard/VideoCard
- PackageDeal → ServiceCard (with package info)
2. COMMERCE ACTIONS:
- Service → Book, Let's talk, Save
- Availability → Book (with slots)

- Transformation → Book
- Package → Buy (package)
3. CROSS-CATEGORY FROM FEED:
- Service card requirements → Anchor Window
- Materials, equipment, transport, insurance
4. NOTIFICATIONS:
- New service in saved category → user notified
- Price drop → user notified
- Available slot → waitlisted user notified
- Appointment reminder → user notified (24h + 1h)
- Post-appointment review request → user notified
- Membership expiry → user notified
- Package redemption → user notified
- No-show → provider notified
5. AI CAPABILITIES:
- Find services by natural language
- Recommend services based on needs
- Suggest complementary services (cross-sell)
- Estimate total cost (service + travel + materials)
- Estimate time
- Compare services/providers
- Book a service
- Reschedule
- Get directions
- Track booking status
- For beauty: hair/skin recommendations
- For food: dietary recommendations
- For home: cost estimation
- For sports: workout recommendations
- For professional: legal/accounting question routing
- For media: creative brief assistance
6. MATCHING:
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

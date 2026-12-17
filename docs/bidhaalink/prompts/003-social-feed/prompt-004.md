# Prompt 004 — 1. USERPOSTCARD — USER POSTS (PHOTO, VIDEO, TEXT). SOCIAL ACTIONS

> Source prompt number: 4. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

ONLY.
OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 4–6.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
1. UserPostCard — user posts (photo, video, text). Social actions only.
2. ProductCard — business products. Social + Commerce (cart, talk).
3. ServiceCard — business services. Social + Commerce (book, talk).
4. JobCard — job postings. Social + Commerce (apply, talk).
5. EventCard — events. Social + Commerce (buy ticket, talk) + RSVP.
6. PropertyCard — property listings. Social + Commerce (view, talk).
7. ArticleCard — articles. Social + Commerce (read, talk).
8. ScholarshipCard — scholarships. Social + Commerce (apply, talk).
9. CourseCard — courses. Social + Commerce (apply, talk).
10. ProduceCard — agriculture produce. Social + Commerce (talk, call).
11. EquipmentCard — equipment. Social + Commerce (cart/book, talk).
12. ReelCard — short vertical video.
13. LiveCard — live streaming.
14. StoryCircle — stories in the rail.
The Feed's Icons
Social actions (all cards): Like · Comment · Save · nn Share · n More
Commerce actions (business cards only): Cart · Book · Apply · Buy ·
View · Read · Apply · Let's talk
Status: Live · 3 Verified
Utility: Save to Favourites · Handoff (large institutions)
The Feed's Content Types Per Category
Health: HealthTip, FacilityAnnouncement, FreeServiceAnnouncement, HealthWarning,
HealthCamp, MedicalVideo, ServicePromotion, ProductPromotion
Education: CourseAnnouncement, InstitutionNews, StudentAchievement,

GraduationAnnouncement, ScholarshipAnnouncement, EventAnnouncement,
CoursePromotion, AttachmentAnnouncement, JobAnnouncement
Agriculture: HarvestUpdate, FarmStory, InputPromotion, MarketPrice, WeatherAlert,
DiseaseAlert, EquipmentForSale, ProduceForSale, TrainingEvent
Beauty: ProductPost, ServicePost, Transformation, Tutorial
Hospitality: PropertyShowcase, RoomPromotion, SpecialOffer, EventAnnouncement,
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

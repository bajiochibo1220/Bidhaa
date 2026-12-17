# Prompt 001 — PHASE 2 — THE SOCIAL FEED

> Source prompt number: 1. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 1–2.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
PHASE 2 — THE SOCIAL FEED
DEEP DESCRIPTION OF THE SOCIAL FEED
What the Social Feed Is
The Social Feed is the front door of the entire platform. It is the first thing every user sees
when they open the app. It is not a feature. It is not a tab. It is the entry point to everything
— Health, Education, Commerce, Jobs, Events, Articles, Products, Services, Scholarships,
Properties, Produce, Equipment, and everything else in the platform.
The feed is a unique, multi-format, category-aware, commerce-native, calm feed that
borrows the best patterns from every major social platform but combines them in a way
none of them do.
Why It Exists
Today, when a person opens their phone, they open TikTok to scroll. Then Instagram. Then
Facebook. Then Twitter. Each platform has one thing. None of them solve real problems.
The Social Feed solves the fragmentation problem. It is one feed for everything:
•

Social posts from friends
•
Business posts from institutions
•
Products from shops
•
Services from providers
•
Jobs from employers
•
Events from organizers
•
Articles from publishers
•
Courses from universities
•
Scholarships from institutions
•
Properties from agents
•
Produce from farmers
•
Equipment from dealers
•
Health tips from hospitals
•
Warnings from government
All mixed. All searchable. All transactable. All filterable by category. All in one place.
What Makes It Unique
1. Multi-format in one stream.
TikTok is vertical video only. Instagram is photos. Facebook is text. Twitter is text. LinkedIn
is professional. YouTube is long-form video. Our feed shows everything: user posts (photo,
video, text), business posts (products, services, jobs, events, articles, properties,
scholarships, courses, produce, equipment), stories, reels, live streams — all in one
continuous scroll.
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

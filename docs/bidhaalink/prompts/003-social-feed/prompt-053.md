# Prompt 053 — DELIVERABLES

> Source prompt number: 42. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 108–111.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Prompt 32 (Moderation & Safety) is complete.
NOW BUILD: Feed Analytics.
GOES IN: /kernel/social-feed/analytics
PURPOSE: Track content and commerce performance.
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
DELIVERABLES
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
1. USER ANALYTICS (users see their own)
- Views, likes, comments, shares, saves
- Follower growth over time
- Best performing content
- Audience demographics (age, gender, location)
- Best posting times
- Post reach
2. BUSINESS ANALYTICS (businesses see their own)
- All user metrics +
- Product views
- Add-to-cart rate
- Let's talk rate
- Conversion rate (view → purchase)
- Revenue from feed
- Best performing products/services
- Customer demographics
- Best posting times
- Competitor benchmarks (anonymous)
3. ADMIN ANALYTICS (platform admins)

- Feed engagement
- Content diversity (categories represented)
- Category performance
- Top businesses
- Top users
- Top content
- Moderation stats
- Report rates
4. API ROUTES
app/api/analytics/feed/:
- GET /api/analytics/feed/user
- GET /api/analytics/feed/business
- GET /api/analytics/feed/admin
- GET /api/analytics/feed/post/:id
5. HOOKS
- useFeedAnalyticsUser()
- useFeedAnalyticsBusiness()
- useFeedAnalyticsAdmin()
- usePostAnalytics(postId)
6. EVENTS
- analytics.feed.queried
7. UI
- Analytics dashboard per role
- Charts (line, bar, pie)
- Tables for detailed data
- Date range picker
- Export (CSV, PDF)
- Scheduled reports (for businesses)
8. PERFORMANCE
- Analytics load: ≤ 2s
- Charts render: ≤ 500ms
- Export: ≤ 10s
9. TESTS
Unit:
- Analytics calculations
- Chart data formatting
Integration:
- Create post → analytics updates
- Purchase → conversion recorded
- View analytics dashboard
E2E:
- Full analytics view flow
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

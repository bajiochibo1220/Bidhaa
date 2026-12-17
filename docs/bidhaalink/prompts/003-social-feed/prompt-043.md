# Prompt 043 — 4. SOURCE FILTER

> Source prompt number: 35. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 87–91.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Produce, Equipment, Reel, Live, Story
4. SOURCE FILTER
- All, Businesses, Users, Verified only
5. LOCATION FILTER
- Nearby (uses location kernel)
- Specific city/landmark
- Distance slider
6. DATE FILTER
- Today, This week, This month, Custom
7. SEARCH SERVICE
/kernel/social-feed/search/service.ts:
- searchFeed(query, { category, type, source, location, date, cursor, limit })
- Prioritization logic
- Returns ranked results
8. API ROUTES
app/api/feed/:
- GET /api/feed/search?q=&category=&type=&source=&location=&date=
- GET /api/feed/filter
9. HOOKS
- useFeedSearch()
- useFeedFilters()
10. EVENTS
- feed.searched
- feed.filtered
11. UI
- Search bar on feed
- Filter chips below
- Filter sheet (advanced) on phone
- Filter sidebar on desktop
- Results list with tabs
12. SEARCH OPTIMIZATION
- Debounce input (300ms)
- Cache recent searches
- Suggest popular searches
- Show recent searches
- Highlight matching terms
13. TESTS
Unit:
- Query parsing
- Filter logic
- Prioritization
Integration:
- Search "Lenovo" → products from TechHub first
- Filter by Health → only Health content
- Filter by source=businesses → only business content

E2E:
- Full search flow
- Full filter flow
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CONFIRMATION
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Report:
1. Search works with prioritization
2. Filters work
3. Tabs work
4. Location filter works
5. Tests pass
6. Screenshots
EXPECTED LAYOUT
Phone — Feed Search:
text
← [ Lenovo ]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Top][Products][Posts][Accts]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Filters n] [Near me]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
TechHub Ltd 3 · 2h
nnnnnnnnnnnnnnnnnnnnnnnnnnn
n [Product image] n
n Lenovo ThinkPad 4GB 45k n
n [ Cart] [ Talk] n
nnnnnnnnnnnnnnnnnnnnnnnnnnn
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

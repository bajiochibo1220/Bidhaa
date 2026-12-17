# Prompt 011 — - NEARBY FEED USES LOCATION

> Source prompt number: 10. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 17–20.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Nearby feed uses location
- Trending uses engagement velocity
E2E (/tests/e2e/feed/):
- Scroll For You → 50 posts load without error
- Switch tabs (For You → Following → Nearby → Trending)
- Filter by Health → only Health posts
- Create post → appears in feed at top
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CONFIRMATION
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
When done, report:
1. Migration created
2. All API routes tested
3. Feed loads with mixed content
4. Tabs switch correctly
5. Category filter works
6. Infinite scroll works
7. Post creation works
8. Preload works (next 10 posts)
9. All tests pass
10. Screenshots of phone + desktop feed
11. Next prompt expected
EXPECTED LAYOUT
Phone — Feed Home:
text
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Feed n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn

n n
n You Aga UoN Tech Jane Med n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n [For You][Following][Nearby]n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n [All][ Health][ Edu]... n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n n
n [Cards load here] n
n n
n [Infinite scroll] n
n n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n [ ] [ ] [ ] [ ] [ ] n
n Feed Search Create Fav Profilen
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Desktop — Feed Home:
text
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Sidebar n Top Bar: n Right n
n nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn Rail n
n Feed n [For You][Following][Nearby] n n
n Srch n [All][Health][Edu][Shop]... n Trendingn
n Msg nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn #health n
n Notifn n #exams n
n n [Feed Cards] n #tech n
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

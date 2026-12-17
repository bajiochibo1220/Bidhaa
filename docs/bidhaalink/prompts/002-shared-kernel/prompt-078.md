# Prompt 078 — - SIDE-BY-SIDE TABLE WITH ALL ATTRIBUTES

> Source prompt number: 58. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 125–127.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Side-by-side table with all attributes
- Highlight differences
- Save comparison
- Share comparison
6. Hooks:
- useCategoryDirectory(category, filters)
- useBestOfLists(category)
- useCompare(entityIds)
7. API:
- GET /api/aggregation/:category
- GET /api/aggregation/:category/best-of
- POST /api/aggregation/compare
- POST /api/aggregation/best-of (admin, curated)
8. Events:
- aggregation.viewed
- aggregation.compared
- aggregation.best_of.viewed
9. UI:
- Directory pages at /directory/:category
- Aggregation search results in main search
- Compare view accessible from any two entities
Build with tests. Confirm with demo:
- Search "all banks in Kenya" → all banks
- Search "all universities with PhD in AI" → matching
- View directory for "Hospitals in Nairobi"
- Compare two banks side-by-side
- Save a comparison
Report files, API, hooks, components, tests, KPIs.
EXPECTED LAYOUT
Phone — Category Directory:
text
← All Banks in Kenya
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[ Search] [Filters n] [Sort n]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Equity Bank 3 n
n 4.5H · 180 branches n
n Nairobi (HQ) n
n [Save ] [View] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn

nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n KCB 3 n
n 4.4H · 200 branches n
n Nairobi (HQ) n
n [Save ] [View] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
... 42 total banks
Desktop — Comparison:
text
Compare Banks
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Equity Bank | KCB
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Founded 1984 | 1896
Branches 180 | 200
Rating 4.5H | 4.4H
Min Balance KES 1,000 | KES 500
Monthly Fee KES 200 | KES 150
Mobile App |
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

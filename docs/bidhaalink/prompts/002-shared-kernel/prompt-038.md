# Prompt 038 — - INDEXENTITY(ENTITY) — ADD/UPDATE IN MEILISEARCH

> Source prompt number: 32. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 59–61.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- indexEntity(entity) — add/update in Meilisearch
- removeEntity(entityId, type) — remove
- reindexAll() — admin bulk
- Called by categories on create/update/delete
5. Search features:
- Autocomplete
- Spell correction (automatic)
- Synonyms ("uni" → university, "doc" → doctor)
- Natural language ("hospital near Safaricom")
- Location-aware (Near me, near X)
- Category filter
- Type filter
- Price filter
- Rating filter
- Availability filter
6. Category aggregation:
- "all banks in Kenya" returns all banks
- "all universities with PhD in AI" returns all matching
- Detects intent: category + filters
- Returns complete list (not relevance-ranked)
7. Ranking:
- Text relevance
- Distance (if location provided)
- Rating
- Recency
- Verification status

- User preferences (with consent)
8. Hooks:
- useSearch(query, filters)
- useSearchSuggestions(query)
- useSearchNearby(location)
9. API:
- GET /api/search?q=&category=&type=&location=&filters=
- GET /api/search/suggestions?q=
- POST /api/search/index (internal)
- POST /api/search/reindex (admin)
10. Events:
- search.queried
- search.result_clicked
11. UI:
- PHONE: search bar, autocomplete dropdown, results tabs
(All/Facilities/Doctors/Services/Products/Courses/Jobs/Events/...), filters button (bottom
sheet)
- DESKTOP: 3-column, left filters, center results, right map (optional)
12. Feed search:
- Search on feed prioritizes: matching business/user content → related
13. Performance:
- Search response: ≤ 300ms p95
- Autocomplete: ≤ 100ms
- Index updates: ≤ 1s
14. Tests:
- Unit: query parsing
- Integration: index → search → result
- E2E: search "chest pain" → Health results
Confirm with demo:
- Search "chest pain" → Health results
- Search "CS course" → Education results
- Search "4GB RAM Lenovo" → product results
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

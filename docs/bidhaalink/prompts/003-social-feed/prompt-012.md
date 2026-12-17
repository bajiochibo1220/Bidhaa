# Prompt 012 — n FEED n n n

> Source prompt number: 11. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 20–21.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
n Feed n n n
n Biz n [Infinite scroll] n Suggestedn
n Fav n n UoN n
n n n AgaK n
n Categs n n n
n Health n n Nearby n
n Edu n n AgaK n
n Beauty n n UoN n

nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
EXPECTED FUNCTIONALITY
•
Feed loads with mixed content (posts, products, services, jobs, events, etc.)
•
Tabs switch: For You, Following, Nearby, Trending
•
Category filter works (20 categories)
•
Content type filter works
•
Infinite scroll works at 60fps
•
Preload of next 10 posts works
•
Post creation works
•
View tracking works
•
All events emitted
•
All tests pass
KPIs
•
Feed load (first page): ≤ 500ms
•
Infinite scroll: 60fps
•
Preload accuracy: ≥ 80%
•
Zero-result on category filter: 0
•
Post creation: ≤ 30s
•
View tracking: 100%
•
API response time: ≤ 300ms p95
•
Cache hit rate: ≥ 60%


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

# Prompt 069 — - LEARNS FROM LIKES, COMMENTS, SHARES, SAVES, CLICKS

> Source prompt number: 52. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 110–113.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Learns from likes, comments, shares, saves, clicks
- Category preferences
- Location preferences
- Time-of-day patterns
4. User control:
- See why seeing this
- More of X, less of Y
- Reset recommendation history
- Opt out
5. Consent-first:
- Uses data only with consent
- Works without personalization (fallback to trending + location)
6. Performance:
- Recommendations ≤ 300ms
- Batch updates
7. Hooks:
- useRecommendations(type)
- useResetRecommendations()
8. Tests:
- Integration: recommendations appear, tune, reset
Build with tests. Confirm.
Report files, API, hooks, tests, KPIs.
EXPECTED LAYOUT
No UI — service only. Feed uses it.
KPIs
•
Relevance: ≥ 40%
•
Diversity: ≥ 3 categories
•
Freshness: ≥ 30% within 24h
•
Response: ≤ 300ms


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

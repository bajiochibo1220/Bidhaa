# Prompt 039 — EXPECTED LAYOUT

> Source prompt number: 33. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 61–64.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Search "hospital near Safaricom" → landmark recognition
- Search "lawyer" → Professional Services

- Search "all banks in Kenya" → all banks
Report files, API, hooks, tests, KPIs.
EXPECTED LAYOUT
Phone — Search:
text
← [ chest pain ] 5
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[All][Facilities][Doctors]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Chest pain can be serious
Seek care now. [SOS]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnn
n Aga Khan Hospital n
n 2.3km · 4.8H · Open n
n Cardiology, Emergency n
n [Book] [Call] [Message] n
nnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnn
n Dr. Jane Smith n
n Cardiologist · 4.9H n
n Next: Today 3PM n
n [Book] n
nnnnnnnnnnnnnnnnnnnnnnnnnnn
Desktop — Search:
text
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Filters n Results n Map n
n n n n
n Distance n [Facility] n n
n Price n [Doctor] n n
n Rating n [Service] n n
n Insurance n [Facility] n n
n Language n [Doctor] n n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
KPIs
•
Search response: ≤ 300ms p95
•
Zero-result rate: ≤ 5%
•
Search-to-click: ≥ 50%
•
Autocomplete latency: ≤ 100ms
•
Synonym accuracy: ≥ 90%
•
Category aggregation accuracy: ≥ 98%


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

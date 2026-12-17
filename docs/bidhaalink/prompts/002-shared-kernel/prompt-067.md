# Prompt 067 — 5. API:

> Source prompt number: 51. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 107–110.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- User's own activity log (transparency)
- Export to CSV/PDF
5. API:
- GET /api/audit/me
- GET /api/audit/admin
- GET /api/audit/compliance
- POST /api/audit/export
6. Hooks:
- useAuditLog(filters)
- useMyActivity()
7. Retention:
- Configurable per category
- Never deleted (only archived)
8. Performance:
- Insert ≤ 50ms
- Query ≤ 500ms
9. Tests:
- Integration: action logged, queryable
Build with tests. Confirm.
Report files, API, hooks, tests, KPIs.
EXPECTED LAYOUT
Admin — Audit Log:
text
Audit Log
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Filters] Actor:___ Action:___ Date:___ Cat:___
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn

Time | Actor | Action | Entity
Jan 15 14:23 | Dr. S | data_access | Pat#
Jan 15 14:20 | Admin | admin_create| Nurse
Jan 15 14:15 | System | consent_exp | User#
Jan 15 14:10 | Jane | login | —
Jan 15 14:05 | CFO | break_glass | Pat#
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Export CSV] [Export PDF]
KPIs
•
Log completeness: 100%
•
Insert latency: ≤ 50ms
•
Query: ≤ 500ms
•
Immutability: 100%


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

# Prompt 036 — EXPECTED LAYOUT

> Source prompt number: 31. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 56–59.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Report files, API, hooks, tests, KPIs.
EXPECTED LAYOUT
Phone — Calendar:
text
← Calendar [Day][Week][Month]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Mon 15 Tue 16 Wed 17 ...
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
9:00
Dr. Smith
Cardiology · Aga Khan
11:00
CS101 Lecture
UoN · Hall B
14:00
Job Interview
TechHub Ltd
Desktop — Calendar:
text
Calendar [Day] [Week] [Month] [Agenda]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Mon 15 Tue 16 Wed 17 Thu 18
9:00 DrSmith · · ·
11:00 · CS101 · Follow
14:00 Interview · · ·
Filters: [ Health] [ Education] [ Jobs]
Sync: [Google] [Outlook] [Apple]
KPIs
•
Event creation: ≤ 5s
•
Calendar load: ≤ 500ms
•
Sync latency: ≤ 30s
•
ICS export: ≤ 1s
•
Reminder delivery: ≥ 99%


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

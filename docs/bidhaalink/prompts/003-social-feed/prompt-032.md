# Prompt 032 — EXPECTED FUNCTIONALITY

> Source prompt number: 27. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 65–67.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
(Above the button)
EXPECTED FUNCTIONALITY
•
Tap → instant like + count updates
•
Long-press → reactions picker
•
Tap → comment sheet with threads
•
Tap nn → share menu with 9 options
•
Tap → collections picker
•
Tap Follow → follows + notifications
•
n menu works with not interested, report, block, mute
•
Optimistic UI reverts on failure
•
Notifications fire correctly
KPIs
•
Like latency (UI): ≤ 100ms
•
Comment latency (UI): ≤ 300ms
•
Share success: ≥ 99%
•
Save success: ≥ 99%
•
Follow latency: ≤ 200ms
•
Notification delivery: ≤ 5s
•
Optimistic revert accuracy: 100%
•
Report submission: ≥ 99%


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

# Prompt 018 — BOOKING | CUSTOMER | PACKAGE | STATUS

> Source prompt number: 15. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Travel and Leisure from scratch, in the new BidhaaLink monorepo. This is
a real implementation task, not a documentation rewrite. Original source pages: 31–34.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Booking | Customer | Package | Status
#1234 | Jane D. | 7-Day Kenya | Confirmed
| | Nov 15 | Paid: 50%
| | 2 travelers | Balance: 125k
| | | [View] [Edit]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
#1235 | John S. | 3-Day Zanzibar | Pending
#1236 | Mary W. | 10-Day East | Paid
EXPECTED FUNCTIONALITY
•
Package CRUD works
•
Itinerary builder works
•
Tour scheduling works
•
Booking management works
•
Payment tracking works
•
Guide management works
•
Visa management works
•

Handoffs work
•
Cascading works
•
Finance private
KPIs
•
Scope: 100%
•
Package creation: ≤ 10 min (full itinerary)
•
Booking success: ≥ 99%
•
Payment tracking: 100%
•
Handoff clicks: ≥ 30%
•
Finance privacy: 100%


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

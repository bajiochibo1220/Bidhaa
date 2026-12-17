# Prompt 029 — - PHI IN MESSAGES REQUIRES CONSENT

> Source prompt number: 26. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 44–47.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- PHI in messages requires consent
- No PHI in SMS unless consented + encrypted
- Rate limiting
- Spam detection
13. Tests:
- Unit: thread lifecycle
- Integration: send message → receive
- Integration: Let's talk from feed → thread with context
- E2E: patient messages facility → replies
Confirm with demo:
- User sends message to facility → facility replies
- User sends "Let's talk" from feed product → thread opens with product context
- User filters threads by category
- Unread count updates on inbox icon
Report files, API, hooks, tests, KPIs.
EXPECTED LAYOUT
Phone — Inbox:
text
← Messages
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[ Search]
[All][Unread][Health][Edu]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Aga Khan Hospital · 2m
Your appointment is confirmed
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Dr. Smith · 1h
Please take the medication
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
TechHub Ltd · 3h
Your order is on the way
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
UoN · 1d
Admission letter ready
Phone — Thread with "Let's talk" context:
text
← TechHub Ltd 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnn
n [Product card] n
n Lenovo ThinkPad 4GB n
n KES 45,000 n
nnnnnnnnnnnnnnnnnnnnnnnnnnn
You: Hi, I'm interested in
this Lenovo ThinkPad. Can
you tell me more?
2:30 PM
TechHub: Hello! Yes, it's
in stock. Would you like
delivery or pickup?
2:35 PM
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Type a message...]

KPIs
•
Delivery: ≥ 99.5%
•
Real-time latency: ≤ 1s
•
Thread list load: ≤ 300ms
•
Unread count accuracy: 100%
•
Zero PHI leaks


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

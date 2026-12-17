# Prompt 057 — - USEAICHATS()

> Source prompt number: 45. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 91–94.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- useAIChats()
- useAIContext()
12. Events:
- ai.chat.created
- ai.message.sent
- ai.emergency.detected
13. Performance:
- First-token latency: ≤ 800ms
- Streaming smooth
14. Tests:
- Unit: guardrails
- Integration: chat → rich response
- E2E: "chest pain" → SOS card
Build with tests. Confirm with demo:
- "chest pain" in Health context → SOS card
- "find CS programs" in Education → results
- "4GB RAM Lenovo" anywhere → businesses
- "book a cardiologist" → booking flow
- "find me a lawyer" → Professional Services
Report files, API, hooks, tests, KPIs.
EXPECTED LAYOUT

Phone — Chat:
text
← AI Assistant n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Hi! I see you're on Aga Khan
Hospital page. How can I help?
[Book appointment]
[Find a doctor]
[Emergency help]
You: Book with a cardiologist
Here are 3 cardiologists:
nnnnnnnnnnnnnnnnnnnnnnn
n Dr. Smith n
n Cardiology · 4.8H n
n [Book] n
nnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Type a message...]
KPIs
•
First-token latency: ≤ 800ms
•
Emergency detection: ≥ 95%
•
Task completion: ≥ 60%
•
Cross-category: ≥ 30%
•
Guardrail violations: 0


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

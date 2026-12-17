# Prompt 034 — 10. MATCHING ENGINE DEMOS:

> Source prompt number: 29. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Health from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 61–64.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- "book a cardiologist" → booking flow

- "explain angiography" → plain language + disclaimers
- "I feel dizzy" → symptom check with disclaimer + recommendations
10. MATCHING ENGINE DEMOS:
- Post a job (cardiologist) → matched candidates notified
- New requirement template → existing services updated
- New business lists product → matched requirements notified
- New facility opens → nearby users notified
11. TESTS:
- Integration: "chest pain" → correct results + SOS
- Integration: "diabetes" → full care team
- Integration: requirement → businesses
- Integration: quote builds with cross-category items
- E2E: full flow from AI chat to booking to quote to checkout
- E2E: emergency SOS flow
- E2E: Health warning → area notification
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CONFIRMATION
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Report:
1. AI handles Health context correctly
2. Emergency detection works
3. Matching returns correct results
4. Requirement templates work
5. Quote builds with cross-category items
6. Emergency flow works
7. Notifications fire
8. Tests pass
9. Demo screenshots
EXPECTED LAYOUT
Phone — AI Chat Health Context:
text
← AI Assistant n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Hi! I see you're in Health
context. How can I help?
[Check symptoms]
[Find a doctor]
[Emergency help]
You: chest pain
Chest pain can be
serious. Seek care now.
[ Emergency SOS]
Or find nearby care:
nnnnnnnnnnnnnnnnnnnnnnn
n Aga Khan Hospital n
n 2.3km · 4.8H n
n Cardiology, ER n
n [Book] [Call] n
nnnnnnnnnnnnnnnnnnnnnnn
You: diabetes care team
Here's a full care team:
• Endocrinologists (12)
• Nutritionists (8)
• Ophthalmologists (6)
• Podiatrists (4)
• Nephrologists (5)
[View all]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn

[Type a message...]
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

# Prompt 019 — 10. TESTS:

> Source prompt number: 15. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Hospitality and Accommodation from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 33–36.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- "How much for 3 nights at Serena?" → total cost estimate
10. TESTS:
- Integration: property posted → matching travelers notified
- Integration: special offer → interested users notified
- Integration: requirement → businesses
- E2E: full flow from search to booking to review
CONFIRMATION:
Report files, content types, tests, KPIs, screenshots.
EXPECTED LAYOUT
Phone — Hotel in Feed:
text
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Serena Hotel 3 · 2h n
n PROPERTY n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n [Property image carousel] n
n n
n Serena Beach Resort HHHHH n
n Nyali, Mombasa n
n KES 25,000/night n
n Pool · Spa · 3 restaurants n
n n
n [ View] [ Book] [ Talk]n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n 234 18 89 n 45 n
n Save to Favourites n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Phone — AI Hotel Search:
text
← AI Assistant
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
You: Hotel in Mombasa under
KES 10k with pool
AI: Here are matching hotels:
1. Voyager Beach Resort
Nyali · KES 8,500/night
HHHH · Pool · Beach
[View] [Book]
2. Bahari Beach Hotel
Nyali · KES 7,200/night
HHH · Pool · Beach
[View] [Book]
3. Travellers Beach Hotel
Bamburi · KES 9,800/night
HHHH · Pool · Beach
[View] [Book]
Want me to compare?
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn

[Type a message...]
Phone — Quote with Cross-Category Items:
text
← Quote · 3 Nights Mombasa
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Serena Beach Resort
Deluxe Room · Nov 15-18
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Accommodation:
• 3 nights × KES 25,000 = 75,000
Tax: KES 12,000
Subtotal: KES 87,000
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Requirements:
• Airport transfer · KES 3,500
• Safari tour · KES 25,000
• Spa (2 massages) · KES 8,000
• Dining · KES 15,000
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

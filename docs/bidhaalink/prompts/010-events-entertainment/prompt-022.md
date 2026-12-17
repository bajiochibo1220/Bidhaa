# Prompt 022 — 10. AI TEST CASES:

> Source prompt number: 18. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Events and Entertainment from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 38–41.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
10. AI TEST CASES:
- "jazz concert in Nairobi this weekend" → matching events
- "Compare the two concerts" → side-by-side
- "Total cost for Blankets & Wine" → ticket + transport + food
- "Find events near my favourites" → recommendations
- "What's on tonight?" → list
11. LIVE STREAM INTEGRATION:
- Events with live stream enabled
- Purchase live stream access
- Watch live or later
- Chat with other viewers
- Reactions
12. SPONSOR VISIBILITY:
- Sponsor logos on event page
- Sponsor mentions in feed
- Post-event sponsor report (reach, impressions, engagement)
13. TESTS:
- Integration: event posted → matching attendees notified
- Integration: ticket sale alert → interested users notified
- Integration: requirement → businesses
- E2E: full flow from event to ticket to check-in to recap
CONFIRMATION:
Report files, content types, tests, KPIs, screenshots.
EXPECTED LAYOUT
Phone — Event in Feed:
text
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Blankets & Wine 3 · 2h n
n EVENT n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n [Event image carousel] n
n n
n Blankets & Wine n
n Sat, Nov 15 · 2pm · KICC n
n From KES 2,500 n
n n
n Lineup: Sauti Sol, n
n Nyashinski, H_art the Band n
n n
n [ Buy Tickets] [ Talk] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n 456 34 89 n 45n
n Interested Going n
n Save to Favourites n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn

Phone — AI Event Discovery:
text
← AI Assistant
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
You: Jazz concert in Nairobi
this weekend
AI: Here are matching events:
1. Jazz at the Market
Sat, Nov 15 · 7pm
Sarit Centre
KES 1,500
[View] [Buy]
2. Nairobi Jazz Festival
Sun, Nov 16 · 3pm
Uhuru Gardens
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

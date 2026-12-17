# Prompt 040 — CONFIRMATION

> Source prompt number: 33. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 83–85.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Full reel creation
- Full live stream
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CONFIRMATION
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Report:
1. Stories work
2. Reels work
3. Live works
4. Tests pass
5. Screenshots
EXPECTED LAYOUT
Phone — Stories rail:
text
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n n
n + Aga UoN Tech Jane Med n
n You n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Phone — Story viewer:
text
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n nnnnnnnnnnnnnnnnnnnnnnnnnn n
n Aga Khan · 2h 5 n
n n
n [Full-screen story] n
n n
n n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n [Reply to story...] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Phone — Reels:
text
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n n
n [Full-screen video] n
n n
n 198.7Kn
n 5.6K n
n 14.8K n
n nn 1.8K n
n Add n
n Talk n
n Save n
n @techhub 3 n
n Lenovo ThinkPad 4GB RAM 45kn
n Original · TechHub n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Phone — Live:
text
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n LIVE · 1,234 watching 5 n
n n

n [Live video feed] n
n n
n n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Chat: n
n Jane: Great product! n
n John: How much? n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n [Say something...] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
EXPECTED FUNCTIONALITY
•
Stories expire after 24h
•
Stories auto-advance
•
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

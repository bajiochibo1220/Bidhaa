# Prompt 075 — - PATCH /API/HANDOFFS/:ID (ADMIN)

> Source prompt number: 56. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 120–122.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- PATCH /api/handoffs/:id (admin)
- DELETE /api/handoffs/:id (admin)
- POST /api/handoffs/:id/click (log)
- GET /api/handoffs/clicks/:id (analytics)
8. Events:
- handoff.created
- handoff.clicked
- handoff.disclaimer.accepted
9. Analytics:
- Clicks per handoff
- Conversion rate
- Popular handoffs
- Traffic source pages
10. Return-to-context:
- User clicks handoff → external system in new tab
- User returns to platform tab → still at exact spot
- No state loss
11. Security:
- HTTPS only
- Domain whitelist
- No PII in query string
- Malware scan on registration
- Periodic re-verification
Build with tests. Confirm with demo:
- Institution adds handoffs (Student Portal, E-Learning, Fees)
- User taps Student Portal → disclaimer → accept → redirect
- User returns → back at exact spot
- Click logged
Report files, API, hooks, components, tests, KPIs.
EXPECTED LAYOUT

Phone — Handoff on Institution Profile:
text
← University of Nairobi 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Quick Actions:
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Student Portal n
n Log in to your account n
n [Open →] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n E-Learning n
n Courses, materials n
n [Open →] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Fee Payment n
n Pay your fees online n
n [Open →] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Results Portal n
n Check your results n
n [Open →] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Phone — Handoff Disclaimer:
text
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n You are leaving Platform n
n n
n You will be redirected to n
n University of Nairobi's n
n own Student Portal. n
n n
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

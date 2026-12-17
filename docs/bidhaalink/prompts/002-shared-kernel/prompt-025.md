# Prompt 025 — - RATE LIMITING

> Source prompt number: 23. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 37–39.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Rate limiting
- Fraud detection hooks

- Webhook verification for provider callbacks
10. Reconciliation:
- Daily reconciliation with providers
- Alerts for mismatches
- Admin dashboard for finance (private to Super Admin per finance privacy rule)
11. UI — Wallet at /account/wallet:
- PHONE: balance card at top, quick actions (Add, Pay, Send), recent transactions list,
filter by category
- DESKTOP: two-column layout, left balance + methods, right transactions table
12. Tests:
- Unit: transaction lifecycle
- Integration: top-up → pay → refund
- Integration: cross-category payment
- E2E: user tops up → pays for Health → pays for Education → sees history
Confirm with demo:
- User adds KES 10,000 via M-Pesa → balance updated
- User pays KES 3,000 for Health → transaction logged
- User pays KES 500 for Beauty → transaction logged
- User filters by Health → only Health
- Business refunds → user's balance updated → receipt
Report files, API, hooks, tests, KPIs.
EXPECTED LAYOUT
Phone — Wallet:
text
← Wallet
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnn
n Balance n
n KES 12,500.00 n
n n
n [+ Add] [Send] [Pay] n
nnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[All] [Health] [Edu] [Shop]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Today
n Aga Khan · Health -3,000
n Top up · M-Pesa +10,000
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Yesterday
n Glow Salon · Beauty -500
n UoN · Education -45,000
Desktop — Wallet:
text
Wallet
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Balance: KES 12,500 | Transactions
Currency: KES | [All][Health][Edu][Shop]
Payment Methods | Date | Description | Amount
• M-Pesa ····1234 | Jan 15 | Aga Khan | -3,000
• Card ····5678 | Jan 15 | Top up | +10,000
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

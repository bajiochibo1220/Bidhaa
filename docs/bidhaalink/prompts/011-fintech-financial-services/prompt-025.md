# Prompt 025 — LICENSE VERIFICATION UI:

> Source prompt number: 23. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of FinTech and Financial Services from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 46–49.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
LICENSE VERIFICATION UI:
Every institution shows:
- License number
- Regulator (with link to regulator website)
- Verified badge
- License valid until
HANDOFFS UI:
Same pattern as other categories:
- Modal with disclaimer
- Redirect to institution
- Log click
- Return-to-context
RESPONSIBLE LENDING UI:
Every loan product shows:
- Interest rate
- Fees
- Total Cost of Credit
- Example: "Borrow KES 10,000 for 30 days = repay KES 11,500"
- Warning if cost > 30% APR
- Alternative suggestions
RESPONSIBLE GAMBLING UI:
Every betting site shows:
- License number (BCLB)
- Responsible gambling tools
- Age verification (18+)

- Spending limits
- Self-exclusion option
- Helpline numbers
- "Gambling is not a way to make money" warning
TESTS:
- Integration: each page loads
- E2E: search "all banks" → all banks
- E2E: compare 3 banks → side-by-side
- E2E: compare loans → total cost shown
- E2E: remittance comparison → best rate
- E2E: financial dashboard → bills, loans, insurance visible
- E2E: responsible gambling tools work
- E2E: handoff → disclaimer → return
CONFIRMATION:
Report files, pages, tests, KPIs, screenshots.
EXPECTED LAYOUT
Phone — FinTech Homepage:
text
Nairobi EN
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[ Search banks, loans, insurance...]
[Banks][Loans][Insurance][Invest]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Financial Dashboard
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Next bill: KPLC KES 1,200 n
n Due: Nov 20 (5 days) n
n [Pay] [See all] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Loan due: Fuliza KES 2,500 n
n Due: Nov 15 (tomorrow) n
n [Pay] [See all] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Insurance renewal: Auto n
n Due: Dec 1 · KES 5,000 n
n [Renew] [See all] n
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

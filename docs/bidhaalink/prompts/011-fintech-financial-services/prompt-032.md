# Prompt 032 — 10. HANDOFF MANAGEMENT

> Source prompt number: 29. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of FinTech and Financial Services from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 63–65.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Betting odds updates (with responsible gambling)
- Success stories
10. HANDOFF MANAGEMENT
Each sub-type has its own handoff types:
- Bank: Online Banking, Mobile Banking, Register, Loan Application, Card Application,
Report Lost Card, Branch Locator, ATM Locator, Statements
- Insurance: Get a Quote, Buy Policy, File a Claim, Login
- Lending: Apply, Login, Repay
- Betting: Bet, Login, Deposit, Withdraw
- Investment: Invest, Login, Portfolio
- Money Transfer: Send, Track
- Payment Gateway: Sign Up, Dashboard
- Digital Wallet: Login, Send, Pay, Withdraw
- etc.
11. TESTS
- Integration: create product → appears on public
- Integration: rate update → public updated
- Integration: compliance data → displayed
- Integration: responsible tools enforced
- E2E: full flow from profile setup to product listing to handoff
CONFIRMATION:
Report files, pages, tests, KPIs, screenshots.
EXPECTED LAYOUT
Desktop — Bank Dashboard:
text
Equity Bank · Dashboard
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Profile views: 45,234
Product views: 12,450
Handoff clicks: 892
Rating: 4.5H
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Quick Actions:
[Profile][Accounts][Loans][Cards]
[Rates][Branches][Handoffs][Compliance]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Handoff Analytics:
Online Banking: 456 clicks
Mobile Banking: 234 clicks
Loan Application: 120 clicks
Branch Locator: 82 clicks
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Compliance:
License: CBK/2015/0023 3
Valid until: Dec 31, 2026
Regulator: Central Bank of Kenya
[View compliance report]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Recent Activity:

• New review (5H) from Jane D.
• Products updated: 3 accounts, 5 loans
• Rates updated: savings 8.5%
Desktop — Lending Dashboard:
text
TALA · Dashboard
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Profile views: 23,456
Product views: 8,234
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

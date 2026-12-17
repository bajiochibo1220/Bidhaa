# Prompt 024 — - NEW PROVIDERS CAN BE ADDED WITHOUT CHANGING CORE

> Source prompt number: 22. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 34–37.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- New providers can be added without changing core
3. Transaction types:
- top_up — add funds
- payment — pay for product/service
- refund — refund a payment
- transfer_in/out — transfer between wallets
- subscription — recurring
- donation — donate to cause
- tip — tip provider
- payout — payout to business/user
4. Cross-category namespacing:
- Every transaction tagged by category
- Users filter transactions by category
- Businesses see only transactions in their category
5. Wallet service:
- getWallet(userId or businessId) — returns balance
- topUp(userId, amount, method) — adds funds
- pay(userId, amount, method, category, reference) — charges
- refund(transactionId, reason) — refunds
- payout(businessId, amount, method) — pays out
- listTransactions(userId, filters) — history
- generateReceipt(transactionId) — PDF
6. Hooks:
- useWallet() — balance, currency

- useWalletTransactions(filters) — history
- usePaymentMethods() — saved methods
- usePayment() — initiate
- useTopUp() — add funds
- useRefund() — refund
7. API:
- GET /api/wallet/me
- GET /api/wallet/transactions
- POST /api/wallet/topup
- POST /api/wallet/pay
- POST /api/wallet/refund
- POST /api/wallet/payout
- GET /api/wallet/receipt/:id
- GET /api/wallet/methods
- POST /api/wallet/methods
- DELETE /api/wallet/methods/:id
- POST /api/wallet/subscriptions
- GET /api/wallet/subscriptions
8. Events:
- wallet.topup.completed
- wallet.payment.completed
- wallet.payment.failed
- wallet.refund.completed
- wallet.payout.completed
- wallet.subscription.created
- wallet.subscription.cancelled
9. Security:
- PCI compliance (never store raw card data — use provider tokens)
- Tokenization for all methods
- 3D Secure where required
- Idempotency keys for all payment operations
- Encrypted at rest and transit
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

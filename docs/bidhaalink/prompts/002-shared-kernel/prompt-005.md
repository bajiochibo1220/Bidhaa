# Prompt 005 — 3.3 WALLET — THE ONE BALANCE

> Source prompt number: 5. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 6–7.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Time — Consent expires; can be time-bound
Emergency Break-Glass
For life-threatening situations, a provider can break glass to access patient data. Every
break-glass is logged with reason. Patient is notified after. Reviewed within 24 hours.
3.3 Wallet — The One Balance
What It Is
One wallet across all categories. One balance. One transaction history. One set of payment
methods.
Why It Matters
Users do not want 20 wallets. They want one. When they pay for a doctor, a course, a salon,
a product, a bank fee — all from one wallet.
What It Contains
•
Wallet — user_id or business_id, currency, balance, status
•
WalletTransaction — type (top_up, payment, refund, transfer, subscription,
donation, tip, payout), amount, currency, category, reference, status
•
PaymentMethod — card, M-Pesa, PayPal, bank_account, wallet_balance
•
Receipt — PDF for every completed transaction
•
Subscription — recurring payments
Providers

Stripe, M-Pesa, Airtel Money, PayPal, bank transfer, wallet balance. New providers plug in.
Cross-Category Namespacing
Every transaction is tagged by category. Users can filter: "Show me all Health payments."
"Show me all Education payments."
3.4 Inbox — The One Message Stream
What It Is
One inbox across all categories. Threads from every category. Pluggable channels.
Why It Matters
Users do not want 20 message streams. They want one. When they message a doctor, a
teacher, a shop, a bank — all in one place.
What It Contains
•
Thread — participants, category, context, last message
•
ThreadParticipant — user_id or business_id, role, joined, last read
•
Message — sender, content, attachments, status, timestamps
•
MessageReadReceipt — read tracking
Channels
In-app (default), SMS, Email, WhatsApp, Push, Voice, Video. Adapters plug in.
"Let's Talk" from Feed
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

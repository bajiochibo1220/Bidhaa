# Prompt 006 — WHAT THEY OFFER:

> Source prompt number: 6. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of FinTech and Financial Services from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 10–12.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Handoffs (Invest, Login, Portfolio)
7. Money Transfer / Remittance
Remittance services — Western Union, MoneyGram, World Remit, Wave, Sendwave,
Remitly, M-Pesa Global, Mama Money, etc.
What they offer:
•
International money transfers (send/receive)
•
Cross-border payments
•
Currency conversion

•
Mobile money transfers
•
Bank transfers
•
Cash pickup
•
Door delivery
Data model:
•
Service profile
•
Countries served
•
Rates (fees, FX markup)
•
Transfer times
•
Limits
•
Requirements
•
Reviews
•
Handoffs (Send, Receive, Track)
8. Payment Gateway / Merchant Acquiring
Payment gateways — Stripe, Paystack, Flutterwave, Pesapal, M-Pesa (Lipa na M-Pesa),
DPO, Interswitch, Cellulant, etc.
What they offer:
•
Online payments
•
Mobile money payments
•
Card payments
•
Bank transfers
•
QR code payments
•
POS (point of sale)
•
Invoicing
•
Subscriptions
•
Merchant dashboards
•
Payment links
Data model:
•
Gateway profile
•
Payment methods supported
•
Fees
•
Integration options

•
Requirements
•
Reviews
•
Handoffs (Sign Up, Dashboard, Documentation)
9. Digital Wallet / Mobile Money
Digital wallets and mobile money — M-Pesa, Airtel Money, T-Kash, Tala Wallet, etc.
What they offer:
•
Send money
•
Receive money
•
Pay bills
•
Buy airtime
•
Withdraw cash
•
Deposits
•
Savings (M-Shwari, Fuliza)
•
Loans (M-Shwari, Fuliza)
•
Merchant payments
•
International transfers
•
Insurance (M-Pesa + insurance)
•
Investment (M-Pesa Ziidi)
•
Betting (M-Pesa + betting sites)
•
Government services (Hustler Fund)
•
Loyalty (Bonga Points)
Data model:
•
Wallet profile
•
Features
•
Fees
•
Limits
•
Requirements
•
Reviews
•
Handoffs (Login, Send, Pay, Withdraw, Save, Borrow)
10. Lending (Digital Lenders & Loan Apps)
Lending companies — traditional lenders, digital lenders (TALA, Branch, Zenka, Okash,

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

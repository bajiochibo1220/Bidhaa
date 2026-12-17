# Prompt 010 — EVERY PAYMENT USES WALLET

> Source prompt number: 10. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of FinTech and Financial Services from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 20–23.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Every payment uses Wallet
•
Every requirement (laptop, treatment, farm input) links to FinTech for
loans/insurance
•
Every event has insurance
•
Every property has mortgage
•
Every vehicle has auto insurance

•
Every business has business banking
10. Trust & Security
•
Only licensed institutions listed
•
License verification with regulators
•
Ratings and reviews
•
Data protection
•
No money held by platform
•
Handoffs with disclaimer
What FinTech Does NOT Do
The platform does NOT:
•
Hold money on behalf of users
•
Process transactions
•
Lend money
•
Insure
•
Broker trades
•
Operate betting
•
Hold financial assets
•
Do KYC/AML (the institutions do this)
•
Handle deposits or withdrawals
•
Take commissions on loans (unless disclosed)
•
Recommend specific investments
The platform DOES:
•
Aggregate institutions
•
Show products and rates
•
Compare options
•
Enable discovery
•
Hand off to licensed institutions
•
Educate users
•
Provide tools (calculators, dashboards)
•
Protect users (responsible lending/gambling)
The Admin Model
Each of the 15 sub-types has its own admin because the workflow is fundamentally

different.
For Banks:
•
Profile Manager
•
Products Manager
•
Rates Manager
•
Branch Manager
•
Marketing Manager
•
Customer Service Manager
For Insurers:
•
Products Manager
•
Underwriting Manager (for quote flow)
•
Claims Manager (for claim status)
•
Marketing Manager
•
Customer Service Manager
For Lenders:
•
Loan Products Manager
•
Underwriting
•
Collections (public-facing)
•
Marketing Manager
•
Customer Service Manager
For Betting Sites:
•
Odds Manager
•
Marketing Manager
•
Responsible Gaming Officer (mandatory)
•
Customer Service Manager
For Investment Firms:
•
Products Manager
•
Portfolio Manager (public-facing)
•
Research Analyst
•
Marketing Manager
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

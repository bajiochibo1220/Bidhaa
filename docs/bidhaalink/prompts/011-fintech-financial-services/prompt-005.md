# Prompt 005 — WHAT THEY OFFER:

> Source prompt number: 5. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of FinTech and Financial Services from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 7–10.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
typically unregulated but very common.
What they offer:
•
Group savings
•
Merry-go-round (rotating savings)
•
Table banking
•
Group loans
•
Investment clubs
•
Welfare funds
Data model:
•
Chama profile
•
Membership
•
Contribution schedule
•
Payout schedule
•
Group loans
•
Reviews
•
Handoffs (Join, Member Portal)
•
Note: This sub-type is used to formalize chamas — helping them open accounts,
register, get visibility, and manage members
5. Insurance
Insurance providers — health, life, auto, home, crop, livestock, business, travel,
education, funeral, microinsurance.
What they offer:

•
Health insurance (individual, family, group)
•
Life insurance (term, whole life, endowment)
•
Auto insurance (comprehensive, third party)
•
Home insurance
•
Crop insurance (for farmers)
•
Livestock insurance
•
Business insurance (fire, liability, theft)
•
Travel insurance
•
Education insurance (save for school fees)
•
Funeral insurance (very common)
•
Microinsurance (small premium, small cover)
•
Marine insurance
•
Marine cargo
Data model:
•
Insurance company profile
•
Insurance products (per category)
•
Premium rates
•
Coverage details
•
Exclusions
•
Claim process
•
Requirements
•
Reviews
•
Handoffs (Get a Quote, Buy Policy, File a Claim, Login)
6. Investment Firm
Investment firms — mutual funds, money market funds, REITs, unit trusts, hedge funds,
private equity, crypto funds.
What they offer:
•
Money Market Funds (MMF)
•
Unit Trusts
•
Mutual Funds (equity, bond, balanced)
•
Real Estate Investment Trusts (REITs)
•

Bond funds
•
Equity funds
•
Dollar funds
•
Crypto funds (regulated ones)
•
Wealth management
•
Portfolio management
•
Robo-advisory
Data model:
•
Firm profile
•
Investment products (with returns, minimums, fees, risk level)
•
Historical returns
•
Reviews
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

# Prompt 037 — 10. AI TEST CASES

> Source prompt number: 33. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of FinTech and Financial Services from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 72–74.

FEATURES AND EXACT REQUIREMENTS TO BUILD:
- "I need a laptop for my course" → Education requirement → FinTech loan
- "I need to pay for surgery" → Health requirement → FinTech loan/insurance
- "I need crop insurance" → Agriculture requirement → FinTech insurance
- "I need auto insurance" → Automotive requirement → FinTech insurance
- "I need to pay my kid's school fees" → Education requirement → FinTech loan
- "I need to send money home" → FinTech remittance
10. AI TEST CASES
- "What's the cheapest loan for KES 50,000?" → comparison
- "Explain compound interest" → plain language
- "What's the best insurance for my car?" → comparison
- "How much will I pay in total for this loan?" → total cost
- "Send money to Uganda" → remittance comparison
- "Best savings account" → comparison
- "What's the exchange rate?" → current rates
- "Compare these 3 banks" → side-by-side
- "Is this a scam?" → scam detection
- "I'm drowning in debt" → debt counseling
11. RESPONSIBLE LENDING TOOLS
- Total Cost of Credit calculator
- Debt-to-income calculator
- Over-indebtedness warnings
- Debt counseling links
- Predatory lender warnings
12. RESPONSIBLE GAMBLING TOOLS
- Spending limits
- Self-exclusion
- Reality checks
- Helplines
- Statistics
- Getting help
13. TESTS
- Integration: rate update → notified
- Integration: bill reminder → notified
- Integration: loan comparison → total cost shown
- Integration: AI explains compound interest
- Integration: AI refuses gambling encouragement
- E2E: full flow from AI to comparison to handoff
- E2E: cross-category (education → loan)
CONFIRMATION:
Report files, content types, tests, KPIs, screenshots.
EXPECTED LAYOUT
Phone — Rate Update in Feed:
text
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n NCBA Bank 3 · 2h n
n RATE UPDATE n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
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

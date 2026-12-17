# Prompt 013 — FINTECH VISION & MAPPING

> Source prompt number: 65. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

THE PROMPT
text
The kernel, social feed, Health, Education, Agriculture, Real Estate, Hospitality, Travel, and
Events are complete.
NOW START THE FINTECH & FINANCIAL SERVICES CATEGORY.
GOES IN: /categories/fintech
PURPOSE: Register FinTech as a sub-typed category with 15 sub-types. Create data
models. Register with Category Registry, Social Feed, Matching Engine, Search. Seed data.
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
FINTECH VISION & MISSION
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
VISION:
Give every person, in every country, at every income level, one place to discover, compare,
and reach every financial service they need — bank accounts, loans, insurance,
investments, remittances, betting (with responsibility), bill payments, and more — with

transparency, trust, and financial literacy.
MISSION:
- Aggregate every licensed financial institution in one place
- Compare products and rates side-by-side
- Enable discovery with a financial dashboard
- Hand off to licensed institutions (platform does not hold money)
- Protect users with responsible lending and gambling tools
- Educate users with plain-language financial literacy
- Cross-link with all other categories (every requirement links to FinTech)
FINTECH HAS 15 SUB-TYPES:
1. Bank (traditional + digital + neobank)
2. Microfinance
3. SACCO
4. Chama / Group Savings
5. Insurance
6. Investment Firm
7. Money Transfer / Remittance
8. Payment Gateway / Merchant Acquiring
9. Digital Wallet / Mobile Money
10. Lending (digital lenders, loan apps)
11. Forex / Trading
12. Stock Broker
13. Pension Fund
14. Betting & Gaming
15. Bill Payment Services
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

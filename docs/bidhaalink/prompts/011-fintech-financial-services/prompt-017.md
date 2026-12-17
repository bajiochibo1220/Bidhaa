# Prompt 017 — (CARD/MOBILE/BANK/QR), FEES (JSON), INTEGRATIONOPTIONS[],

> Source prompt number: 16. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

DOCUMENTATIONURL, LINKTOSIGNUP
OBJECTIVE: Build the following bounded part of FinTech and Financial Services from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 32–34.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
(card/mobile/bank/qr), fees (JSON), integrationOptions[], documentationUrl, linkToSignup
- DigitalWalletProduct: id, institutionId, name, features[] (send/receive/pay-bills/buy-
airtime/withdraw/save/borrow/insurance/investment/betting), fees, limits, requirements[],
linkToLogin
- LendingProduct (digital lenders): id, institutionId, name, amountMin, amountMax,
interestRate, interestType, termDays, fees, totalCostOfCredit, disbursementTime,
requirements[], linkToApply

- ForexInstrument: id, institutionId, type (currency-pair/crypto/commodity/stock), symbol,
spread, leverage, fees, linkToTrade
- StockListing: id, institutionId (broker), symbol, name, exchange, sector, price, change24h,
linkToTrade
- PensionPlan: id, institutionId, type (employer-scheme/individual-
pension/annuity/income-drawdown), name, returns, fees, eligibility, linkToJoin
- BettingOperatorProduct: id, institutionId, betType
(sports/casino/virtual/live/jackpot/aviator/keno/lottery), sportsCovered[], oddsFormat,
bonuses, paymentMethods[], responsibleGaming[] (limits/self-exclusion/helplines),
linkToBet
- BillPaymentProduct: id, institutionId, billers[] (KPLC, water, DSTV, school, etc.), fees,
paymentMethods[], linkToPay
- BillerProduct: id, billerName, category
(electricity/water/tv/rent/school/government/insurance), accountNumberFormat,
paymentChannels[], linkToPay
3. REGISTER CATEGORY
registry.registerCategory({
name: "FinTech & Financial Services",
slug: "fintech",
icon: " ",
hasSubTypes: true,
subTypes: [
"bank", "microfinance", "sacco", "chama", "insurance",
"investment", "money-transfer", "payment-gateway",
"digital-wallet", "lending", "forex", "stock-broker",
"pension", "betting", "bill-payment"
],
roleTypes: {
"bank": ["Super Admin", "Profile Manager", "Products Manager", "Rates Manager", "Branch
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

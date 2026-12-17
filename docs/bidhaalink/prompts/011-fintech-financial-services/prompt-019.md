# Prompt 019 — { NAME: "PRODUCTANNOUNCEMENT", CARDTYPE: "PRODUCT", ACTIONS:

> Source prompt number: 18. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

["LEARN", "APPLY"] },
OBJECTIVE: Build the following bounded part of FinTech and Financial Services from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 35–36.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
{ name: "ProductAnnouncement", cardType: "product", actions: ["learn", "apply"] },
{ name: "FinancialTip", cardType: "article", actions: ["read", "save"] },
{ name: "MarketUpdate", cardType: "market_update", actions: ["read", "save"] },
{ name: "RateUpdate", cardType: "rate_update", actions: ["view", "save"] },
{ name: "RegulatoryNotice", cardType: "alert", actions: ["learn"] },

{ name: "BettingOddsUpdate", cardType: "odds", actions: ["view"] }, // with responsible
gambling
{ name: "InsuranceClaimStory", cardType: "user_post", actions: ["like", "comment",
"share"] },
{ name: "InvestmentSuccessStory", cardType: "user_post", actions: ["like", "comment",
"share"] }
]);
5. REGISTER REQUIREMENT TEMPLATES
Finance-related requirements that link from other categories:
- Loans (link from Health, Education, Agriculture, etc.)
- Insurance (from Health, Education, Agriculture, Real Estate, Travel, etc.)
- Mortgages (from Real Estate)
- Business loans (from all business categories)
- Student loans (from Education)
- Crop insurance (from Agriculture)
- Auto insurance (from Automotive)
- Travel insurance (from Travel)
- Property insurance (from Real Estate)
- Event insurance (from Events)
- Health insurance (from Health)
- Life insurance (from everywhere)
6. REGISTER ENTITIES WITH SEARCH
FinancialInstitution, Product, Rate, Branch, LiteracyContent, Calculator
7. SEED DATA
Seed 15 regulators:
- CBK, SASRA, IRA, CMA, RBA, BCLB, FRC, ODPC, and equivalents in other countries
Seed institutions per sub-type (Kenya-focused):
- 10 banks (Equity, KCB, Co-op, Absa, StanChart, NCBA, DTB, I&M, Family, Stanbic)
- 3 digital banks (Loop, StanChart SC Mobile, Absa)
- 5 microfinance (KWFT, Faulu, SMEP, Rafiki, U&I)
- 5 SACCOs (Mwalimu, Safaricom, Stima, Kenya Police, Harambee)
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

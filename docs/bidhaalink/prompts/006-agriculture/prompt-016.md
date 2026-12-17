# Prompt 016 — - COOPERATIVECONTRIBUTION: ID, MEMBERID, TYPE

> Source prompt number: 15. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

(MONEY/PRODUCE/LABOR), AMOUNT, DATE
OBJECTIVE: Build the following bounded part of Agriculture and Farming from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 27–29.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- CooperativeContribution: id, memberId, type (money/produce/labor), amount, date
- CooperativeDistribution: id, memberId, amount, reason, date
- CooperativeMeeting: id, cooperativeId, date, agenda, attendees[], minutes, decisions
- CooperativeVote: id, meetingId, proposal, votesFor, votesAgainst, result
Certifications & Financial:
- Certification: id, farmId or cooperativeId, type (organic/fair_trade/globalGAP), issuedBy,
validUntil, documentUrl
- StorageFacility: id, name, locationId, capacity, temperatureControlled, pricePerKgPerDay,
status
- TransportProvider: id, name, vehicleType, capacityKg, coverageArea, pricePerKm, status
- AgriculturalLoan: id, farmerId, lenderId, amount, interestRate, purpose, disbursedAt,
repaymentSchedule, status

- CropInsurance: id, farmerId, insurerId, crop, coverage, premium, policyNumber, status
- LivestockInsurance: same
Requirements & Handoffs:
- RequirementTemplate (agriculture): seeds, fertilizer, irrigation, tractor, storage, transport,
packaging, loans, insurance, etc.
- HandoffLink (agriculture): Farm Management System, Weather Integration, Sales Portal,
Financial System, Compliance System
3. REGISTER AGRICULTURE WITH CATEGORY REGISTRY
registry.registerCategory({
name: "Agriculture & Farming",
slug: "agriculture",
icon: " ",
hasSubTypes: false,
roleTypes: [
"Super Admin (Farm Owner / Cooperative Chairman)",
"Farm Manager",
"Plot Manager",
"Crop Manager",
"Livestock Manager",
"Input Manager",
"Equipment Manager",
"Harvest Manager",
"Sales Manager",
"Buyer Relations Manager",
"Weather & Data Manager",
"Disease & Pest Manager",
"Certification Manager",
"Storage Manager",
"Transport Manager",
"Workers Supervisor",
"Cooperative Manager",
"Membership Manager",
"Shares Manager",
"Shared Equipment Manager",
"Bulk Sales Manager",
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

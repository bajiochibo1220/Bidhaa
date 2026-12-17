# Prompt 004 — PLUS: FINANCIAL TRACKING, COMPLIANCE, CERTIFICATIONS, BUYER

> Source prompt number: 4. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

RELATIONSHIPS
OBJECTIVE: Build the following bounded part of Agriculture and Farming from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 5–7.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Plus: financial tracking, compliance, certifications, buyer relationships
Their admin: Super Admin + full cascade
Cooperatives
Their needs:
•
Manage members, shares, contributions
•
Shared equipment booking
•
Bulk selling
•
Distribution of proceeds
•
Meetings and voting
•
Group certification
Their admin: Cooperative-specific with Cooperative Manager, Membership Manager,
Shares Manager, Shared Equipment Manager, Bulk Sales Manager, Distribution Manager,
Meetings Manager, Training Manager, Certification Manager
Agri-Input Suppliers
Their needs:
•
Reach farmers
•
List products
•
Verify to prevent fakes
•
Manage orders and delivery
Their admin: Retail Admin (shared) with agriculture-specific fields
Equipment Dealers
Their needs:
•
List tractors, harvesters, irrigation
•
Set availability
•
Accept bookings
•
Manage operators
•
Get paid per job
Their admin: Service Admin (shared) with agriculture-specific fields
Buyers
Their needs:
•
Find produce at right quality, quantity, location, time

•
Negotiate with farmers
•
Arrange logistics
•
Pay
Their admin: Buyer account (light — mostly discovery + Let's Talk)
Extension Officers
Their needs:
•
Reach thousands of farmers
•
Post advisories and alerts
•
Run training
•
Track engagement
Their admin: Specialized (advisory composer, alert broadcaster, training manager)
Financial Institutions
Their needs:
•
Reach farmers
•
Offer loans, insurance
•
Score credit
Their admin: FinTech sub-type (bank, microfinance, insurance)
External Systems (Weather, Disease, Market)
Their needs:
•
Reach farmers
•
Get verified
•
Log clicks
Their admin: External System Partner account
PART 4 — THE UNIQUE PATTERNS IN AGRICULTURE
Pattern 1 — External Verified System Links (The Killer Pattern)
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

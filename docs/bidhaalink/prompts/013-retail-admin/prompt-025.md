# Prompt 025 — • NEW PRODUCT: BLACK LEATHER JACKET

> Source prompt number: 22. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Retail Admin - Shared Across Eight Categories from scratch, in the new
BidhaaLink monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 49–52.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
• New product: Black Leather Jacket
Desktop — Retail Dashboard (Food):
text
Fresh Grocers · Dashboard
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Products: 1,234
Orders Today: 89
Revenue Today: KES 156,000
Cold Chain: 3 All compliant
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Quick Actions:
[Products][Inventory][Orders][Expiry Alerts]
[Promotions][Customers][Analytics]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Expiry Alerts:
Tomatoes (batch B234) — expires in 2 days (45 kg)
Milk (batch M567) — expires in 3 days (120 L)
[Discount these items]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Delivery Time Slots Today:
8-10am: 23 orders
12-2pm: 34 orders

4-6pm: 22 orders
6-8pm: 10 orders
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Recent Activity:
• New order: Jane D. (12 items)
• Substitution: Milk → Almond Milk
• New product: Organic Kale
Desktop — Retail Dashboard (Technology):
text
TechHub · Dashboard
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Products: 456
Orders Today: 34
Revenue Today: KES 2,450,000
Trade-ins Today: 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Quick Actions:
[Products][Inventory][Orders][Trade-ins]
[Warranties][Promotions][Customers][Analytics]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Top products:
1. iPhone 15 Pro Max — 12 sold
2. Samsung S24 — 8 sold
3. MacBook Air M3 — 5 sold
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Extended Warranties Sold: 8
Setup Services Booked: 12
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Recent Activity:
• New order: Jane D. (iPhone + setup + warranty)
• Trade-in: John S. (iPhone 12 → 15 Pro)
• Low stock alert: MacBook Air M3 (3 left)
Desktop — Category-Specific Product Form (Beauty):
text
Add Product · Beauty & Personal Care
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Basic:
Name: [Nivea Body Lotion]
Description: [..........]
Images: [Upload]
Video: [Upload]
Price: [KES 850]
Currency: [KES n]
Discount: [0%]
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

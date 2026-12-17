# Prompt 004 — FOOD: FOOD SAFETY, EXPIRY, HALAL/KOSHER CERTIFICATION

> Source prompt number: 4. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Retail Admin - Shared Across Eight Categories from scratch, in the new
BidhaaLink monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 6–8.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Food: food safety, expiry, halal/kosher certification
•
Furniture: fire retardant, child safety
•
Appliances: energy rating, safety certification
•
Hardware: material standards, safety
•

Technology: CE/FCC, warranty compliance
•
Sports: safety standards, age restrictions
What Retail Admin Manages
Core:
•
Products (CRUD, variants, images, videos)
•
Inventory (stock, reorder, expiry, multi-location)
•
Orders (receive, process, ship, deliver)
•
Customers (profiles, history, segments)
•
Reviews (respond, moderate)
•
Promotions (discounts, flash sales, bundles, BOGO)
•
Analytics (sales, top products, demographics, conversion)
Advanced:
•
Suppliers (manage vendors)
•
Purchase orders
•
Shipping carriers
•
Tax rules (per country, per category)
•
Multi-currency
•
Multi-language product descriptions
•
Bulk operations (import/export CSV)
•
Scheduled sales
•
Loyalty programs
•
Gift cards
•
Wishlists
•
Cart abandonment recovery
Small vs Full Mode
Small Business Mode:
•
1 admin (Super Admin)
•
Register → Post products → Take orders → Done
•
No cascade
•
Simple analytics
•
Basic shipping
Full Business Mode:
•

Super Admin creates:
o Category Manager (per category, if multiple)
o Store Manager (per location)
o Inventory Manager
o Order Manager
o Shipping Manager
o Customer Service Manager
o Marketing Manager
o Finance Officer (view-only, private)
o HR Manager
•
Cascade enabled
•
Advanced analytics
•
Multiple locations
•
Supplier management
•
Purchase orders
Handoffs for Large Retailers
Large retailers (Naivas, Carrefour, Jumia, etc.) use their own e-commerce systems. The
platform bridges:
•
Shop Online → their e-commerce
•
Track Order → their order tracking
•
Loyalty Program → their loyalty system
•
Return Request → their returns
•
Store Locator → their store finder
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

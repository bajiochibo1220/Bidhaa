# Prompt 008 — MISSION:

> Source prompt number: 7. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Retail Admin - Shared Across Eight Categories from scratch, in the new
BidhaaLink monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 13–15.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
powerful tools to sell products, manage inventory, process orders, and grow. One admin.
Eight categories. Category-specific fields injected automatically.
MISSION:
- Small businesses: register, post products, take orders, done
- Large businesses: cascade with Category Managers, Store Managers, etc.
- Category-specific fields (size for clothing, expiry for food, specs for tech)
- Category-specific badges (Cruelty-Free, Organic, New Arrival, etc.)
- Category-specific order flows (delivery, assembly, installation, cold chain)
- Category-specific return policies
- Category-specific shipping rules
- Category-specific compliance (FDA, KEBS, CE, FCC, etc.)
- Handoffs for large retailers (their own e-commerce systems)
- Cross-category requirements (delivery, installation, warranty, financing)
RETAIL ADMIN HAS NO SUB-TYPES (but adapts to 8 categories):
- Base schema (products, orders, inventory, customers)
- Injected category fields

- Injected category badges
- Injected category order flows
- Injected category returns
- Injected category shipping
- Injected category compliance
FINANCE PRIVACY (universal):
- No Finance Admin ever created
- Finance private to Super Admin
UNIQUE PATTERNS:
1. Shared admin across 8 categories
2. Declarative category-specific fields
3. Category-specific badges
4. Category-specific order flows
5. Category-specific returns
6. Category-specific shipping rules
7. Category-specific compliance
8. Handoffs for large retailers
9. Small mode (1 admin) vs Full mode (cascade)
10. Cross-category requirements
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CATEGORY-SPECIFIC CONFIGURATIONS
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Each of the 8 categories has a configuration:
1. BEAUTY & PERSONAL CARE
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

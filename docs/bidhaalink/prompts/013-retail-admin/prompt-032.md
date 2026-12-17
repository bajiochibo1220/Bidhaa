# Prompt 032 — CATEGORY-SPECIFIC BADGES SHOWN

> Source prompt number: 28. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Retail Admin - Shared Across Eight Categories from scratch, in the new
BidhaaLink monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 66–67.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Category-specific badges shown
•
AI shopping works across categories

•
Cross-sell works
•
Bundle suggestions work
•
Food shopping list works
•
Quote builds with cross-category items
•
Matching fires notifications
•
Cart abandonment recovery works
KPIs
•
Content posted: ≥ 30% of businesses
•
Feed engagement: ≥ 5%
•
Product views: ≥ 60%
•
Add-to-cart rate: ≥ 5%
•
Requirement link: ≥ 25%
•
Match → notification: ≥ 70%
•
AI shopping: ≥ 40%
•
Cross-sell conversion: ≥ 10%
•
Cart abandonment recovery: ≥ 15%
•
Quote accuracy: 100%
RETAIL ADMIN COMPLETE
After Phase 12, Retail Admin is fully built:
•
Prompt 74: Vision & Mapping (Retail Admin shared by 8 categories,
CategoryConfigs, seed data)
•
Prompt 75: Public View (category-specific product pages, filters, badges, order
flows)
•
Prompt 76: Admin View (product CRUD with category fields, order processing,
category-specific analytics)
•
Prompt 77: Feed, AI & Matching (8 content types per category, AI shopping,
matching, quote integration)
Retail Admin is now shared by all 8 categories:
1. Beauty & Personal Care
2. Clothing & Footwear
3. Food & Dining (grocery)
4. Furniture & Home Decor
5. Home Appliances & Kitchenware
6. Hardware & Construction (retail)
7. Technology & Electronics
8. Sports & Fitness (equipment)
Retail Admin is at /admin-layouts/retail (NOT in any category folder).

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

# Prompt 002 — THE KERNEL IS NOT THE PRODUCT. THE KERNEL IS THE FOUNDATION ON

> Source prompt number: 2. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

WHICH THE PRODUCT IS BUILT.
OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 2–3.

FEATURES AND EXACT REQUIREMENTS TO BUILD:
The kernel is not the product. The kernel is the foundation on which the product is built.
The product is the aggregation, visibility, and accessibility layer for everything. The kernel is
what makes that possible.
Without the kernel, the product would be 20 disconnected silos. With the kernel, the
product is one unified platform.
PART 2 — THE KERNEL'S DESIGN PRINCIPLES
Principle 1 — Built Once, Used Everywhere
Every kernel component is built once. Every category uses it. No category ever rebuilds a
kernel component.
Principle 2 — Categories Extend, Never Duplicate
Categories add their own data models, admin layouts, content types, and workflows. They
extend the kernel. They never duplicate kernel functionality.
Principle 3 — Categories Never Import From Each Other
Category A never imports from Category B. All cross-category communication happens
through kernel services. This keeps categories loosely coupled and independently
deployable.
Principle 4 — Namespacing
Every route, DB table, API endpoint, and event is namespaced:
•
URLs: /health/..., /education/..., /agriculture/...
•
DB tables: health_facilities, education_courses, agriculture_farms
•
API routes: /api/health/..., /api/education/...
•
Events: health.booking.created, education.enrollment.created
Principle 5 — Plugin Architecture
Every category is a plugin. It registers with the kernel. It follows the kernel's contracts. It
plugs in without modification.
Principle 6 — Independent Evolution
The kernel can evolve without breaking categories. Categories can evolve without breaking
the kernel. Both can be deployed independently.
Principle 7 — Contract-First
Every kernel component has a documented contract (API, hooks, events, types).
Categories code against the contract. The contract is stable.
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

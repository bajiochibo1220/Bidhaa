# Prompt 015 — 3. REGISTER SERVICE ADMIN WITH CATEGORY REGISTRY

> Source prompt number: 14. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Service Admin - Shared Across Seven Categories from scratch, in the new
BidhaaLink monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 23–25.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- specialFeatures (JSON: what's unique to this category)
- RequirementTemplate (service): materials, equipment, transport, insurance, financing,
subcontractors, specialized tools, uniforms, training, certifications
- HandoffLink (service): Book Online, Manage Booking, Loyalty Program, Client Portal, Pay
Bill, Feedback
3. REGISTER SERVICE ADMIN WITH CATEGORY REGISTRY
For each of the 7 categories, register:
registry.registerCategoryAdmin({
category: "beauty" | "food" | "home-improvement" | "hardware" | "sports" | "professional" |
"media",
mode: "service",
adminLayout: "service",
config: {
serviceFields: [...],
bookingFlow: {...},
staffRoles: [...],
compliance: {...},
filters: [...],
searchFacets: [...],
feedCardTemplate: {...},
analyticsMetrics: [...],
specialFeatures: [...]
},
roleTypes: [
"Super Admin",
"Service Manager",

"Location Manager",
"Staff Manager",
"Booking Manager",
"Customer Service Manager",
"Marketing Manager",
"Finance Officer (view-only)"
],
protectedAreas: ["Finance", "Payroll", "Legal", "Cyber Security", "HR Disciplinaries", "Salary
Reviews", "Strategic Plans", "Board Confidential"],
cascadeEnabled: true,
studentAdminAllowed: false
});
4. REGISTER CONTENT TYPES
feed.registerContentTypes for each of the 7 categories:
- ServicePost → ServiceCard
- Availability → ServiceCard (with "SLOTS OPEN" badge)
- Transformation → UserPostCard (before/after)
- Testimonial → UserPostCard
- Promotion → ServiceCard (with SALE badge)
- BehindTheScenes → UserPostCard
- Tutorial → ArticleCard/VideoCard
- PackageDeal → ServiceCard (with package info)
5. REGISTER REQUIREMENT TEMPLATES (30+)
Materials (Retail)
Equipment (Retail)
Transport (Automotive)
Insurance (FinTech)
Financing (FinTech)
Subcontractors (Service)
Specialized tools (Hardware)
Uniforms (Clothing)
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

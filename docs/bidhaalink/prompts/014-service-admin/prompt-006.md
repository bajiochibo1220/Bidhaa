# Prompt 006 — EXAMPLES:

> Source prompt number: 6. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Service Admin - Shared Across Seven Categories from scratch, in the new
BidhaaLink monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 10–12.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Examples:
•
A large salon chain (e.g., "Sarit Hair Salon") → link to their own booking system
•
A restaurant (e.g., "Fogo Gaucho") → link to OpenTable or their own system
•
A law firm → link to their client portal
•
A gym (e.g., "Smart Gyms") → link to their membership system
Cross-Category Requirements
Every service has requirements that link to other categories:
Requirement
Links To
Materials for the job
Retail (Hardware, etc.)
Equipment
Retail (Technology, etc.)
Transport to site
Automotive
Insurance
FinTech
Financing
FinTech
Subcontractors
Other services
Specialized tools
Hardware
Uniforms
Clothing
Training
Education
Certifications
Professional Services
The Feed Content Types
•
ServicePost — "New service now available"
•
Availability — "Slots open this weekend"
•
Transformation — "Before/after with results"
•
Testimonial — "Client review + photo"
•
Promotion — "20% off first booking"
•
BehindTheScenes — "How we prepare"
•
Tutorial — "How to do X at home"
•
PackageDeal — "5 sessions for KES 10,000"
The AI in Service Admin

•
Find services by natural language ("haircut near me this weekend")
•
Recommend services based on needs ("bridal makeup")
•
Suggest complementary services ("after the haircut, try our facial")
•
Estimate total cost (service + travel + materials)
•
Estimate time
•
Compare services/providers
•
Book a service
•
Reschedule
•
Get directions
•
Track booking status
The Matching Engine in Service Admin
•
Service → Customer (service posted → matching customers)
•
Customer → Service (customer needs → matching services)
•
Requirement → Product (service needs → products)
•
Requirement → Other Service (service needs → other services)
•
Availability → Alert (new slot open → waitlisted users notified)
The Favourites in Service Admin
Users save:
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

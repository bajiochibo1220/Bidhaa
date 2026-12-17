# Prompt 019 — - SERVICE TYPE (HAIRCUT, COLOR, FACIAL, MASSAGE, NAILS, MAKEUP),

> Source prompt number: 17. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

STYLIST GENDER, PRICE,
OBJECTIVE: Build the following bounded part of Service Admin - Shared Across Seven Categories from scratch, in the new
BidhaaLink monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 31–33.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Service type (haircut, color, facial, massage, nails, makeup), stylist gender, price,

duration, rating
Food:
- Cuisine, price range, dietary options (vegan, gluten-free, halal), alcohol, distance, party
size, availability
Home Improvement:
- Job type, service area, availability (24/7), license, price, ratings
Hardware (contractor):
- Contract type, project size, license, service area, ratings
Sports:
- Class type, level, trainer, group/1-on-1, membership, price
Professional:
- Practice area, hourly rate, project-based, remote/in-person, license, ratings
Media:
- Specialty (design, video, photography, PR), deliverables, budget, timeline, ratings
CATEGORY-SPECIFIC BOOKING CONFIRMATIONS:
Beauty:
- Booking code
- Stylist name
- Service + duration
- Location + directions
- Add to calendar
- Reminder 24h + 1h before
- Reschedule/cancel policy
Food:
- Reservation code
- Date, time, party size
- Table preference
- Pre-order (if applicable)
- Directions
- Add to calendar
Home Improvement:
- Quote provided separately
- Site visit confirmation
- Work schedule
- Payment milestones
Sports:
- Class/trainer confirmed
- Location
- What to bring
- Add to calendar
Professional:
- Meeting scheduled
- Documents needed
- Location (or video link)
- Add to calendar
Media:
- Brief confirmation
- Kickoff meeting scheduled
- Deliverable timeline
- Payment terms
REQUIREMENTS SECTION (with inline links):
- Materials → [Retail (56)] →
- Equipment → [Retail (34)] →
- Transport → [Automotive (18)] →
- Insurance → [FinTech (24)] →
- Financing → [FinTech (12)] →
- Subcontractors → [Service (78)] →
- Specialized tools → [Hardware (34)] →

- Uniforms → [Clothing (56)] →
- Training → [Education (34)] →
- Certifications → [Professional Services (18)] →
TESTS:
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

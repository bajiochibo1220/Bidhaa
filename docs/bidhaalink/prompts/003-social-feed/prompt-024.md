# Prompt 024 — - IMAGES (UP TO 10), VIDEO

> Source prompt number: 20. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 43–47.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Images (up to 10), video
- Price, currency, discount
- Stock, SKU
- Category, subcategory, tags
- Variants (size, color, etc.)
- Shipping options
- Return policy
- Warranty
- Add to cart enabled
- Let's talk enabled
c) Service Listing
- Name, description
- Images/video
- Price (or "Contact for price")
- Duration
- Availability calendar
- Category, tags
- Requirements (linked to requirement templates)
- Book enabled
- Talk enabled
d) Job Posting
- Title, description
- Requirements, responsibilities, benefits

- Location, type (full-time, part-time, contract, internship)
- Salary range or "Negotiable"
- Deadline
- Application method
- Screening questions
- Apply enabled
- Talk enabled
e) Event Posting
- Name, description, date, venue
- Poster/video
- Ticket types, prices
- Capacity
- Organizers, performers
- Buy ticket enabled
- Talk enabled
f) Article
- Title, subtitle, body (rich editor)
- Cover image
- Tags, category
- Author
- Publish date
g) Property Listing
- Title, description
- Images/video/virtual tour
- Price, currency
- Location
- Specs (beds, baths, sqm)
- Amenities
- Agent contact
- View enabled
- Talk enabled
h) Scholarship Posting
- Name, provider
- Coverage, eligibility
- Deadline, requirements
- Documents required
- Apply enabled
- Talk enabled
i) Course Listing
- Name, description
- Duration, mode
- Fees
- Curriculum overview
- Cut-off points
- Requirements
- Apply enabled
- Talk enabled
j) Attachment Posting
- Title, description
- Employer, location
- Duration, stipend
- Requirements
- Deadline
- Apply enabled
- Talk enabled
k) Produce Listing (agriculture)
- Crop name, variety
- Quantity, quality grade

- Price per kg
- Location
- Available from date
- Status (Active/Taken)
- Talk enabled
- Call enabled
l) Equipment Listing (agriculture, etc.)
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

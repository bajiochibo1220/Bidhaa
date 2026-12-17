# Prompt 003 — HOUSE (BUNGALOW, MAISONETTE, VILLA, MANSION)

> Source prompt number: 3. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Real Estate and Property from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 4–7.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
House (bungalow, maisonette, villa, mansion)
•
Apartment (studio, 1BR, 2BR, 3BR, penthouse)
•
Land / Plot
•
Commercial (office, shop, warehouse, hotel)
•
Industrial
•
Agricultural land
Listing Types
•
For Sale
•
For Rent (residential)
•
For Rent (commercial)
•
Short-term / Airbnb (via Hospitality category)
•
Lease (commercial)
Handoffs for Large Agencies
•
Property Management Portal
•
Tenant Portal
•
Owner Portal
•
Rent Payment Portal
•
Maintenance Requests
•
Document Repository (contracts, leases)
•
Valuation Reports
Cross-Category Requirements
Every property listing has requirements that link to businesses:
Requirement
Links To
Moving services
Automotive, Home Improvement
Cleaning
Home Improvement
Furniture
Furniture & Home Decor
Appliances
Home Appliances
Insurance
FinTech

Legal (conveyancing)
Professional Services
Mortgage
FinTech
Utility setup
Home Improvement
Requirement
Links To
Interior design
Furniture, Home Improvement
Painting
Home Improvement
Security services
Home Improvement
Solar installation
Technology, Home Improvement
Water tanks
Hardware
Internet setup
Technology
The Feed Content Types
•
NewListing
•
PriceDrop
•
OpenHouse
•
MarketUpdate
•
PropertyTour
•
NeighborhoodHighlight
•
SuccessStory
The Matching Engine in Real Estate
•
Property → Buyer/Renter (property listed → matching buyers notified)
•
Buyer → Property (buyer posts requirements → matching properties notified)
•
Requirement → Service (moving, cleaning, legal, insurance)
•
Agent → Property (agent specializes → matching listings)
The AI in Real Estate
•
Find properties by natural language ("3-bedroom in Kilimani under 50k")
•
Compare two properties side-by-side
•
Estimate mortgage
•
Neighborhood insights
•
Recommend similar properties
•
Valuation estimate
The Favourites in Real Estate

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

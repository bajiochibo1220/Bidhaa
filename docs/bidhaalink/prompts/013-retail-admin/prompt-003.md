# Prompt 003 — FOOD: ORGANIC, GLUTEN-FREE, VEGAN, HALAL, KOSHER

> Source prompt number: 3. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Retail Admin - Shared Across Eight Categories from scratch, in the new
BidhaaLink monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 3–6.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Food: Organic, Gluten-Free, Vegan, Halal, Kosher
•
Furniture: Assembled, Assembly Required, Custom Made
•
Appliances: Energy Star, Warranty Included, Installation Available
•
Hardware: Certified, Grade A, Bulk Available
•
Technology: Original, Refurbished, Warranty, Trade-In
•
Sports: Pro, Beginner, Team, Competition
5. Category-Specific Order Flows
Some categories have special order flows:
Food (grocery):
•
Delivery time slots
•
Cold chain handling
•
Substitution preferences
Furniture:
•
Delivery + assembly
•
Room-of-choice placement
•
Measurement confirmation

Appliances:
•
Delivery + installation
•
Old appliance pickup
•
Warranty registration
Technology:
•
Delivery or pickup
•
Device setup
•
Trade-in option
•
Extended warranty
Beauty:
•
Gift wrapping
•
Sample inclusion
•
Subscription option
Clothing:
•
Size exchange
•
Free returns
•
Try-before-buy
Hardware:
•
Bulk discount
•
Loading assistance
•
Contractor account
Sports:
•
Team orders
•
Custom printing
•
Equipment fitting
6. Category-Specific Return Policies
•
Beauty: hygiene reasons, unopened only
•
Clothing: unworn, tags attached
•
Food: non-perishable, sealed
•
Furniture: assembly not damaged
•
Appliances: manufacturer warranty
•
Hardware: unused, original packaging
•

Technology: 7-day return, factory sealed
•
Sports: unused, tags attached
7. Category-Specific Shipping Rules
•
Beauty: liquid restrictions, temperature-sensitive items
•
Clothing: standard
•
Food: cold chain, same-day in city
•
Furniture: freight, appointment delivery
•
Appliances: freight, installation appointment
•
Hardware: weight-based, bulk
•
Technology: signature required, insured
•
Sports: oversized items, freight
8. Category-Specific Compliance
•
Beauty: FDA/KEBS, ingredient disclosure, expiry
•
Clothing: fabric labeling, country of origin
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

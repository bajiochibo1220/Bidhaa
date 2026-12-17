# Prompt 009 — EXTRA PRODUCT FIELDS: BRAND, SKINTYPE, HAIRTYPE, INGREDIENTS,

> Source prompt number: 8. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

EXPIRYDATE, CRUELTYFREE,
OBJECTIVE: Build the following bounded part of Retail Admin - Shared Across Eight Categories from scratch, in the new
BidhaaLink monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 15–16.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Extra product fields: brand, skinType, hairType, ingredients, expiryDate, crueltyFree,
volume, shade
Badges: Cruelty-Free, Organic, Vegan, New
Order flow: standard + gift wrap option + sample inclusion
Returns: unopened only, hygiene reasons
Shipping: liquid restrictions, temperature-sensitive
Compliance: FDA/KEBS, ingredient disclosure, expiry
2. CLOTHING & FOOTWEAR
Extra product fields: size, color, fabric, fit, gender, season, style, careInstructions

Badges: New Arrival, Sale, Limited Edition
Order flow: standard + size exchange + try-before-buy (optional)
Returns: unworn, tags attached
Shipping: standard
Compliance: fabric labeling, country of origin
3. FOOD & DINING (grocery)
Extra product fields: expiryDate, allergens, nutrition, storage, organic, weight, servingSize
Badges: Organic, Gluten-Free, Vegan, Halal, Kosher
Order flow: delivery time slots, cold chain, substitution preferences
Returns: non-perishable, sealed
Shipping: cold chain, same-day in city
Compliance: food safety, expiry, halal/kosher certification
4. FURNITURE & HOME DECOR
Extra product fields: dimensions, material, weight, assemblyRequired, warranty, color,
style
Badges: Assembled, Assembly Required, Custom Made
Order flow: delivery + assembly, room-of-choice placement, measurement confirmation
Returns: assembly not damaged
Shipping: freight, appointment delivery
Compliance: fire retardant, child safety
5. HOME APPLIANCES & KITCHENWARE
Extra product fields: brand, specs, warranty, energyRating, installationRequired, capacity
Badges: Energy Star, Warranty Included, Installation Available
Order flow: delivery + installation, old appliance pickup, warranty registration
Returns: manufacturer warranty
Shipping: freight, installation appointment
Compliance: energy rating, safety certification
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

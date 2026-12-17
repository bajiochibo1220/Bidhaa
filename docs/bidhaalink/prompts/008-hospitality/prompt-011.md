# Prompt 011 — - FILTERS: DATES, GUESTS, PRICE RANGE, STARS, TYPE, AMENITIES,

> Source prompt number: 9. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

LOCATION
OBJECTIVE: Build the following bounded part of Hospitality and Accommodation from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 18–20.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Filters: dates, guests, price range, stars, type, amenities, location
- Natural language: "hotel in Mombasa under KES 10k with pool"
- Map view
- List view
- Grid view
3. /hospitality/property/[id] — Property profile
- Hero: cover image, name, stars, verified
- Description, location with landmarks
- Images gallery
- Virtual tour
- Room types (each with price, capacity, amenities, images)

- Availability calendar
- Amenities
- Restaurants, spa, gym, conference
- Reviews (verified only)
- Policies (cancellation, pets, children)
- Contact
- [Book Now] (if platform booking) OR Handoffs:
- Book a Room [Open →]
- Manage Booking [Open →]
- Check-In Online [Open →]
- Loyalty [Open →]
- Restaurant [Open →]
- Spa [Open →]
- Airport Transfer [Open →]
- [ Save to Favourites]
- Similar properties
- Nearby attractions
4. /hospitality/room/[id] — Room type detail
5. /hospitality/book/[propertyId] — Booking flow
- Select dates (calendar)
- Select room type
- Number of guests
- Guest info
- Special requests
- Payment
- Confirmation
6. /hospitality/reviews — Reviews page
7. /hospitality/favourites — Saved properties
REQUIREMENTS SECTION (with inline links to businesses):
- Airport transfer → [Automotive (18)] →
- Tours → [Travel (24)] →
- Dining → [Food & Dining (45)] →
- Spa → [Beauty (34)] →
- Medical → [Health (56)] →
- Currency exchange → [FinTech (12)] →
- Travel insurance → [FinTech (18)] →
- Luggage → [Retail (34)] →
HANDOFF DISCLAIMER:
Same pattern — modal with acceptance before redirect.
TESTS:
- Integration: each page loads
- E2E: search → property → book → confirmation
- E2E: handoff → disclaimer → return
CONFIRMATION:
Report files, pages, tests, KPIs, screenshots.
EXPECTED LAYOUT
Phone — Property Profile:
text
← Serena Hotel 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Cover photo]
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

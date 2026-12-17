# Prompt 012 — - TRAVEL TIPS

> Source prompt number: 10. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Travel and Leisure from scratch, in the new BidhaaLink monorepo. This is
a real implementation task, not a documentation rewrite. Original source pages: 17–20.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Travel tips
- [Save ] [Explore packages]
4. /travel/package/[id] — Package detail
- Hero image carousel + video
- Package name, duration, difficulty
- Highlights
- Day-by-day itinerary
- Inclusions / exclusions
- Price from + currency
- Group size
- Available dates
- Guide info
- Reviews (verified only)
- Requirements section (with inline links)
- [Inquire] OR [Book Now] (if platform booking) OR [Book on Agency System] (handoff)
- [ Save to Favourites]
- Similar packages
5. /travel/tour/[id] — Scheduled tour detail
- Same as package + specific dates, group, guide
6. /travel/agency/[id] — Agency profile
- About, team, certifications
- Packages
- Handoffs (if large): Book a Flight, Manage Booking, Check-In, Loyalty, etc.
- Reviews
- Contact

7. /travel/guide/[id] — Guide profile
- Bio, languages, specialties, certifications
- Reviews
- Contact
8. /travel/visa — Visa guidance
- Select nationality + destination
- See requirements, processing time, fee
- Link to visa services (external)
9. /travel/insurance — Travel insurance
- Providers
- Coverage options
- [Get a quote →]
10. /travel/book/[packageId] — Booking flow
- Select dates
- Travelers count
- Traveler info (per person)
- Passport, visa status
- Special requests
- Payment (deposit + balance)
- Confirmation
11. /travel/my-bookings — My trips
12. /travel/favourites — Saved destinations, packages, agencies
REQUIREMENTS SECTION (with inline links to businesses):
- Passport → [Government (2)] →
- Visa → [Visa services (12)] →
- Travel insurance → [FinTech (34)] →
- Luggage → [Retail (56)] →
- Clothing → [Clothing (78)] →
- Vaccinations → [Health (34)] →
- Currency exchange → [FinTech (18)] →
- Airport transfer → [Automotive (24)] →
- Hotel → [Hospitality (56)] →
- Tours → [Events (34)] →
HANDOFF DISCLAIMER:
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

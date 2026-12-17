# Prompt 001 — PHASE 7 — HOSPITALITY & ACCOMMODATION CATEGORY

> Source prompt number: 1. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Hospitality and Accommodation from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 1–2.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
PHASE 7 — HOSPITALITY & ACCOMMODATION CATEGORY
DEEP ANALYSIS OF HOSPITALITY ON THIS PLATFORM
What Hospitality Is on This Platform
Hospitality on this platform is the visibility and accessibility layer for accommodation —
connecting hotels, lodges, guesthouses, hostels, Airbnbs, resorts, campsites, serviced
apartments, and boutique hotels with travelers, business travelers, families, and locals
looking for stays.
It is not a property management system (PMS). Large hotels keep their own PMS (Opera,
Fidelio). The platform gives them a rich public profile and handoff links to their own
booking systems. Small guesthouses and Airbnbs without their own system can use the
platform's light operational tools.
What Hospitality Must Achieve
For Guests:
•
Find any stay in 3 taps or fewer

•
Filter by location, price, dates, guests, amenities, stars
•
See real photos, virtual tours, verified reviews
•
Compare properties side-by-side
•
Book on the platform (small properties) OR hand off to hotel's own booking system
(large hotels)
•
Save favourites (hotels they love)
•
Never see fake listings
For Small Properties (guesthouses, Airbnbs, lodges):
•
Rich public profile
•
AND operational tools:
o Room availability calendar
o Bookings
o Check-in / check-out
o Guest management
o Payments
o Housekeeping tasks
o Reviews
For Large Hotels:
•
Rich public profile showing rooms, amenities, restaurants, spa, conference facilities
•
Handoff links to their own PMS (Book a Room, Manage Booking, Check-In Online,
Loyalty, Restaurant Reservation, Spa Booking)
•
No PMS migration
•
Reach millions of users
•
Direct reviews
For the Ecosystem:
•
Every stay in one place
•
Transparent pricing
•
Verified reviews
•
Seasonal pricing
•
Cross-category links (transport, dining, events)
What Makes Hospitality Unique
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

# Prompt 001 — PHASE 9 — EVENTS & ENTERTAINMENT CATEGORY

> Source prompt number: 1. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Events and Entertainment from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 1–2.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
PHASE 9 — EVENTS & ENTERTAINMENT CATEGORY
DEEP ANALYSIS OF EVENTS & ENTERTAINMENT ON THIS PLATFORM
What Events & Entertainment Is on This Platform
Events & Entertainment on this platform is the visibility and accessibility layer for events
— connecting concert promoters, conference organizers, wedding planners, festival
organizers, sports event organizers, theatre producers, comedy promoters, exhibition
organizers, and event venues with attendees, sponsors, performers, and vendors.
It is not a ticketing platform like Ticketmaster or Eventbrite. It is not a venue management
system. Large event organizers have their own ticketing systems (Ticketmaster, Eventbrite,
proprietary systems). The platform gives them a rich public profile and handoff links to
their own ticketing systems. Small event organizers without their own system can use the
platform's full operational tools to sell tickets directly, manage attendees, and check in
guests.
What Events & Entertainment Must Achieve
For Attendees:

•
Find any event in 3 taps or fewer
•
Filter by date, location, type, price
•
See event details (lineup, venue, agenda, sponsors)
•
Buy tickets directly OR hand off to organizer's system
•
RSVP (Interested / Going)
•
Save favourites (favourite organizers, venues, artists)
•
Get reminders
•
Check in with QR code
•
See what friends are attending
For Event Organizers (small):
•
Rich public profile
•
Full operational tools:
o Create events with multiple ticket types
o Set prices, quantities, sales windows
o Sell tickets on the platform
o Manage attendees
o Check-in with QR codes
o Send notifications
o Track sales
For Large Event Organizers (Ticketmaster, KICC, etc.):
•
Rich public profile
•
Handoff links to their own ticketing systems
•
No ticketing migration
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

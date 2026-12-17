# Prompt 005 — HOME IMPROVEMENT & SERVICES

> Source prompt number: 5. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Events and Entertainment from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 7–9.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Home Improvement & Services
Requirement
Links To
Sound System

Technology & Electronics
Lighting
Technology & Electronics
Stage
Hardware & Construction
Tents
Hardware & Construction
Portable Toilets
Home Improvement & Services
The Feed Content Types
•
EventAnnouncement — "Concert this Friday at KICC"
•
LineupReveal — "Full lineup for Blankets & Wine"
•
BehindTheScenes — "Setup at Nyayo Stadium"
•
TicketSaleAlert — "Early Bird tickets now on sale"
•
EventRecap — "Relive the magic of last night's concert"
The Matching Engine in Events
•
Event → Attendee (event posted → matching attendees notified)
•
Attendee → Event (attendee posts interests → matching events)
•
Requirement → Vendor (event needs → matching vendors)
•
Vendor → Event (vendor services → matching events)
•
Sponsor → Event (sponsor interests → matching events)
•
Performer → Event (performer available → matching event organizers)
•
Venue → Event (venue available → matching organizers)
The AI in Events
•
Find events by natural language ("jazz concert in Nairobi this weekend")
•
Recommend events based on interests and location
•
Compare event dates and prices
•
Estimate total cost (ticket + transport + hotel + dining)
•
Suggest events near your saved favourites
•
Plan attendance (get ticket, plan transport, find hotel)
•
Reminders (event is in 3 days)
•
Post-event: suggest similar events
The Favourites in Events
Users save:
•
Favorite organizers
•
Favorite venues

•
Favorite artists
•
Events they're attending
•
Events they're interested in
•
Favourite city/region for events
The Aggregation in Events
•
"All concerts in Nairobi this month"
•
"All conferences in Kenya in Q4"
•
"All jazz events in East Africa"
•
"All free events this weekend"
•
"All events under KES 2,000"
The KPIs for Events
Ticket KPIs:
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

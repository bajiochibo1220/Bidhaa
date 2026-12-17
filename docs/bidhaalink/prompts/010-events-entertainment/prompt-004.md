# Prompt 004 — ORGANIZER: THE ENTITY CREATING THE EVENT (PROMOTER, AGENCY,

> Source prompt number: 4. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

VENUE)
OBJECTIVE: Build the following bounded part of Events and Entertainment from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 5–7.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Organizer: The entity creating the event (promoter, agency, venue)
Event: The core entity (concert, conference, wedding, festival, sports, theatre, comedy)
Venue: Physical location where the event happens (KICC, Nyayo Stadium, Safari Park
Hotel)
Ticket Type: Different tiers (VIP, Regular, Early Bird, Group, Student, Senior)
Ticket: An individual ticket purchased by an attendee (with QR code, seat number)
Attendee: The person attending
Performer: Artist, speaker, comedian, athlete, band member
Sponsor: Company or individual sponsoring the event
Agenda: Schedule of sessions for conferences (time, topic, speaker)
Live Stream: Live video feed for remote attendees
Check-in: QR scan at venue entrance
Merchandise: Event-branded products sold at the event
F&B: Food and beverage offerings at the event
Handoffs for Large Organizers
Large event organizers use their own ticketing systems. The platform bridges:
•
Buy Tickets → their ticketing system
•
Manage Tickets → their guest portal
•
Transfer Tickets → their system
•
Refund Request → their system
•
Check-In Online → their system
•
Live Stream → their streaming platform
•
Event Schedule → their agenda system
•
Merchandise → their merchandise system
Cross-Category Requirements
Every event has requirements that link to other categories:
Requirement

Links To
Catering
Food & Dining
Photography
Media, Marketing & Creative
Videography
Media, Marketing & Creative
DJ / Music
Events (self), Media
Décor
Furniture & Home Decor, Home Improvement
Wedding Attire
Clothing & Footwear
Makeup Artist
Beauty & Personal Care
Wedding Rings
Retail
Invitations
Media, Marketing & Creative
Flowers
Agriculture, Retail
Cake
Food & Dining
Transportation
Automotive & Transport
Accommodation
Hospitality & Accommodation
Insurance
FinTech
Security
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

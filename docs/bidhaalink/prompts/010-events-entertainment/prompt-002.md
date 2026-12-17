# Prompt 002 — REACH MILLIONS OF USERS THROUGH PLATFORM

> Source prompt number: 2. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Events and Entertainment from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 2–4.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Reach millions of users through platform
•
Direct reviews and announcements
For Venues:
•
Rich profile with capacity, seating maps, amenities
•
Events calendar
•
Booking inquiries
•
Handoffs to their own venue management system
For Performers/Artists:
•
Rich profile with bio, videos, upcoming events
•
Follow by fans
•
Featured on event pages
For Sponsors:
•
Sponsor an event
•
Get visibility in event page, feed, and follow-up reports
•
Track sponsorship ROI
For Vendors:
•
Catering, photography, security, decor
•
Apply to events
•
Manage engagements
For the Ecosystem:
•
Every event in one place
•
Cross-category links (food, photography, beauty, transport, hospitality)
•
Live streaming for remote attendees
•
Verified reviews and trust
What Makes Events & Entertainment Unique
1. Time-bound, one-off events:
Unlike retail (always available) or services (recurring bookings), events happen at a specific
time and place. They have a start date, end date, and duration.
2. Ticket types and pricing:
Events have multiple ticket types: Early Bird, Regular, VIP, Group, Student, Senior. Each has
its own price, quantity, and sales window.
3. Venues with capacity and seating:
Events happen at venues. Some are general admission (standing), some are seated
(assigned seats), some are mixed.
4. Performers and lineup:

Concerts have artist lineups. Conferences have speakers. Festivals have multiple stages.
The lineup is a key part of the event.
5. Attendee management:
Large events have thousands of attendees. Attendee list, dietary requirements,
accessibility needs, check-in status.
6. Check-in and access control:
QR codes, wristbands, badges. Check-in at venue entrance. Anti-fraud (single-use tickets).
Real-time attendance tracking.
7. Live streaming:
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

# Prompt 004 — THE MATCHING ENGINE IN HOSPITALITY

> Source prompt number: 4. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Hospitality and Accommodation from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 7–10.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
EventAnnouncement (conferences, weddings)
•
ReviewHighlight (guest reviews)
•
DestinationHighlight (nearby attractions)
The Matching Engine in Hospitality
•
Property → Guest (property listed → matching travelers)
•
Guest → Property (guest posts requirements → matching properties)

•
Requirement → Service (airport transfer, tours, dining)
•
Event → Hotel (conference attendees → matching hotels)
The AI in Hospitality
•
Find stays by natural language ("hotel in Mombasa under KES 10,000 with pool")
•
Compare two hotels side-by-side
•
Recommend based on trip type (business, family, romantic, budget)
•
Neighborhood insights
•
Seasonal price advice
•
Suggest nearby attractions and restaurants
The Favourites in Hospitality
Users save:
•
Hotels they love
•
Preferred room types
•
Loyalty programs
•
Restaurants
•
Spa services
The Aggregation in Hospitality
•
"All hotels in Mombasa"
•
"All 5-star hotels in Nairobi"
•
"All beachfront resorts in Diani"
•
"All hotels under KES 5,000/night near JKIA"
•
"All pet-friendly hotels in Kisumu"
The Active/Taken Status in Hospitality
Hospitality uses a room availability calendar rather than active/taken:
•
Each room type has availability per date
•
Booked dates → gray
•
Available dates → green
•
Minimum stay rules
The KPIs for Hospitality
Booking KPIs:
•
Bookings per day
•
Occupancy rate
•
Average Daily Rate (ADR)

•
RevPAR (Revenue per Available Room)
•
Booking conversion rate
•
Cancellation rate
•
No-show rate
Guest KPIs:
•
Guest satisfaction (reviews)
•
Repeat bookings
•
Review response rate
•
Response time to inquiries
Operational KPIs:
•
Check-in time
•
Housekeeping turnaround
•
Maintenance response
•
F&B revenue
Ecosystem KPIs:
•
Handoff clicks (for large hotels)
•
Direct bookings (for small properties)
•
Cross-category conversions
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

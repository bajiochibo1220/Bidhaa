# Prompt 017 — 10. TESTS:

> Source prompt number: 14. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Travel and Leisure from scratch, in the new BidhaaLink monorepo. This is
a real implementation task, not a documentation rewrite. Original source pages: 29–31.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Payment reminders
- Refunds
- Multi-currency
10. TESTS:
- Integration: create package → appears on public
- Integration: create tour → bookable
- Integration: booking → deposit tracking
- Integration: handoff managed
- E2E: full flow from package creation to booking to payment to travel completion
CONFIRMATION:
Report files, pages, tests, KPIs, screenshots.
EXPECTED LAYOUT
Desktop — Travel Agency Dashboard:
text
Safari Tours Ltd · Dashboard
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Bookings Today: 5
Revenue This Month: KES 2.4M
Active Tours: 8
Pending Inquiries: 12
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Quick Actions:
[Packages][Tours][Bookings][Guides]
[Visas][Inquiries][Analytics]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Upcoming Tours:
Nov 15 – 7-Day Kenya Safari (8/10 spots)
Nov 20 – 3-Day Zanzibar (4/6 spots)
Nov 25 – 10-Day East Africa (12/12 full)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Recent Activity:
• New booking: 7-Day Safari (2 pax) KES 500k
• New inquiry: Family of 4 to Zanzibar
• Guide John M. confirmed for Nov 15 tour
Desktop — Itinerary Builder:
text
Itinerary Builder · 7-Day Kenya Safari
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Day 1: Nairobi → Masai Mara
[+ Add activity] [+ Add meal] [+ Add accommodation]
Activities:
• Drive to Masai Mara (5hrs)
• Evening game drive
Meals:
• Lunch at Narok
• Dinner at lodge
Accommodation: Mara Serena Lodge
Images: [Add]
Day 2: Masai Mara Full Day
[+ Add activity]...
Activities:
• Morning game drive
• Afternoon game drive

• Optional hot air balloon
...
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Preview] [Save Package] [Publish]
Desktop — Bookings:
text
Bookings
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[All] [Pending] [Confirmed] [Paid] [Cancelled]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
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

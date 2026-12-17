# Prompt 018 — 11. EVENT DAY OPERATIONS:

> Source prompt number: 15. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Events and Entertainment from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 31–34.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
11. EVENT DAY OPERATIONS:
- Real-time attendance dashboard
- Check-in per gate
- Security alerts
- F&B sales
- Merchandise sales
- Live stream viewer count
- Sponsor visibility tracking
12. TESTS:
- Integration: create event → publish → appears on public
- Integration: ticket purchase → QR generated
- Integration: check-in → attendance updated
- Integration: handoff managed

- E2E: full flow from event creation to ticket sale to check-in to recap
CONFIRMATION:
Report files, pages, tests, KPIs, screenshots.
EXPECTED LAYOUT
Desktop — Events Dashboard:
text
Events · Dashboard
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Active Events: 3
Tickets Sold Today: 234
Revenue Today: KES 780,000
Checked-In Today: 0 (event tonight)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Quick Actions:
[Events][Tickets][Attendees][Check-In]
[Performers][Sponsors][Analytics]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Upcoming Events:
Nov 15 – Blankets & Wine
Sold: 3,200/5,000 · Revenue: KES 11M
Nov 20 – Tech Conference 2025
Sold: 450/800 · Revenue: KES 1.8M
Nov 25 – Comedy Night
Sold: 180/300 · Revenue: KES 360k
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Recent Activity:
• 12 new ticket sales for Blankets & Wine
• Sponsor: Safaricom confirmed Gold tier
• Performer: Nviiri the Storyteller confirmed
Desktop — Ticket Sales:
text
Ticket Sales · Blankets & Wine
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Type | Price | Sold | Revenue
Early Bird | 2,500 | 500 | 1,250,000
Regular | 3,500 | 2,100| 7,350,000
VIP | 8,000 | 400 | 3,200,000
Group (5) | 15,000 | 200 | 3,000,000
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Total: | | 3,200| 14,800,000
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Export Ticket List]
[Send Announcement]
[Generate Reports]
Desktop — Check-In (Event Day):
text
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

# Prompt 003 — HYBRID EVENTS (IN-PERSON + VIRTUAL). LIVE STREAMS WITH PAID ACCESS.

> Source prompt number: 3. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

RECORDINGS AVAILABLE
OBJECTIVE: Build the following bounded part of Events and Entertainment from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 4–5.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Hybrid events (in-person + virtual). Live streams with paid access. Recordings available
after.
8. Sponsorships:
Events are sponsored. Sponsors get visibility: on the event page, in the feed, on the main
stage, in follow-up reports.
9. Post-event engagement:
After the event: recap content, photo galleries, reviews, next event announcements.
10. Event day operations:
Check-in, security, F&B, parking, merchandise, volunteers, emergency procedures.
11. Group and corporate bookings:
Companies buy blocks of tickets. Groups get discounts. Corporate packages include
branding.
12. Regulatory and compliance:
Event permits, security, health and safety, insurance, licensing (music, alcohol).
The Admin Model (Events-Specific)
Events & Entertainment has no sub-types. One adaptive admin.
Small Organizer (community event, single concert, small wedding):
•
Super Admin (Organizer) — no sub-admins
•
Uses platform's full operational tools: ticketing, attendee management, check-in
Medium Organizer:
•
Super Admin

•
Event Manager (per event)
•
Production Manager
•
Box Office Manager
•
Marketing Manager
•
2-5 staff
Large Organizer (Ticketmaster, KICC, festival promoter):
•
Super Admin (Director)
•
Event Manager (per event)
•
Production Manager
•
Box Office Manager
•
Marketing Manager
•
Sponsor Relations Manager
•
Artist Relations Manager
•
Venue Manager
•
Security Manager
•
Volunteer Coordinator
•
Finance Officer (view-only, private)
Super Admin creates ONLY these top-level admins:
•
Event Manager
•
Production Manager
•
Box Office Manager
•
Marketing Manager
•
Sponsor Relations Manager
•
Artist Relations Manager
•
Venue Manager
•
Security Manager
•
Volunteer Coordinator
•
Finance Officer (view-only — private)
Finance is private to Super Admin. No Finance Admin.
Core Data Models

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

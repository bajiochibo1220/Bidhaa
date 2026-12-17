# Prompt 005 — HOME IMPROVEMENT:

> Source prompt number: 5. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Service Admin - Shared Across Seven Categories from scratch, in the new
BidhaaLink monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 8–10.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Home Improvement:
•
Site visit → quote → approval → schedule → work → completion
Media:
•
Brief → quote → contract → draft → revision → final → license
Professional:
•
Initial consult → engagement → ongoing work → billing → close
What Service Admin Manages
Core:
•
Services (CRUD, pricing, duration)
•
Availability (weekly schedule, time slots, blocked times)
•
Bookings (receive, confirm, reschedule, cancel)
•
Customers (profiles, history, preferences)
•
Staff (profiles, schedules, specializations)
•
Reviews (respond, moderate)
•
Promotions (packages, discounts, memberships)
•
Analytics (bookings, top services, utilization)
Advanced:
•
Multi-location (for chains)
•
Multi-staff (per location, per service)
•
Recurring bookings (for ongoing services)
•
Waitlists
•
No-show tracking
•
Cancellation policies
•
Deposits
•
Packages (e.g., 10 sessions)
•
Memberships (monthly/annual)
•
Gift vouchers
•
Tip collection
•
Client notes (for recurring clients)
Small vs Full Mode

Small Business Mode:
•
1 admin (Super Admin)
•
Register → Post services → Set availability → Take bookings → Done
•
No cascade
•
Simple analytics
Full Business Mode:
•
Super Admin creates:
o Service Manager (per service type)
o Location Manager (per location)
o Staff Manager
o Booking Manager
o Customer Service Manager
o Marketing Manager
o Finance Officer (view-only, private)
o HR Manager
•
Cascade enabled
•
Multi-location, multi-staff
•
Advanced analytics
•
Memberships, packages
Handoffs for Large Service Businesses
Large service businesses use their own booking systems. The platform bridges:
•
Book Online → their booking system
•
Manage Booking → their guest portal
•
Loyalty Program → their loyalty system
•
Client Portal → their client portal
•
Pay Bill → their payment system
•
Feedback → their feedback system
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

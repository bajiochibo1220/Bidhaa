# Prompt 006 — 3.5 NOTIFICATIONS — THE ONE BELL

> Source prompt number: 6. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 7–8.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
When a user taps "Let's talk" on a feed card, it opens a DM with the business, attaching the
card content. The business receives it with full context.
3.5 Notifications — The One Bell
What It Is
One notification center. One preferences page. All categories.
Why It Matters
Users do not want notifications from 20 places. They want one bell, one preferences
center, one place to control everything.
What It Contains
•
Notification — user_id, type, category, title, body, deep_link, priority, metadata,
read

•
NotificationPreference — per type, per channel, quiet hours
•
NotificationDelivery — tracking (queued, sent, delivered, opened, failed)
Types
System, Social, Message, Health, Education, Commerce, Jobs, Events, Matching,
Emergency, Payment.
Priority
Critical (always delivered), High (always), Medium (opt-in), Low (opt-in).
Channels
In-app, push, SMS, email, WhatsApp, voice (critical only).
Batching & Digest
Instant for critical. Batched for medium/low. Digest mode (daily, weekly).
Integration with Matching
When a job is posted → matched candidates are notified. When a scholarship is posted →
matched students are notified. When a price drops → users who saved are notified.
3.6 Calendar — The One Calendar
What It Is
One calendar across all categories. Health appointments, education classes, commerce
deliveries, job interviews, events, personal events.
Why It Matters
Users do not want 20 calendars. They want one. When they look at their week, they see
everything — a doctor's appointment, a class, a delivery, an interview, a wedding.
What It Contains
•
CalendarEvent — user_id, title, category, source_type, source_id, start/end,
location, recurrence, reminders, attendees, status
•
CalendarSync — Google, Outlook, Apple
Features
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

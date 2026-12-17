# Prompt 035 — - JOBS: INTERVIEW, DEADLINE

> Source prompt number: 30. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 53–56.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Jobs: interview, deadline
- Events: RSVP'd events, tickets
- Personal: user-created
3. Calendar views:
- Day, week, month, list/agenda
- Filters by category
4. Event creation:
- Manual creation
- Auto-created from bookings, orders, etc. (via kernel integration)
5. Sync:
- Google Calendar OAuth
- Outlook Calendar OAuth
- Apple Calendar (ICS subscription)
- Push user events to external calendar
- Pull external events into platform calendar
- Conflict resolution (platform wins for platform events)
6. ICS export:
- Export all events as .ics
- Export single event as .ics
- ICS file subscribable (URL)
7. Reminders:
- Before event at configurable intervals
- Channels: in-app, push, SMS, email, WhatsApp

- Integrates with Notifications kernel
8. Hooks:
- useCalendar(dateRange)
- useCalendarEvents(filters)
- useCalendarSync()
- useCreateEvent()
- useUpdateEvent()
- useDeleteEvent()
9. API:
- GET /api/calendar/events
- POST /api/calendar/events
- PATCH /api/calendar/events/:id
- DELETE /api/calendar/events/:id
- GET /api/calendar/export.ics
- POST /api/calendar/sync/google
- POST /api/calendar/sync/outlook
- DELETE /api/calendar/sync/:id
10. Events:
- calendar.event.created
- calendar.event.updated
- calendar.event.cancelled
- calendar.event.reminder_due
11. UI:
- Calendar view with category color coding
- Filters to show/hide categories
- Click event → detail panel
- Quick add event
12. Tests:
- Unit: recurrence
- Integration: create → view → update → delete
- Integration: Health appointment auto-appears
- E2E: sync to Google Calendar
Confirm with demo:
- Health appointment created → appears in calendar
- Education class schedule appears
- User creates personal event
- User syncs to Google Calendar → events appear there
- User exports ICS → opens in Apple Calendar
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

# Calendar Provider Boundary

Prompt 034 calendar persistence and sync providers stay in the Shared Kernel and remain explicitly unconfigured until OAuth/provider adapters exist.

## What Happened
Prompt 034 extended SharedCalendarStore with event metadata, category subtype validation, owner-scoped access, sync metadata, and revoked status. It also added Prisma CalendarEvent and CalendarSync mirrors plus a migration.

## Takeaway
Keep calendar event ranges and category subtype validation in SharedCalendarStore. Preserve legacy broad categories while enforcing the health, education, and commerce subtype sets. Provider account/calendar identifiers and last-sync timestamps are stored as metadata only; adapters must return unconfigured until credentials and API implementations are supplied.

Prompt 035 operations extend the same store and keep runtime HTTP/UI work behind typed route and hook contracts. Recurrence, ICS, filtering, reminders, and platform-wins conflict resolution are pure/contracted behavior suitable for in-memory tests. Sync requests must use UnconfiguredCalendarSyncAdapter until provider OAuth and API implementations exist.

## History
- 2026-12-14 (BidhaaLink/prompt034): established calendar persistence and provider boundary.
- 2026-12-14 (BidhaaLink/prompt035): established CRUD, recurrence, ICS, reminder, conflict, and unconfigured sync contract boundaries.

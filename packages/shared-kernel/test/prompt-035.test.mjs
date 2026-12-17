import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CALENDAR_EVENT_TYPES,
  CALENDAR_EVENTS,
  CALENDAR_ROUTE_CONTRACT,
  SharedCalendarStore,
  escapeICSText,
  expandCalendarRecurrence,
  exportCalendarEventICS,
  exportCalendarICS,
  resolvePlatformConflict,
} from '../src/calendar/index.ts';

function eventInput(overrides = {}) {
  return {
    userId: 'owner-035',
    title: 'Team review',
    description: 'Plan, review; then\ndecide',
    category: 'jobs',
    type: 'interview',
    sourceType: 'interview',
    sourceId: 'job-035',
    startAt: '2026-12-14T09:00:00.000Z',
    endAt: '2026-12-14T10:00:00.000Z',
    allDay: false,
    locationText: 'Room A, Nairobi',
    recurrenceRule: 'FREQ=WEEKLY;COUNT=3',
    reminders: [{ minutesBefore: 30 }],
    attendees: ['owner-035', 'guest-035'],
    ...overrides,
  };
}

test('prompt 035 create, view, update and delete CRUD journey', () => {
  const store = new SharedCalendarStore();
  const created = store.createEvent(eventInput(), 'event-035-crud');
  assert.equal(store.getEvent(created.eventId, 'owner-035')?.title, 'Team review');
  assert.equal(store.getEvent(created.eventId, 'guest-035')?.eventId, created.eventId);

  const updated = store.updateEvent(created.eventId, 'owner-035', {
    title: 'Final interview', description: 'Updated', locationText: 'Main office',
  });
  assert.equal(updated.title, 'Final interview');
  assert.equal(updated.description, 'Updated');
  assert.equal(updated.locationText, 'Main office');

  const deleted = store.deleteEvent(created.eventId, 'owner-035');
  assert.equal(deleted.eventId, created.eventId);
  assert.equal(store.getEvent(created.eventId, 'owner-035'), undefined);
  assert.throws(() => store.updateEvent(created.eventId, 'owner-035', { title: 'Missing' }), /unauthorized owner/i);
});

test('prompt 035 recurrence expands daily weekly and monthly occurrences', () => {
  const store = new SharedCalendarStore();
  const event = store.createEvent(eventInput({ recurrenceRule: 'FREQ=WEEKLY;COUNT=3' }), 'event-035-recur');
  const occurrences = expandCalendarRecurrence(event);
  assert.equal(occurrences.length, 3);
  assert.equal(occurrences[0].startAt, '2026-12-14T09:00:00.000Z');
  assert.equal(occurrences[2].startAt, '2026-12-28T09:00:00.000Z');

  const monthly = store.createEvent(eventInput({ recurrenceRule: 'FREQ=MONTHLY;COUNT=2', startAt: '2026-12-31T09:00:00.000Z', endAt: '2026-12-31T10:00:00.000Z' }), 'event-035-monthly');
  assert.equal(expandCalendarRecurrence(monthly).length, 2);
});

test('prompt 035 ICS escaping and all/single export', () => {
  assert.equal(escapeICSText('Plan, review; then\ndecide\\later'), 'Plan\\, review\\; then\\ndecide\\\\later');
  const event = new SharedCalendarStore().createEvent(eventInput(), 'event-035-ics');
  const single = exportCalendarEventICS(event);
  assert.match(single, /^BEGIN:VCALENDAR/);
  assert.match(single, /UID:event-035-ics/);
  assert.match(single, /SUMMARY:Team review/);
  assert.match(single, /DESCRIPTION:Plan\\, review\\; then\\ndecide/);
  assert.match(single, /BEGIN:VALARM/);
  assert.match(single, /TRIGGER:-PT30M/);
  const all = exportCalendarICS([event]);
  assert.equal((all.match(/BEGIN:VEVENT/g) ?? []).length, 1);
});

test('prompt 035 day week month agenda and category filters', () => {
  const store = new SharedCalendarStore();
  store.createEvent(eventInput({ category: 'jobs', sourceType: 'interview', sourceId: 'job-a', startAt: '2026-12-14T09:00:00.000Z', endAt: '2026-12-14T10:00:00.000Z' }), 'event-035-day');
  store.createEvent(eventInput({ category: 'education', type: 'class', sourceType: 'class', sourceId: 'class-a', startAt: '2026-12-16T09:00:00.000Z', endAt: '2026-12-16T10:00:00.000Z' }), 'event-035-class');
  store.createEvent(eventInput({ category: 'health', type: 'appointment', sourceType: 'appointment', sourceId: 'health-a', startAt: '2027-01-05T09:00:00.000Z', endAt: '2027-01-05T10:00:00.000Z' }), 'event-035-health');

  assert.equal(store.listCalendarEvents('owner-035', { view: 'day', date: '2026-12-14' }).length, 1);
  assert.equal(store.listCalendarEvents('owner-035', { view: 'week', date: '2026-12-16' }).length, 2);
  assert.equal(store.listCalendarEvents('owner-035', { view: 'month', date: '2026-12-16' }).length, 2);
  assert.equal(store.listCalendarEvents('owner-035', { view: 'agenda', dateFrom: '2026-12-15', dateTo: '2027-01-06' }).length, 2);
  assert.equal(store.listCalendarEvents('owner-035', { categories: ['education'] }).length, 1);
  assert.equal(store.listCalendarEvents('owner-035', { category: 'health' }).length, 1);
});

test('prompt 035 reminder scheduling and due contracts', () => {
  const store = new SharedCalendarStore();
  const event = store.createEvent(eventInput({ reminders: [{ minutesBefore: 30 }, { minutesBefore: 1440 }], type: 'interview' }), 'event-035-reminder');
  const scheduled = store.scheduleEventReminders(event, '2026-12-14T08:00:00.000Z');
  assert.equal(scheduled.length, 2);
  assert.equal(scheduled[0].scheduledFor, '2026-12-14T08:30:00.000Z');
  assert.equal(scheduled[1].scheduledFor, '2026-12-13T09:00:00.000Z');
  assert.deepEqual([...scheduled[0].channels], ['in_app', 'push', 'sms', 'email', 'whatsapp']);
  assert.equal(store.getReminderDueEvents('2026-12-14T08:30:00.000Z')[0].eventId, event.eventId);
});

test('prompt 035 route and hook contracts and calendar events', () => {
  assert.equal(CALENDAR_ROUTE_CONTRACT.runtimeImplemented, false);
  assert.deepEqual(CALENDAR_ROUTE_CONTRACT.routes.map((route) => `${route.method} ${route.path}`), [
    'GET /api/calendar/events', 'POST /api/calendar/events', 'PATCH /api/calendar/events/:id',
    'DELETE /api/calendar/events/:id', 'GET /api/calendar/export.ics',
    'POST /api/calendar/sync/google', 'POST /api/calendar/sync/outlook', 'DELETE /api/calendar/sync/:id',
  ]);
  assert.deepEqual([...CALENDAR_EVENTS], [
    'calendar.event.created', 'calendar.event.updated', 'calendar.event.cancelled', 'calendar.event.reminder_due',
  ]);
});

test('prompt 035 platform-wins conflict resolution', () => {
  const store = new SharedCalendarStore();
  const platform = store.createEvent(eventInput({ title: 'Platform interview' }), 'event-035-platform');
  const external = store.createEvent(eventInput({ title: 'Outdated external interview', sourceType: 'external-calendar' }), 'event-035-external');
  const resolution = resolvePlatformConflict(platform, external);
  assert.equal(resolution.winner, 'platform');
  assert.equal(resolution.event.eventId, 'event-035-platform');
  assert.equal(store.resolveCalendarConflict(platform, external).winner, 'platform');
});

test('prompt 035 sync boundaries stay unconfigured and deletions are owner safe', async () => {
  const store = new SharedCalendarStore();
  const sync = await store.requestCalendarSync('owner-035', 'google');
  assert.equal(sync.status, 'unconfigured');
  assert.equal(sync.providerAccountId, '');
  assert.equal(store.revokeSync(sync.syncId, 'owner-035').status, 'revoked');
  assert.throws(() => store.revokeSync(sync.syncId, 'other-035'), /unauthorized/i);

  await assert.doesNotReject(() => store.requestCalendarSync('owner-035', 'outlook'));
  await assert.doesNotReject(() => store.requestCalendarSync('owner-035', 'apple'));
});

test('prompt 035 invalid and unauthorized CRUD operations', () => {
  const store = new SharedCalendarStore();
  assert.throws(() => store.createEvent(eventInput({ title: '' })), /owner, title, category and source/i);
  assert.throws(() => store.createEvent(eventInput({ endAt: '2026-12-14T09:00:00.000Z' })), /valid start and end time/i);
  assert.throws(() => store.createEvent(eventInput({ reminders: [{ minutesBefore: -5 }] })), /non-negative integer/i);

  const event = store.createEvent(eventInput(), 'event-035-invalid');
  assert.throws(() => store.updateEvent(event.eventId, 'other-035', { title: 'No' }), /unauthorized owner/i);
  assert.throws(() => store.deleteEvent(event.eventId, 'other-035'), /unauthorized owner/i);
  assert.throws(() => store.updateEvent(event.eventId, 'owner-035', { endAt: event.startAt }), /valid start and end time/i);
});

test('prompt 035 health appointment and education class integration appearance', () => {
  const store = new SharedCalendarStore();
  store.createEvent(eventInput({ category: 'health', type: 'appointment', sourceType: 'appointment', sourceId: 'appointment-035', title: 'Health appointment' }), 'event-035-health-auto');
  store.createEvent(eventInput({ category: 'education', type: 'class', sourceType: 'class', sourceId: 'class-035', title: 'Education class' }), 'event-035-class-auto');
  assert.equal(store.listEvents('owner-035', 'health')[0].title, 'Health appointment');
  assert.equal(store.listEvents('owner-035', 'education')[0].title, 'Education class');
});

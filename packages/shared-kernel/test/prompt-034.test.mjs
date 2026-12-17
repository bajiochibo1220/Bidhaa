import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CALENDAR_EVENT_TYPES,
  SharedCalendarStore,
  UnconfiguredCalendarSyncAdapter,
} from '../src/calendar/index.ts';

function eventInput(overrides = {}) {
  return {
    userId: 'owner-034',
    title: 'Calendar item',
    description: 'Prompt 034 calendar item',
    category: 'health',
    sourceType: 'appointment',
    sourceId: 'health-034',
    startAt: '2026-12-15T09:00:00.000Z',
    endAt: '2026-12-15T09:30:00.000Z',
    allDay: false,
    locationId: 'clinic-034',
    locationText: 'City Clinic',
    recurrenceRule: 'FREQ=WEEKLY;COUNT=4',
    reminders: [{ minutesBefore: 30 }],
    attendees: ['owner-034', 'guest-034'],
    ...overrides,
  };
}

test('prompt 034 event and sync owner isolation', () => {
  const store = new SharedCalendarStore();
  const event = store.createEvent(eventInput(), 'event-034-owner');
  assert.equal(store.getEvent(event.eventId, 'owner-034')?.eventId, 'event-034-owner');
  assert.equal(store.getEvent(event.eventId, 'other-034'), undefined);
  assert.equal(store.listEvents('other-034').length, 0);

  assert.throws(() => store.updateStatus(event.eventId, 'other-034', 'cancelled'), /unauthorized owner/i);

  const sync = store.recordSync({
    syncId: 'sync-034-owner', userId: 'owner-034', provider: 'google',
    providerAccountId: 'google-account-034', providerCalendarId: 'calendar-034',
    syncDirection: 'bidirectional', status: 'connected',
  });
  assert.equal(store.getSync(sync.syncId, 'owner-034')?.syncId, 'sync-034-owner');
  assert.equal(store.getSync(sync.syncId, 'other-034'), undefined);
});

test('prompt 034 valid and invalid event ranges', () => {
  const store = new SharedCalendarStore();
  const event = store.createEvent(eventInput(), 'event-034-range');
  assert.equal(event.status, 'confirmed');
  assert.equal(event.allDay, false);
  assert.equal(event.locationId, 'clinic-034');
  assert.equal(event.locationText, 'City Clinic');
  assert.equal(event.recurrenceRule, 'FREQ=WEEKLY;COUNT=4');

  assert.throws(() => store.createEvent(eventInput({ endAt: event.startAt })), /valid start and end time/i);
  assert.throws(() => store.createEvent(eventInput({ startAt: 'invalid', endAt: 'invalid' })), /valid start and end time/i);
  assert.throws(() => store.createEvent(eventInput({ reminders: [{ minutesBefore: -1 }] })), /non-negative integer/i);
});

test('prompt 034 health education and commerce event types', () => {
  assert.deepEqual([...CALENDAR_EVENT_TYPES.health], ['appointment', 'follow-up', 'vaccination', 'lab-pickup', 'surgery']);
  assert.deepEqual([...CALENDAR_EVENT_TYPES.education], ['class', 'exam', 'deadline', 'event', 'graduation']);
  assert.deepEqual([...CALENDAR_EVENT_TYPES.commerce], ['order-delivery', 'service-booking']);

  const store = new SharedCalendarStore();
  assert.equal(store.createEvent(eventInput({ category: 'health', sourceType: 'vaccination' }), 'event-034-health').category, 'health');
  assert.equal(store.createEvent(eventInput({ category: 'education', sourceType: 'exam', sourceId: 'exam-034' }), 'event-034-education').category, 'education');
  assert.equal(store.createEvent(eventInput({ category: 'commerce', sourceType: 'order-delivery', sourceId: 'order-034' }), 'event-034-commerce').category, 'commerce');
  assert.throws(() => store.createEvent(eventInput({ category: 'health', sourceType: 'exam' })), /Invalid health calendar event type/i);
});

test('prompt 034 event status and source fields', () => {
  const store = new SharedCalendarStore();
  const event = store.createEvent(eventInput(), 'event-034-status');
  assert.equal(store.updateStatus(event.eventId, 'owner-034', 'tentative').status, 'tentative');
  assert.equal(store.updateStatus(event.eventId, 'owner-034', 'cancelled').status, 'cancelled');

  const confirmed = store.createEvent(eventInput({ sourceType: 'follow-up', sourceId: 'followup-034' }), 'event-034-confirmed');
  assert.equal(confirmed.sourceType, 'follow-up');
  assert.equal(confirmed.sourceId, 'followup-034');
  assert.equal(confirmed.description, 'Prompt 034 calendar item');
  assert.deepEqual([...confirmed.attendees], ['owner-034', 'guest-034']);
});

test('prompt 034 sync isolation and revoked sync', () => {
  const store = new SharedCalendarStore();
  const sync = store.recordSync({
    syncId: 'sync-034-revoke', userId: 'owner-034', provider: 'outlook',
    providerAccountId: 'outlook-account-034', providerCalendarId: 'work-calendar-034',
    syncDirection: 'outbound', lastSyncedAt: '2026-12-14T20:00:00.000Z', status: 'connected',
  });
  assert.equal(store.revokeSync(sync.syncId, 'owner-034', '2026-12-14T21:00:00.000Z').status, 'revoked');
  assert.equal(store.getSync(sync.syncId, 'owner-034')?.status, 'revoked');
  assert.throws(() => store.revokeSync(sync.syncId, 'other-034'), /unauthorized user/i);
  assert.equal(store.getSync(sync.syncId, 'other-034'), undefined);
});

test('prompt 034 unconfigured provider adapter', async () => {
  const adapter = new UnconfiguredCalendarSyncAdapter();
  const sync = await adapter.connect('owner-034', 'apple');
  assert.equal(sync.userId, 'owner-034');
  assert.equal(sync.provider, 'apple');
  assert.equal(sync.status, 'unconfigured');
  assert.equal(sync.providerAccountId, '');
  assert.equal(sync.providerCalendarId, '');
  assert.equal(sync.syncDirection, 'bidirectional');
  assert.equal(sync.lastSyncedAt, undefined);
});

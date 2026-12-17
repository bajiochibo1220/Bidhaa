import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NotificationStore,
  UnconfiguredNotificationChannelAdapter,
} from '../src/notifications/index.ts';
import {
  SharedCalendarStore,
  UnconfiguredCalendarSyncAdapter,
} from '../src/calendar/index.ts';
import { SharedInboxStore } from '../src/inbox/index.ts';

test('prompt 006 notification center supports category filtering, preferences and read isolation', async () => {
  const notifications = new NotificationStore();
  const notification = notifications.create({
    userId: 'person-006',
    type: 'health',
    category: 'health',
    title: 'Appointment reminder',
    body: 'Your appointment is tomorrow',
    deepLink: '/health/appointments/appt-006',
    priority: 'high',
    metadata: { appointmentId: 'appt-006' },
  }, 'notification-006', '2026-12-14T10:00:00.000Z');

  notifications.setPreference({
    userId: 'person-006',
    type: 'health',
    channel: 'push',
    enabled: true,
    quietHours: { start: '22:00', end: '07:00' },
    digest: 'daily',
  });

  assert.equal(notifications.get(notification.notificationId, 'person-006')?.read, false);
  assert.equal(notifications.get(notification.notificationId, 'person-other'), undefined);
  assert.equal(notifications.list('person-006', 'health').length, 1);
  assert.equal(notifications.markRead(notification.notificationId, 'person-006').read, true);

  const delivery = notifications.queueDelivery({ notificationId: notification.notificationId, channel: 'in_app' }, 'delivery-006');
  assert.equal(delivery.status, 'queued');
  assert.equal(notifications.updateDelivery(delivery.deliveryId, 'delivered').status, 'delivered');

  const adapter = new UnconfiguredNotificationChannelAdapter();
  assert.deepEqual(await adapter.deliver(notification, 'push'), { status: 'unconfigured' });
});

test('prompt 006 notification validation and priority/channel policies reject invalid data', () => {
  const notifications = new NotificationStore();

  assert.throws(() => notifications.create({
    userId: '', type: 'system', category: 'system', title: '', body: '', deepLink: '', priority: 'critical', metadata: {},
  }), /required/);

  const medium = notifications.create({
    userId: 'person-006', type: 'matching', category: 'jobs', title: 'Job match', body: 'A matching role is available', deepLink: '/jobs/job-006', priority: 'medium', metadata: {},
  }, 'notification-medium');
  assert.throws(() => notifications.queueDelivery({ notificationId: medium.notificationId, channel: 'push' }), /opt-in preference/);

  notifications.setPreference({ userId: 'person-006', type: 'matching', channel: 'push', enabled: true, digest: 'daily' });
  assert.equal(notifications.queueDelivery({ notificationId: medium.notificationId, channel: 'push' }, 'delivery-medium').status, 'queued');

  const critical = notifications.create({
    userId: 'person-006', type: 'emergency', category: 'health', title: 'Emergency', body: 'Immediate action required', deepLink: '/health/emergency', priority: 'critical', metadata: {},
  }, 'notification-critical');
  assert.equal(notifications.queueDelivery({ notificationId: critical.notificationId, channel: 'voice' }, 'delivery-voice').channel, 'voice');
  assert.throws(() => notifications.markRead(critical.notificationId, 'person-other'), /unauthorized/);
});

test('prompt 006 matching integration creates opt-in medium notifications for matched users', () => {
  const notifications = new NotificationStore();
  const matches = notifications.notifyMatchedUsers({
    sourceType: 'job',
    sourceId: 'job-006',
    category: 'jobs',
    candidateUserIds: ['person-006', 'person-007'],
    title: 'Matching candidate',
    body: 'A new job matches your profile',
  });

  assert.equal(matches.length, 2);
  assert.equal(matches[0].priority, 'medium');
  assert.equal(matches[0].deepLink, '/job/job-006');
  assert.throws(() => notifications.notifyMatchedUsers({
    sourceType: 'scholarship', sourceId: '', category: 'education', candidateUserIds: [], title: '', body: '',
  }), /required/);
});

test('prompt 006 calendar validates times, isolates owners and revokes sync adapters safely', async () => {
  const calendar = new SharedCalendarStore();
  const event = calendar.createEvent({
    userId: 'person-006',
    title: 'Health appointment',
    category: 'health',
    sourceType: 'appointment',
    sourceId: 'appt-006',
    startAt: '2026-12-15T09:00:00.000Z',
    endAt: '2026-12-15T10:00:00.000Z',
    location: 'Nairobi Clinic',
    recurrence: 'none',
    reminders: [{ minutesBefore: 30 }],
    attendees: ['person-006', 'provider-006'],
  }, 'event-006');

  assert.equal(calendar.getEvent(event.eventId, 'provider-006')?.eventId, 'event-006');
  assert.equal(calendar.getEvent(event.eventId, 'person-other'), undefined);
  assert.equal(calendar.listEvents('provider-006', 'health').length, 1);
  assert.throws(() => calendar.updateStatus(event.eventId, 'person-other', 'cancelled'), /unauthorized/);
  assert.throws(() => calendar.createEvent({
    userId: 'person-006', title: 'Invalid', category: 'events', sourceType: 'event', sourceId: 'event-invalid',
    startAt: '2026-12-15T10:00:00.000Z', endAt: '2026-12-15T09:00:00.000Z', reminders: [], attendees: [],
  }), /valid start and end/);

  const adapter = new UnconfiguredCalendarSyncAdapter();
  const sync = await adapter.connect('person-006', 'google');
  calendar.recordSync(sync);
  assert.equal(calendar.getSync(sync.syncId, 'person-006')?.status, 'unconfigured');
  assert.equal(calendar.getSync(sync.syncId, 'person-other'), undefined);
  assert.equal(calendar.revokeSync(sync.syncId, 'person-006').status, 'revoked');
});

test("prompt 006 Let's Talk opens a feed-card DM with business context", () => {
  const inbox = new SharedInboxStore();
  const thread = inbox.createLetsTalkThread({
    requesterSubjectId: 'person-006',
    businessSubjectId: 'business-006',
    card: {
      cardId: 'card-006',
      title: 'Consultation offer',
      category: 'health',
      reference: 'health-offer-006',
      excerpt: 'A 30 minute consultation',
    },
  }, 'thread-lets-talk-006', '2026-12-14T10:30:00.000Z', 'message-lets-talk-006');

  assert.equal(thread.sourceCard?.cardId, 'card-006');
  assert.equal(inbox.listMessages(thread.threadId, 'business-006')[0].attachments[0].kind, 'feed_card');
  assert.equal(inbox.listMessages(thread.threadId, 'person-other').length, 0);
});

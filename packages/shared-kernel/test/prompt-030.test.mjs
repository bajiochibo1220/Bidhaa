import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NotificationStore,
  UnconfiguredNotificationChannelAdapter,
} from '../src/notifications/index.ts';

test('prompt 030 notification center isolates users and filters categories', () => {
  const notifications = new NotificationStore();
  notifications.create({
    userId: 'person-030', type: 'health', category: 'health',
    title: 'Appointment reminder', body: 'Your appointment is tomorrow',
    deepLink: '/health/appointments/apt-030', priority: 'high', metadata: {},
  }, 'notification-030-health', '2026-12-14T10:00:00.000Z');
  notifications.create({
    userId: 'person-030', type: 'jobs', category: 'jobs',
    title: 'Job match', body: 'A matching role is available',
    deepLink: '/jobs/job-030', priority: 'medium', metadata: {},
  }, 'notification-030-job', '2026-12-14T11:00:00.000Z');
  notifications.create({
    userId: 'person-other', type: 'health', category: 'health',
    title: 'Private reminder', body: 'Other user reminder',
    deepLink: '/health/private', priority: 'high', metadata: {},
  }, 'notification-030-other', '2026-12-14T12:00:00.000Z');

  assert.equal(notifications.getNotificationCenter('person-030').length, 2);
  assert.equal(notifications.getNotificationCenter('person-030', 'health').length, 1);
  assert.equal(notifications.list('person-030', 'jobs')[0].notificationId, 'notification-030-job');
  assert.equal(notifications.get('notification-030-health', 'person-other'), undefined);

  notifications.setPreference({
    userId: 'person-030', type: 'health', channel: 'push', enabled: true,
    quietHours: { start: '22:00', end: '07:00' }, digest: 'daily',
  });
  notifications.setPreference({
    userId: 'person-other', type: 'health', channel: 'push', enabled: false, digest: 'weekly',
  });

  assert.equal(notifications.getPreferences('person-030')[0].digest, 'daily');
  assert.equal(notifications.getPreferences('person-other')[0].digest, 'weekly');
  assert.equal(notifications.getPreferences('person-other')[0].enabled, false);

  notifications.markRead('notification-030-health', 'person-030');
  assert.equal(notifications.get('notification-030-health', 'person-030').read, true);
  assert.throws(() => notifications.markRead('notification-030-health', 'person-other'), /unauthorized/);
  assert.equal(notifications.get('notification-030-health', 'person-other'), undefined);
});

test('prompt 030 multi-channel guards, digest boundary and adapter boundary', async () => {
  const notifications = new NotificationStore();
  const daily = notifications.create({
    userId: 'person-030', type: 'health', category: 'health',
    title: 'Daily health update', body: 'Review today’s health summary',
    deepLink: '/health/summary', priority: 'medium', metadata: {},
  }, 'notification-030-daily', '2026-12-14T09:30:00.000Z');
  const outside = notifications.create({
    userId: 'person-030', type: 'health', category: 'health',
    title: 'Outside update', body: 'Outside the digest window',
    deepLink: '/health/outside', priority: 'medium', metadata: {},
  }, 'notification-030-outside', '2026-12-13T09:30:00.000Z');
  const other = notifications.create({
    userId: 'person-other', type: 'health', category: 'health',
    title: 'Private digest item', body: 'Not in another user digest',
    deepLink: '/health/private', priority: 'medium', metadata: {},
  }, 'notification-030-private', '2026-12-14T09:45:00.000Z');

  notifications.setPreference({
    userId: 'person-030', type: 'health', channel: 'push', enabled: true, digest: 'daily',
  });
  notifications.setPreference({
    userId: 'person-030', type: 'emergency', channel: 'email', enabled: true, digest: 'none',
  });

  assert.throws(() => notifications.queueDelivery({
    notificationId: daily.notificationId, channel: 'email',
  }), /restricted to critical|opt-in preference/);
  assert.equal(notifications.queueDelivery({
    notificationId: daily.notificationId, channel: 'push',
  }, 'delivery-030-push').status, 'queued');

  const critical = notifications.create({
    userId: 'person-030', type: 'emergency', category: 'health',
    title: 'Emergency', body: 'Immediate assistance required',
    deepLink: '/health/emergency', priority: 'critical', metadata: {},
  }, 'notification-030-critical', '2026-12-14T10:00:00.000Z');
  assert.equal(notifications.queueDelivery({
    notificationId: critical.notificationId, channel: 'email',
  }, 'delivery-030-email').channel, 'email');

  const digest = notifications.createDigest({
    userId: 'person-030', digest: 'daily', category: 'health',
    windowStart: '2026-12-14T00:00:00.000Z',
    windowEnd: '2026-12-14T23:59:59.999Z',
  }, 'digest-030', '2026-12-14T12:00:00.000Z');

  assert.deepEqual(digest.notificationIds, [daily.notificationId]);
  assert.equal(digest.notificationIds.includes(outside.notificationId), false);
  assert.equal(digest.notificationIds.includes(other.notificationId), false);
  assert.equal(notifications.getDigest(digest.digestId, 'person-030')?.digestId, digest.digestId);
  assert.equal(notifications.getDigest(digest.digestId, 'person-other'), undefined);

  const adapter = new UnconfiguredNotificationChannelAdapter();
  assert.deepEqual(await adapter.deliver(critical, 'email'), { status: 'unconfigured' });
  assert.deepEqual(await adapter.deliver(critical, 'push'), { status: 'unconfigured' });
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NOTIFICATION_SUBTYPES_BY_CATEGORY,
  NotificationStore,
} from '../src/notifications/index.ts';

function createNotification(store, overrides = {}, now = '2026-12-14T10:00:00.000Z') {
  return store.create({
    userId: 'person-031',
    type: 'appointment_reminder',
    category: 'health',
    title: 'Appointment reminder',
    body: 'Your appointment is tomorrow',
    deepLink: '/health/appointments/31',
    priority: 'high',
    icon: 'calendar',
    metadata: {},
    ...overrides,
  }, overrides.notificationId ?? 'notification-031', now);
}

test('prompt 031 validates priorities, category subtypes and channels', () => {
  const store = new NotificationStore();
  assert.deepEqual(NOTIFICATION_SUBTYPES_BY_CATEGORY.health, ['appointment_reminder', 'appointment_confirmed', 'lab_result_ready', 'prescription_ready', 'vaccination_due']);
  assert.throws(() => createNotification(store, { priority: 'urgent', notificationId: 'bad-priority' }), /Invalid notification priority/);
  assert.throws(() => createNotification(store, { type: 'like', notificationId: 'bad-subtype' }), /Invalid notification type for category/);
  assert.throws(() => store.setPreference({ userId: 'person-031', type: 'health', channel: 'carrier_pigeon', enabled: true, digest: 'daily' }), /Invalid notification channel/);
  assert.throws(() => store.setPreference({ userId: 'person-031', type: 'health', channel: 'push', enabled: true, digest: 'hourly' }), /Invalid notification digest mode/);
  assert.throws(() => store.queueDelivery({ notificationId: 'missing', channel: 'carrier_pigeon' }), /Unknown notification|Invalid notification channel/);

  const notification = createNotification(store);
  assert.throws(() => store.queueDelivery({ notificationId: notification.notificationId, channel: 'voice' }), /Voice channel is restricted/);
});

test('prompt 031 quiet-hours and digest behavior keeps instant and batched routing distinct', () => {
  const store = new NotificationStore();
  store.setPreference({
    userId: 'person-031', type: 'health', channel: 'push', enabled: true,
    quietHours: { start: '22:00', end: '07:00' }, digest: 'daily',
  });
  const notification = createNotification(store);
  assert.equal(store.shouldDeferForQuietHours(notification, 'push', new Date('2026-12-14T23:30:00.000Z')), true);
  assert.equal(store.isInQuietHours('person-031', 'push', new Date('2026-12-14T12:00:00.000Z')), false);
  assert.equal(store.queueDelivery({ notificationId: notification.notificationId, channel: 'push' }, 'delivery-031').status, 'queued');

  const medium = createNotification(store, { notificationId: 'notification-031-medium', priority: 'medium', type: 'vaccination_due' });
  assert.throws(() => store.queueDelivery({ notificationId: medium.notificationId, channel: 'sms' }), /opt-in preference/);
  store.setPreference({ userId: 'person-031', type: 'vaccination_due', channel: 'sms', enabled: true, digest: 'weekly' });
  assert.equal(store.queueDelivery({ notificationId: medium.notificationId, channel: 'sms' }, 'delivery-031-medium').status, 'queued');

  const digest = store.createDigest({
    userId: 'person-031', digest: 'daily', category: 'health',
    windowStart: '2026-12-14T00:00:00.000Z', windowEnd: '2026-12-14T23:59:59.999Z',
  }, 'digest-031');
  assert.deepEqual(digest.notificationIds, [medium.notificationId]);
});

test('prompt 031 delivery status transitions are validated', () => {
  const store = new NotificationStore();
  const notification = createNotification(store, { priority: 'critical', type: 'security_alert', category: 'system' });
  const delivery = store.queueDelivery({ notificationId: notification.notificationId, channel: 'voice' }, 'delivery-031-transition');
  assert.equal(store.updateDelivery(delivery.deliveryId, 'sent', undefined, '2026-12-14T18:00:00.000Z').status, 'sent');
  assert.equal(store.updateDelivery(delivery.deliveryId, 'delivered', undefined, '2026-12-14T18:01:00.000Z').status, 'delivered');
  assert.equal(store.updateDelivery(delivery.deliveryId, 'opened', undefined, '2026-12-14T18:02:00.000Z').status, 'opened');
  assert.throws(() => store.updateDelivery(delivery.deliveryId, 'queued'), /Invalid notification delivery transition/);
  assert.throws(() => store.updateDelivery(delivery.deliveryId, 'bad-status'), /Invalid notification delivery status/);
});

test('prompt 031 owner isolation covers notification, delivery and digest reads', () => {
  const store = new NotificationStore();
  const mine = createNotification(store);
  const theirs = createNotification(store, { notificationId: 'notification-031-other', userId: 'person-031-other', title: 'Private' });
  const mineDelivery = store.queueDelivery({ notificationId: mine.notificationId, channel: 'push' }, 'delivery-031-mine');
  store.queueDelivery({ notificationId: theirs.notificationId, channel: 'push' }, 'delivery-031-theirs');

  assert.equal(store.get(mine.notificationId, 'person-031-other'), undefined);
  assert.equal(store.getDelivery(mineDelivery.deliveryId, 'person-031-other'), undefined);
  assert.equal(store.getDelivery(mineDelivery.deliveryId, 'person-031')?.deliveryId, mineDelivery.deliveryId);

  const digest = store.createDigest({ userId: 'person-031', digest: 'weekly', windowStart: '2026-12-08T00:00:00.000Z', windowEnd: '2026-12-14T23:59:59.999Z' }, 'digest-031-private');
  assert.equal(store.getDigest(digest.digestId, 'person-031')?.digestId, digest.digestId);
  assert.equal(store.getDigest(digest.digestId, 'person-031-other'), undefined);
});

test('prompt 031 quiet-hours require valid HH:mm ranges', () => {
  const store = new NotificationStore();
  assert.throws(() => store.setPreference({
    userId: 'person-031', type: 'health', channel: 'push', enabled: true,
    quietHours: { start: '25:00', end: '07:00' }, digest: 'none',
  }), /HH:mm start and end times/);
});

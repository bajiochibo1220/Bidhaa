import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NOTIFICATION_ROUTE_CONTRACT,
  NotificationStore,
} from '../src/notifications/index.ts';

const now = '2026-12-14T12:00:00.000Z';

function notify(store, overrides = {}) {
  return store.notify(overrides.userId ?? 'person-032', {
    type: 'appointment_reminder',
    priority: 'high',
    payload: {
      category: 'health',
      title: 'Appointment tomorrow',
      body: 'Your appointment is at 3pm',
      deepLink: '/health/appointments/32',
      metadata: { appointmentId: 'appointment-32' },
    },
    ...overrides.input,
  }, overrides.notificationId ?? 'notification-032', now);
}

test('prompt 032 notify routes priority and preserves category integration', () => {
  const store = new NotificationStore();
  const critical = store.notify('person-032', {
    type: 'sos_triggered',
    priority: 'critical',
    payload: { category: 'emergency', title: 'SOS triggered', body: 'Emergency help requested', deepLink: '/health/sos/32' },
  }, 'notification-032-critical', now);
  const high = notify(store, { notificationId: 'notification-032-high' });

  assert.equal(critical.category, 'emergency');
  assert.equal(critical.priority, 'critical');
  assert.equal(high.category, 'health');
  assert.ok(store.getDeliveriesForNotification(high.notificationId).some((delivery) => delivery.channel === 'in_app'));
  assert.ok(store.getDeliveriesForNotification(critical.notificationId).some((delivery) => delivery.channel === 'push'));
  assert.equal(NOTIFICATION_ROUTE_CONTRACT.runtimeImplemented, false);
});

test('prompt 032 create, deliver, mark read and unread accuracy', () => {
  const store = new NotificationStore();
  const notification = notify(store);
  const delivery = store.queueDelivery({ notificationId: notification.notificationId, channel: 'push' }, 'delivery-032', now);
  assert.equal(store.updateDelivery(delivery.deliveryId, 'delivered', undefined, '2026-12-14T12:01:00.000Z').status, 'delivered');

  assert.equal(store.getUnreadCount('person-032'), 1);
  assert.equal(store.markRead(notification.notificationId, 'person-032', '2026-12-14T12:02:00.000Z').read, true);
  assert.equal(store.getUnreadCount('person-032'), 0);
  assert.throws(() => store.markRead(notification.notificationId, 'person-other'), /unauthorized/);
});

test('prompt 032 invalid and unauthorized inputs are rejected', () => {
  const store = new NotificationStore();
  assert.throws(() => store.notify('', { type: 'appointment_reminder', priority: 'high', payload: { category: 'health', title: 'x', body: 'y', deepLink: '/x' } }), /user|required/i);
  assert.throws(() => store.notify('person-032', { type: 'like', priority: 'high', payload: { category: 'health', title: 'x', body: 'y', deepLink: '/x' } }), /Invalid notification type/);

  const mine = notify(store);
  assert.throws(() => store.markRead(mine.notificationId, 'person-other'), /unauthorized/);
  assert.throws(() => store.dismiss(mine.notificationId, 'person-other'), /unauthorized/);
  assert.throws(() => store.listNotifications('', {}), /user|required/i);
});

test('prompt 032 list filters, mark all read and dismiss stay owner scoped', () => {
  const store = new NotificationStore();
  const health = notify(store, { notificationId: 'notification-032-health' });
  store.notify('person-032', { type: 'scholarship_match', priority: 'medium', payload: { category: 'education', title: 'Scholarship match', body: 'A scholarship matches your profile', deepLink: '/education/scholarships/32' } }, 'notification-032-education', now);
  store.notify('person-other', { type: 'appointment_reminder', priority: 'high', payload: { category: 'health', title: 'Private', body: 'Private reminder', deepLink: '/health/private' } }, 'notification-032-private', now);

  assert.equal(store.listNotifications('person-032', { unreadOnly: true }).length, 2);
  assert.equal(store.listNotifications('person-032', { category: 'health' }).length, 1);
  assert.equal(store.listNotifications('person-032', { type: 'scholarship_match' }).length, 1);
  assert.equal(store.markAllRead('person-032', '2026-12-14T12:03:00.000Z').length, 2);
  assert.equal(store.getUnreadCount('person-032'), 0);
  assert.equal(store.dismiss(health.notificationId, 'person-032', '2026-12-14T12:04:00.000Z').notificationId, health.notificationId);
  assert.equal(store.listNotifications('person-032', {}).some((item) => item.notificationId === health.notificationId), false);
  assert.equal(store.deleteNotification('notification-032-education', 'person-032', '2026-12-14T12:04:00.000Z').notificationId, 'notification-032-education');
  assert.equal(store.listNotifications('person-032', {}).some((item) => item.notificationId === 'notification-032-education'), false);
  assert.equal(store.getUnreadCount('person-other'), 1);
});

test('prompt 032 preferences and quiet hours affect subsequent routing', () => {
  const store = new NotificationStore();
  store.updatePreferences('person-032', [
    { type: 'health', channel: 'push', enabled: true, quietHours: { start: '22:00', end: '07:00' }, digest: 'daily' },
  ]);
  assert.equal(store.getPreferences('person-032')[0].enabled, true);

  const health = notify(store, { notificationId: 'notification-032-preference' });
  assert.equal(store.shouldDeferForQuietHours(health, 'push', new Date('2026-12-14T23:30:00.000Z')), true);
  assert.throws(() => store.updatePreferences('', [{ type: 'health', channel: 'push', enabled: true, digest: 'daily' }]), /user|required/i);

  store.updatePreferences('person-032', [
    { type: 'health', channel: 'push', enabled: false, digest: 'none' },
  ]);
  assert.equal(store.getPreferences('person-032')[0].enabled, false);
});

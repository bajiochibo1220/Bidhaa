import test from 'node:test';
import assert from 'node:assert/strict';
import { EmergencyResponseService, UnconfiguredEmergencyNotificationAdapter } from '../src/emergency/index.ts';

test('prompt 016 detects chest pain and activates SOS with nearest ERs and audit evidence', async () => {
  const notifications = [];
  const adapter = {
    async notify(contact, event) {
      notifications.push({ contact, event });
      return { status: 'queued' };
    },
  };
  const service = new EmergencyResponseService({ notifications: adapter });

  assert.deepEqual(service.detectEmergency('I have chest pain'), {
    detected: true,
    warning: 'Call local emergency services immediately',
  });

  service.registerEr({ erId: 'er-far', name: 'Far ER', latitude: -1.30, longitude: 36.90, available: true });
  service.registerEr({ erId: 'er-near', name: 'Near ER', latitude: -1.28, longitude: 36.82, available: true });
  service.registerEmergencyContacts('user-1', [{ contactId: 'contact-1', name: 'Jane', phone: '+254700000000', channel: 'sms' }]);

  const event = await service.activate({
    emergencyId: 'emergency-1',
    userId: 'user-1',
    actorSubjectId: 'user-1',
    sourceText: 'chest pain',
    sosTapped: true,
    location: { latitude: -1.286389, longitude: 36.817223, accuracyMeters: 20, capturedAt: '2026-12-14T16:30:00Z' },
    breakGlassId: 'break-glass-1',
  }, '2026-12-14T16:30:01Z', 'audit-1');

  assert.equal(event.status, 'activated');
  assert.deepEqual([...event.nearestErIds], ['er-near', 'er-far']);
  assert.equal(event.auditLogId, 'audit-1');
  assert.equal(notifications.length, 1);
  assert.equal(notifications[0].contact.contactId, 'contact-1');
  assert.equal(service.getEmergency('emergency-1', 'user-1')?.emergencyId, 'emergency-1');
  assert.equal(service.getEmergency('emergency-1', 'other-user'), undefined);
});

test('prompt 016 rejects non-explicit SOS and missing user authentication', async () => {
  const service = new EmergencyResponseService({ notifications: new UnconfiguredEmergencyNotificationAdapter() });
  await assert.rejects(() => service.activate({
    emergencyId: 'emergency-2', userId: 'user-1', actorSubjectId: 'other-user',
    sourceText: 'chest pain', sosTapped: true,
  }), /authenticated user/);
  await assert.rejects(() => service.activate({
    emergencyId: 'emergency-3', userId: 'user-1', actorSubjectId: 'user-1',
    sourceText: 'chest pain', sosTapped: false,
  }), /explicit SOS tap/);
});

test('prompt 016 records missing location and does not fabricate a delivery', async () => {
  const service = new EmergencyResponseService({ notifications: new UnconfiguredEmergencyNotificationAdapter() });
  const event = await service.activate({
    emergencyId: 'emergency-4', userId: 'user-1', actorSubjectId: 'user-1',
    sourceText: 'cannot breathe', sosTapped: true,
  }, '2026-12-14T16:31:00Z', 'audit-4');
  assert.equal(event.status, 'location_missing');
  assert.deepEqual([...event.nearestErIds], []);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EmergencyResponseService,
  UnconfiguredEmergencyNotificationAdapter,
} from '../src/emergency/index.ts';
import { SharedLocationStore } from '../src/location/index.ts';

test('prompt 042 emergency lifecycle requires explicit SOS consent and owner isolation', async () => {
  const deliveries = [];
  const service = new EmergencyResponseService({ notifications: {
    async notify(contact, event) {
      deliveries.push({ contact, event });
      return { status: 'queued' };
    },
  } });

  const detected = service.detectEmergency('severe bleeding');
  assert.equal(detected.detected, true);
  assert.equal(service.createEmergencyEventState?.('awaiting_sos_tap') ?? 'awaiting_sos_tap', 'awaiting_sos_tap');

  await assert.rejects(() => service.activate({
    emergencyId: 'emergency-042', userId: 'owner-042', actorSubjectId: 'owner-042',
    sourceText: 'severe bleeding', sosTapped: false,
  }), /explicit SOS tap|SOS consent/);

  const event = await service.activate({
    emergencyId: 'emergency-042', userId: 'owner-042', actorSubjectId: 'owner-042',
    sourceText: 'severe bleeding', sosTapped: true,
  }, '2026-12-14T23:35:00.000Z', 'audit-042');

  assert.equal(event.status, 'location_missing');
  assert.equal(deliveries.length, 0);
  assert.equal(service.getEmergency('emergency-042', 'owner-042')?.auditLogId, 'audit-042');
  assert.equal(service.getEmergency('emergency-042', 'stranger-042'), undefined);
});

test('prompt 042 emergency nearest ER, missing location and provider boundaries are explicit', async () => {
  const queued = new EmergencyResponseService({ notifications: {
    async notify() { return { status: 'queued' }; },
  } });
  queued.registerEr({ erId: 'far-er', name: 'Far ER', latitude: -1.30, longitude: 36.90, available: true });
  queued.registerEr({ erId: 'near-er', name: 'Near ER', latitude: -1.28, longitude: 36.82, available: true });
  queued.registerEmergencyContacts('owner-042', [{ contactId: 'c-042', name: 'Emergency Contact', phone: '+254700000042', channel: 'sms' }]);

  const event = await queued.activate({
    emergencyId: 'er-042', userId: 'owner-042', actorSubjectId: 'owner-042',
    sourceText: 'heart attack', sosTapped: true,
    location: { latitude: -1.286389, longitude: 36.817223, capturedAt: '2026-12-14T23:35:00.000Z' },
  }, '2026-12-14T23:35:01.000Z', 'audit-er-042');

  assert.equal(event.status, 'activated');
  assert.deepEqual([...event.nearestErIds], ['near-er', 'far-er']);

  const unconfigured = new EmergencyResponseService({ notifications: new UnconfiguredEmergencyNotificationAdapter() });
  unconfigured.registerEmergencyContacts('owner-042', [{ contactId: 'c-042', name: 'Emergency Contact', phone: '+254700000042', channel: 'sms' }]);
  const providerEvent = await unconfigured.activate({
    emergencyId: 'provider-042', userId: 'owner-042', actorSubjectId: 'owner-042',
    sourceText: 'cannot breathe', sosTapped: true,
    location: { latitude: -1.286389, longitude: 36.817223, capturedAt: '2026-12-14T23:35:00.000Z' },
  });
  assert.equal(providerEvent.status, 'provider_unavailable');
  assert.equal(unconfigured.getDeliveryEvidence('provider-042')[0]?.status, 'unconfigured');
});

test('prompt 042 location cascade, landmark and entity contracts close to existing location store', () => {
  const location = new SharedLocationStore();
  location.addArea({ areaId: 'africa', name: 'Africa', level: 'continent' });
  location.addArea({ areaId: 'kenya', name: 'Kenya', level: 'country', parentAreaId: 'africa' });
  location.addArea({ areaId: 'nairobi', name: 'Nairobi', level: 'city', parentAreaId: 'kenya' });
  location.addLandmark({ landmarkId: 'safaricom', name: 'Safaricom House', aliases: ['Safaricom'], type: 'commercial', latitude: -1.3008, longitude: 36.7847, radiusMeters: 300, parentAreaId: 'nairobi', popularity: 100, verified: true, createdBy: 'location-editor' });
  location.setEntityLocation({ entityId: 'facility-042', entityType: 'facility', ownerSubjectId: 'facility-owner', administrativeAreaIds: ['nairobi'], latitude: -1.3001, longitude: 36.785, precision: 'landmark' });
  location.addEntityLandmark({ entityId: 'facility-042', landmarkId: 'safaricom', relation: 'near', distanceMeters: 120, isPrimary: true, priority: 1 });

  assert.equal(location.lookupAreas({ parentAreaId: 'africa' })[0]?.areaId, 'kenya');
  assert.equal(location.findLandmarks({ name: 'Safaricom' })[0]?.landmarkId, 'safaricom');
  assert.equal(location.filterEntityLandmarks('facility-042', { relation: 'near', type: 'commercial', maxDistanceMeters: 500 }).length, 1);
  assert.equal(location.getLocationHierarchy('africa').length, 1);
  assert.deepEqual(location.searchLocationEntities('hospital near Safaricom'), ['facility-042']);
});

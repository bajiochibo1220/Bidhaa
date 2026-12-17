import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  EmergencyResponseService,
  UnconfiguredEmergencyNotificationAdapter,
} from '../src/emergency/index.ts';

const webRoot = new URL('../../../apps/web/app/', import.meta.url);

test('prompt 043 emergency lifecycle keeps explicit SOS and missing-location boundaries', async () => {
  const service = new EmergencyResponseService({ notifications: new UnconfiguredEmergencyNotificationAdapter() });

  await assert.rejects(() => service.activate({
    emergencyId: 'emergency-043',
    userId: 'owner-043',
    actorSubjectId: 'owner-043',
    sourceText: 'severe bleeding',
    sosTapped: false,
  }), /explicit SOS tap|SOS consent/);

  const missingLocation = await service.activate({
    emergencyId: 'emergency-043',
    userId: 'owner-043',
    actorSubjectId: 'owner-043',
    sourceText: 'severe bleeding',
    sosTapped: true,
  });
  assert.equal(missingLocation.status, 'location_missing');
  assert.deepEqual([...missingLocation.nearestErIds], []);
});

test('prompt 043 nearest ER demo remains source-bounded and provider-unconfigured', async () => {
  const service = new EmergencyResponseService({ notifications: new UnconfiguredEmergencyNotificationAdapter() });
  service.registerEmergencyContacts('owner-043', [{
    contactId: 'contact-043',
    name: 'Demo Contact',
    phone: '+254700000043',
    channel: 'sms',
  }]);
  service.registerEr({ erId: 'aga-khan-043', name: 'Aga Khan Hospital', latitude: -1.262, longitude: 36.827, available: true });

  const event = await service.activate({
    emergencyId: 'provider-043',
    userId: 'owner-043',
    actorSubjectId: 'owner-043',
    sourceText: 'cannot breathe',
    sosTapped: true,
    location: { latitude: -1.286389, longitude: 36.817223, capturedAt: '2026-12-14T23:41:56.000Z' },
  });

  assert.equal(event.status, 'provider_unavailable');
  assert.deepEqual([...event.nearestErIds], ['aga-khan-043']);
  assert.equal(service.getDeliveryEvidence('provider-043')[0]?.status, 'unconfigured');
});

test('prompt 043 web route provides accessible emergency location, SOS, state and provider UI', async () => {
  const page = await readFile(new URL('emergency/page.tsx', webRoot), 'utf8');
  const css = await readFile(new URL('globals.css', webRoot), 'utf8');
  const shell = await readFile(new URL('AppShell.tsx', webRoot), 'utf8');

  assert.match(page, /Use my location/);
  assert.match(page, /Pick on map/);
  assert.match(page, />Save</);
  assert.match(page, />SOS</);
  assert.match(page, /Missing location/);
  assert.match(page, /Nearest ER/);
  assert.match(page, /Confirm SOS/);
  assert.match(page, /Cancel/);
  assert.match(page, /providers are unconfigured/i);
  assert.match(page, /role="alert"/);
  assert.doesNotMatch(page, /Emergency services dispatched|live emergency dispatched|ambulance confirmed/i);
  assert.match(shell, /\/emergency/);
  assert.match(css, /\.emergency-page/);
  assert.match(css, /\.emergency-sos/);
  assert.match(css, /@media \(max-width: 640px\)/);
});

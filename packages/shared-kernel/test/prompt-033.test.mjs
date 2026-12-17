import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  NOTIFICATION_CHANNELS,
  NOTIFICATION_DIGEST_MODES,
  NOTIFICATION_SUBTYPES_BY_CATEGORY,
  NOTIFICATION_ROUTE_CONTRACT,
  NotificationStore,
  UnconfiguredNotificationChannelAdapter,
} from '../src/notifications/index.ts';

const now = '2026-12-14T12:00:00.000Z';

function read(relativePath) {
  return readFileSync(new URL(`../../../${relativePath}`, import.meta.url), 'utf8');
}

test('prompt 033 preferences matrix category and channel contract', () => {
  const categories = ['system', 'social', 'message', 'health', 'education', 'commerce', 'jobs', 'events', 'matching', 'emergency', 'payment'];
  assert.deepEqual(Object.keys(NOTIFICATION_SUBTYPES_BY_CATEGORY).sort(), categories.sort());
  assert.deepEqual([...NOTIFICATION_CHANNELS], ['in_app', 'push', 'sms', 'email', 'whatsapp', 'voice']);

  const page = read('apps/web/app/notifications/page.tsx');
  for (const category of ['System', 'Social', 'Message', 'Health', 'Education', 'Commerce', 'Jobs', 'Events', 'Matching', 'Marketing']) {
    assert.match(page, new RegExp(category));
  }
  for (const channel of ['In-app', 'Push', 'SMS', 'Email', 'WhatsApp']) assert.match(page, new RegExp(channel));
});

test('prompt 033 quiet-hours and digest-language controls are represented', () => {
  const page = read('apps/web/app/notifications/page.tsx');
  assert.match(page, /Quiet hours/);
  assert.match(page, /22:00/);
  assert.match(page, /07:00/);
  assert.deepEqual([...NOTIFICATION_DIGEST_MODES], ['none', 'daily', 'weekly']);
  assert.match(page, /Digest/);
  assert.match(page, /Daily/);
  assert.match(page, /Language/);
  assert.match(page, /English/);

  const store = new NotificationStore();
  store.updatePreferences('person-033', [{ type: 'health', channel: 'email', enabled: true, quietHours: { start: '22:00', end: '07:00' }, digest: 'daily' }]);
  const preference = store.getPreferences('person-033')[0];
  assert.equal(preference.quietHours?.start, '22:00');
  assert.equal(preference.quietHours?.end, '07:00');
  assert.equal(preference.digest, 'daily');
});

test('prompt 033 no-provider boundary remains unconfigured', async () => {
  assert.equal(NOTIFICATION_ROUTE_CONTRACT.runtimeImplemented, false);
  const adapter = new UnconfiguredNotificationChannelAdapter();
  const notification = new NotificationStore().notify('person-033', {
    type: 'appointment_reminder', priority: 'high',
    payload: { category: 'health', title: 'Demo appointment', body: 'Demo only', deepLink: '/health/demo' },
  }, 'notification-033', now);
  const result = await adapter.deliver(notification, 'email');
  assert.deepEqual(result, { status: 'unconfigured' });
  const page = read('apps/web/app/notifications/page.tsx');
  assert.match(page, /External providers are unconfigured/);
  assert.match(page, /no live provider update/);
  assert.doesNotMatch(page, /fetch\(|\/api\/notifications\/preferences/);
});

test('prompt 033 update-progress evidence is visible and honest', () => {
  const page = read('apps/web/app/notifications/page.tsx');
  assert.match(page, /Unsaved demo changes/);
  assert.match(page, /Demo preferences staged locally; no live provider update/);
  assert.match(page, /No changes saved/);
  assert.match(page, /aria-live="polite"/);
  assert.match(page, /External providers are unconfigured/);
});

test('prompt 033 desktop and mobile accessibility evidence', () => {
  const page = read('apps/web/app/notifications/page.tsx');
  const css = read('apps/web/app/globals.css');
  assert.match(page, /<table/);
  assert.match(page, /scope="col"/);
  assert.match(page, /scope="row"/);
  assert.match(page, /aria-label=/);
  assert.match(page, /role="status"/);
  assert.match(css, /@media \(max-width: 640px\)/);
  assert.match(css, /\.notifications-layout/);
  assert.match(css, /preferences-table-wrap/);
  assert.match(css, /:focus-visible/);
});

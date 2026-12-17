import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  CALENDAR_ROUTE_CONTRACT,
  CALENDAR_EVENT_TYPES,
  UnconfiguredCalendarSyncAdapter,
} from '../src/calendar/index.ts';

const pageUrl = new URL('../../../apps/web/app/calendar/page.tsx', import.meta.url);
const cssUrl = new URL('../../../apps/web/app/globals.css', import.meta.url);
const shellUrl = new URL('../../../apps/web/app/AppShell.tsx', import.meta.url);

async function source(url) {
  return readFile(url, 'utf8');
}

test('prompt 036 layout exposes phone and desktop calendar structures', async () => {
  const [page, css] = await Promise.all([source(pageUrl), source(cssUrl)]);
  assert.match(page, /calendar-page/);
  assert.match(page, /Mon 15/);
  assert.match(page, /Tue 16/);
  assert.match(page, /Wed 17/);
  assert.match(page, /Thu 18/);
  assert.match(page, /Dr\. Smith/);
  assert.match(page, /CS101 Lecture/);
  assert.match(page, /Job Interview/);
  assert.match(css, /\.calendar-layout/);
  assert.match(css, /@media \(max-width: 640px\)/);
  assert.match(css, /\.mobile-event-list/);
});

test('prompt 036 segmented controls include day week month and agenda', async () => {
  const page = await source(pageUrl);
  for (const view of ['Day', 'Week', 'Month', 'Agenda']) {
    assert.match(page, new RegExp(`['"]${view}['"]`));
  }
  assert.match(page, /aria-label="Calendar view"/);
  assert.match(page, /aria-pressed=/);
});

test('prompt 036 accessibility source markers cover labels and live status', async () => {
  const page = await source(pageUrl);
  assert.match(page, /aria-labelledby="calendar-title"/);
  assert.match(page, /aria-label="Category filters"/);
  assert.match(page, /fieldset className="calendar-filters"/);
  assert.match(page, /role="status" aria-live="polite"/);
  assert.match(page, /role="note"/);
  assert.match(page, /aria-pressed=/);
});

test('prompt 036 category filters and event categories are visible', async () => {
  const page = await source(pageUrl);
  for (const category of ['Health', 'Education', 'Jobs']) {
    assert.match(page, new RegExp(category));
  }
  assert.match(page, /toggleCategory/);
  assert.match(page, /visibleEvents\.filter/);
  assert.deepEqual([...CALENDAR_EVENT_TYPES.health].slice(0, 2), ['appointment', 'follow-up']);
});

test('prompt 036 provider controls stay demo-only and unconfigured', async () => {
  const [page, calendarShell] = await Promise.all([source(pageUrl), source(shellUrl)]);
  for (const provider of ['Google', 'Outlook', 'Apple']) {
    assert.match(page, new RegExp(provider));
  }
  assert.match(page, /sync is unconfigured/);
  assert.match(page, /no live sync was started/);
  assert.match(page, /Live KPI measurements are unresolved/);
  assert.match(page, /no live Google, Outlook, or Apple sync is claimed/);
  assert.match(calendarShell, /href: '\/calendar'/);

  const adapter = new UnconfiguredCalendarSyncAdapter();
  for (const provider of ['google', 'outlook', 'apple']) {
    const sync = await adapter.connect('prompt-036-user', provider);
    assert.equal(sync.status, 'unconfigured');
  }
  assert.equal(CALENDAR_ROUTE_CONTRACT.runtimeImplemented, false);
});

test('prompt 036 target KPI text includes all exact targets', async () => {
  const page = await source(pageUrl);
  const targets = ['≤ 5s', '≤ 500ms', '≤ 30s', '≤ 1s', '≥ 99%'];
  for (const target of targets) assert.match(page, new RegExp(target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  assert.match(page, /Event creation/);
  assert.match(page, /Calendar load/);
  assert.match(page, /Sync latency/);
  assert.match(page, /ICS export/);
  assert.match(page, /Reminder delivery/);
});

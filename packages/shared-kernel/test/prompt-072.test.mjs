import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../../../apps/web/app/favourites/page.tsx', import.meta.url), 'utf8');

test('prompt 072 demo covers the required favourite categories and primary actions', () => {
  for (const text of ['Equity Bank', 'KCB', 'Family Bank', 'University of Nairobi', 'Strathmore University', 'Aga Khan Hospital', 'Nairobi Hospital', 'Glow Salon', 'Dr. Jane Smith', 'BSc Computer Science', 'Cardiologist']) {
    assert.ok(page.includes(text), `missing demo example: ${text}`);
  }
  for (const action of ['Online Banking', 'Mobile Banking', 'Student Portal', 'Patient Portal', 'Book Now', 'E-Learning', 'Fees']) {
    assert.ok(page.includes(action), `missing action label: ${action}`);
  }
});

test('prompt 072 adoption and performance KPIs are targets, not fabricated measurements', () => {
  assert.match(page, /Favourites adoption/);
  assert.match(page, /60% target/);
  assert.match(page, /Average favourites per user/);
  assert.match(page, /Handoff from favourite/);
  assert.match(page, /30% target/);
  assert.match(page, /300ms target/);
  assert.match(page, /Reorder accuracy/);
  assert.match(page, /Live measurements unresolved/);
});

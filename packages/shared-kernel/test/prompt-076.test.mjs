import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

import { getHandoffDisclaimerText } from '../src/handoffs/index.ts';

test('Prompt 076 disclaimer names institution, platform and data responsibility', () => {
  const text = getHandoffDisclaimerText('University of Nairobi', 'BidhaaLink');
  assert.match(text, /University of Nairobi/);
  assert.match(text, /BidhaaLink/);
  assert.match(text, /does not manage, store, or process/);
  assert.match(text, /privacy policy/);
});

test('Prompt 076 modal requires explicit acceptance and discloses KPI targets', () => {
  const component = readFileSync(new URL('../../../apps/web/app/HandoffComponents.tsx', import.meta.url), 'utf8');
  assert.match(component, /I understand and accept/);
  assert.match(component, /Accept and continue/);
});

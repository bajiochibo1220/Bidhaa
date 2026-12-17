import test from 'node:test';
import assert from 'node:assert/strict';
import { uiTokens } from '../../../packages/ui/src/tokens/index.ts';
import { getComponentVariantClass } from '../../../packages/ui/src/components/index.ts';

test('prompt 049 exact spacing scale and contrast contract', () => {
  assert.deepEqual(uiTokens.spacing, { 0: 0, 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40, 12: 48, 16: 64 });
  assert.equal(getComponentVariantClass('button', 'primary'), 'button button--primary');
  assert.equal(getComponentVariantClass('card', 'interactive'), 'card card--interactive');
});

test('prompt 049 button card input and feedback families remain available', () => {
  assert.doesNotThrow(() => getComponentVariantClass('button', 'ghost'));
  assert.doesNotThrow(() => getComponentVariantClass('card', 'elevated'));
  assert.doesNotThrow(() => getComponentVariantClass('input', 'text'));
  assert.doesNotThrow(() => getComponentVariantClass('feedback', 'toast'));
});

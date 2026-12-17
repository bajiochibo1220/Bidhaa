import test from 'node:test';
import assert from 'node:assert/strict';
import { uiTokens } from '../../../packages/ui/src/tokens/index.ts';
import { getActionAttributes, joinClassNames } from '../../../packages/ui/src/components/index.ts';

test('prompt 047 design tokens cover exact brand colors and scale', () => {
  assert.equal(uiTokens.color.brand.primary, '#0A6EBD');
  assert.equal(uiTokens.color.feedback.success, '#16A34A');
  assert.equal(uiTokens.color.feedback.warning, '#F59E0B');
  assert.equal(uiTokens.color.feedback.error, '#DC2626');
  assert.deepEqual(uiTokens.typography.sizes, { 12: 12, 14: 14, 16: 16, 18: 18, 20: 20, 24: 24, 32: 32, 40: 40, 56: 56 });
  assert.deepEqual(uiTokens.spacing, { 0: 0, 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40, 12: 48, 16: 64 });
});

test('prompt 047 radius breakpoints z-index and transitions are complete', () => {
  assert.deepEqual(uiTokens.radius, { sm: 6, md: 8, lg: 12, xl: 16, '2xl': 24, full: 9999 });
  assert.deepEqual(uiTokens.breakpoints, { phone: 320, tablet: 768, laptop: 1024, desktop: 1440, wide: 1920 });
  assert.deepEqual(uiTokens.motion, { 150: 150, 250: 250, 350: 350 });
  assert.equal(uiTokens.zIndex.modal > uiTokens.zIndex.dropdown, true);
});

test('prompt 047 base component helpers remain accessible and composable', () => {
  assert.equal(joinClassNames('button', false, 'active'), 'button active');
  assert.deepEqual(getActionAttributes({ label: 'Upload media', loading: false }), {
    'aria-label': 'Upload media', 'aria-busy': false, disabled: false,
  });
  assert.throws(() => getActionAttributes({ label: '   ' }), /Accessible action labels/);
});

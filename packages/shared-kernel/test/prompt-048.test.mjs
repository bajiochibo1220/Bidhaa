import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BUTTON_VARIANTS,
  BUTTON_SIZES,
  CARD_VARIANTS,
  BADGE_VARIANTS,
  AVATAR_SIZES,
  getThemeMode,
} from '../../../packages/ui/src/components/index.ts';
import { MOTION_PRESETS } from '../../../packages/ui/src/motion/index.ts';

test('prompt 048 button card badge avatar variants are complete', () => {
  assert.deepEqual(BUTTON_VARIANTS, ['primary', 'secondary', 'ghost', 'outline', 'danger', 'emergency', 'icon', 'icon-label']);
  assert.deepEqual(BUTTON_SIZES, ['sm', 'md', 'lg', 'icon-sm', 'icon-md', 'icon-lg']);
  assert.deepEqual(CARD_VARIANTS, ['default', 'elevated', 'outlined', 'interactive', 'media', 'feed']);
  assert.deepEqual(BADGE_VARIANTS, ['default', 'success', 'warning', 'danger', 'info', 'outline']);
  assert.deepEqual(AVATAR_SIZES, ['xs', 'sm', 'md', 'lg', 'xl', '2xl']);
});

test('prompt 048 motion presets expose all required transitions', () => {
  assert.deepEqual(MOTION_PRESETS, [
    'fadeIn', 'slideUp', 'slideDown', 'slideLeft', 'slideRight', 'scaleIn',
    'stagger', 'hover', 'tap', 'pageTransition',
  ]);
});

test('prompt 048 theme mode resolves light dark and system persistence', () => {
  assert.equal(getThemeMode('light'), 'light');
  assert.equal(getThemeMode('dark'), 'dark');
  assert.equal(getThemeMode('auto'), 'auto');
  assert.equal(getThemeMode('unknown'), 'auto');
});

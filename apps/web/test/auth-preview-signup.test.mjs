import assert from 'node:assert/strict';
import test from 'node:test';
import { isPreviewSignupWithoutSmsEnabled } from '../app/api/auth/_signup-mode.ts';

test('no-SMS signup is enabled only for an explicitly configured Vercel Preview', () => {
  assert.equal(isPreviewSignupWithoutSmsEnabled({ AUTH_PREVIEW_NO_SMS: 'true', VERCEL_ENV: 'preview' }), true);
  assert.equal(isPreviewSignupWithoutSmsEnabled({ AUTH_PREVIEW_NO_SMS: 'true', VERCEL_ENV: 'production' }), false);
  assert.equal(isPreviewSignupWithoutSmsEnabled({ AUTH_PREVIEW_NO_SMS: 'true', NODE_ENV: 'development' }), false);
  assert.equal(isPreviewSignupWithoutSmsEnabled({ AUTH_PREVIEW_NO_SMS: 'false', VERCEL_ENV: 'preview' }), false);
});

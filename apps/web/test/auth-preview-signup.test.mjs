import assert from 'node:assert/strict';
import test from 'node:test';
import { isTestNoSmsSignupEnabled } from '../app/api/auth/_signup-mode.ts';
import { authSecret } from '../app/api/auth/_runtime.ts';

test('no-SMS signup requires explicit Preview or local-development configuration', () => {
  assert.equal(isTestNoSmsSignupEnabled({ AUTH_PREVIEW_NO_SMS: 'true', VERCEL_ENV: 'preview' }), true);
  assert.equal(isTestNoSmsSignupEnabled({ AUTH_PREVIEW_NO_SMS: 'true', NODE_ENV: 'development' }), true);
  assert.equal(isTestNoSmsSignupEnabled({ AUTH_PREVIEW_NO_SMS: 'true', VERCEL_ENV: 'production' }), false);
  assert.equal(isTestNoSmsSignupEnabled({ AUTH_PREVIEW_NO_SMS: 'true', NODE_ENV: 'development', VERCEL_ENV: 'production' }), false);
  assert.equal(isTestNoSmsSignupEnabled({ AUTH_PREVIEW_NO_SMS: 'false', VERCEL_ENV: 'preview' }), false);
});

test('local no-SMS development uses a process-scoped random auth secret only outside production', () => {
  const original = {
    AUTH_SECRET: process.env.AUTH_SECRET,
    AUTH_PREVIEW_NO_SMS: process.env.AUTH_PREVIEW_NO_SMS,
    NODE_ENV: process.env.NODE_ENV,
    VERCEL_ENV: process.env.VERCEL_ENV,
  };
  try {
    process.env.AUTH_SECRET = '';
    process.env.AUTH_PREVIEW_NO_SMS = 'true';
    process.env.NODE_ENV = 'development';
    delete process.env.VERCEL_ENV;
    const secret = authSecret();
    assert.ok(secret.length >= 32);
    assert.equal(authSecret(), secret);

    process.env.NODE_ENV = 'production';
    process.env.VERCEL_ENV = 'production';
    assert.throws(() => authSecret(), /AUTH_UNCONFIGURED/u);
  } finally {
    for (const [name, value] of Object.entries(original)) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  }
});

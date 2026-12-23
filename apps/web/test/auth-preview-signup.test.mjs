import assert from 'node:assert/strict';
import test from 'node:test';
import { canActivatePendingAccountForTest, isTestNoSmsSignupEnabled } from '../app/api/auth/_signup-mode.ts';
import { authSecret, authRuntimeStatus } from '../app/api/auth/_runtime.ts';

test('no-SMS signup requires an explicit opt-in in Preview, Production, or local development', () => {
  assert.equal(isTestNoSmsSignupEnabled({ AUTH_PREVIEW_NO_SMS: 'true', VERCEL_ENV: 'preview' }), true);
  assert.equal(isTestNoSmsSignupEnabled({ AUTH_PREVIEW_NO_SMS: 'true', VERCEL_ENV: 'production' }), true);
  assert.equal(isTestNoSmsSignupEnabled({ AUTH_PREVIEW_NO_SMS: 'true', NODE_ENV: 'development' }), true);
  assert.equal(isTestNoSmsSignupEnabled({ AUTH_PREVIEW_NO_SMS: 'true', NODE_ENV: 'development', VERCEL_ENV: 'production' }), true);
  assert.equal(isTestNoSmsSignupEnabled({ AUTH_PREVIEW_NO_SMS: 'false', VERCEL_ENV: 'production' }), false);
  assert.equal(isTestNoSmsSignupEnabled({ AUTH_PREVIEW_NO_SMS: 'false', VERCEL_ENV: 'preview' }), false);
  assert.equal(isTestNoSmsSignupEnabled({ VERCEL_ENV: 'production' }), false);
  assert.equal(canActivatePendingAccountForTest('pending_verification', { AUTH_PREVIEW_NO_SMS: 'true', VERCEL_ENV: 'production' }), true);
  assert.equal(canActivatePendingAccountForTest('active', { AUTH_PREVIEW_NO_SMS: 'true', VERCEL_ENV: 'production' }), false);
  assert.equal(canActivatePendingAccountForTest('pending_verification', { VERCEL_ENV: 'production' }), false);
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

test('auth runtime status reports configuration without exposing secret values', () => {
  const original = {
    DATABASE_URL: process.env.DATABASE_URL,
    AUTH_SECRET: process.env.AUTH_SECRET,
    AUTH_PREVIEW_NO_SMS: process.env.AUTH_PREVIEW_NO_SMS,
    NODE_ENV: process.env.NODE_ENV,
    VERCEL_ENV: process.env.VERCEL_ENV,
  };
  try {
    process.env.DATABASE_URL = 'postgresql://configured.example.test/database';
    process.env.AUTH_SECRET = 'x'.repeat(32);
    process.env.AUTH_PREVIEW_NO_SMS = 'true';
    process.env.NODE_ENV = 'development';
    delete process.env.VERCEL_ENV;
    const status = authRuntimeStatus();
    assert.equal(status.databaseConfigured, true);
    assert.equal(status.authSecretConfigured, true);
    assert.equal(status.noSmsTestEnabled, true);
    assert.equal(status.previewEnvironment, false);

    process.env.NODE_ENV = 'production';
    process.env.VERCEL_ENV = 'production';
    const productionStatus = authRuntimeStatus();
    assert.equal(productionStatus.noSmsTestEnabled, true);
    assert.equal(productionStatus.previewEnvironment, false);
  } finally {
    for (const [name, value] of Object.entries(original)) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  }
});

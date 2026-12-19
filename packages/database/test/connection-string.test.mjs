import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizeDatabaseConnectionString } from '../src/connection-string.ts';

test('legacy PostgreSQL SSL modes are made explicit as verify-full', () => {
  for (const mode of ['prefer', 'require', 'verify-ca']) {
    const normalized = new URL(normalizeDatabaseConnectionString(`postgresql://user:password@localhost:5432/app?sslmode=${mode}&application_name=bidhaalink`));
    assert.equal(normalized.searchParams.get('sslmode'), 'verify-full');
    assert.equal(normalized.searchParams.get('application_name'), 'bidhaalink');
    assert.equal(normalized.username, 'user');
    assert.equal(normalized.password, 'password');
  }
});

test('explicit SSL modes outside the deprecated aliases are unchanged', () => {
  for (const mode of ['verify-full', 'disable']) {
    const source = `postgresql://user:password@localhost:5432/app?sslmode=${mode}`;
    assert.equal(normalizeDatabaseConnectionString(source), source);
  }
});

test('non-PostgreSQL and malformed values are returned unchanged', () => {
  assert.equal(normalizeDatabaseConnectionString('https://example.test/?sslmode=require'), 'https://example.test/?sslmode=require');
  assert.equal(normalizeDatabaseConnectionString('not a URL'), 'not a URL');
});

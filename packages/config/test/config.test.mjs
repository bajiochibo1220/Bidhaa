import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

test('configuration package exposes environment and feature flags', () => {
  const entry = fs.readFileSync(new URL('../src/index.ts', import.meta.url), 'utf8');
  assert.match(entry, /\.\/environment\/index\.js/);
  assert.match(entry, /\.\/feature-flags\/index\.js/);
});

test('server environment rejects client-code access', () => {
  const source = fs.readFileSync(new URL('../src/environment/index.ts', import.meta.url), 'utf8');
  assert.match(source, /typeof window !== 'undefined'/);
  assert.match(source, /Server environment configuration cannot be read by client code/);
  assert.match(source, /AUTH_SECRET/);
  assert.match(source, /AI_API_KEY/);
});

test('feature flags are false by default and disabled in client code', () => {
  const source = fs.readFileSync(new URL('../src/feature-flags/index.ts', import.meta.url), 'utf8');
  assert.match(source, /process\.env\[name\]/);
  assert.match(source, /=== 'true'/);
  assert.match(source, /typeof window !== 'undefined'/);
  assert.match(source, /aiEnabled: false/);
  assert.match(source, /paymentsEnabled: false/);
});

test('category admin mapping covers 20 categories and dual-admin automotive', () => {
  const source = fs.readFileSync(new URL('../src/category-admin-mapping.ts', import.meta.url), 'utf8');
  const entries = source.match(/\{ categoryId: '[^']+', adminCapability: '[^']+' \}/g) ?? [];
  assert.equal(entries.length, 20);
  assert.match(source, /categoryId: 'automotive-transport', adminCapability: 'both'/);
  assert.match(source, /categoryId: 'retail', adminCapability: 'retail-admin'/);
  assert.match(source, /categoryId: 'service', adminCapability: 'service-admin'/);
});

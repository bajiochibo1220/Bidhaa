import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const modules = ['fixtures', 'factories', 'mocks', 'integration'];

for (const moduleName of modules) {
  test(`${moduleName} boundary exists and is exported`, () => {
    const modulePath = new URL(`../src/${moduleName}/index.ts`, import.meta.url);
    const entry = fs.readFileSync(new URL('../src/index.ts', import.meta.url), 'utf8');
    assert.ok(fs.existsSync(modulePath));
    assert.match(entry, new RegExp(`\\./${moduleName}/index\\.js`));
  });
}

test('fixtures are marked TEST_ONLY and integration rejects non-test environments', () => {
  const fixtures = fs.readFileSync(new URL('../src/fixtures/index.ts', import.meta.url), 'utf8');
  const integration = fs.readFileSync(new URL('../src/integration/index.ts', import.meta.url), 'utf8');
  assert.match(fixtures, /TEST_ONLY/);
  assert.match(integration, /nodeEnv !== 'test'/);
});

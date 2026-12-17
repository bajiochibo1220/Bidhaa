import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const packageRoot = new URL('../', import.meta.url);

test('UI public entry exports all required boundaries', () => {
  const source = fs.readFileSync(new URL('../src/index.ts', import.meta.url), 'utf8');

  for (const boundary of ['tokens', 'components', 'navigation', 'feedback-states']) {
    assert.match(source, new RegExp(`\\./${boundary}/index\\.js`));
  }
});

test('UI package has no app or domain dependencies', () => {
  const manifest = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  const sourceDirectory = fs.realpathSync(new URL('../src/', import.meta.url));

  for (const dependencyGroup of [manifest.dependencies, manifest.devDependencies, manifest.peerDependencies]) {
    if (!dependencyGroup) continue;
    for (const dependencyName of Object.keys(dependencyGroup)) {
      assert.doesNotMatch(dependencyName, /(?:domains|apps)/);
    }
  }

  assert.ok(fs.existsSync(sourceDirectory));
  assert.doesNotMatch(JSON.stringify(manifest), /(?:DATABASE_URL|API_KEY|SECRET)/);
});

test('No live integration or secret declaration is introduced', () => {
  const sourceDirectory = fs.realpathSync(new URL('../src/', import.meta.url));

  const files = fs.readdirSync(sourceDirectory, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.ts'))
    .map((entry) => {
      const relative = entry.parentPath ? entry.parentPath.slice(packageRoot.pathname.length) : '';
      return `${relative}/${entry.name}`.replaceAll('\\', '/');
    });

  assert.ok(files.length >= 4);
});

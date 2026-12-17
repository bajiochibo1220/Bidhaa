import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const requiredFiles = [
  'package.json',
  'tsconfig.base.json',
  '.gitignore',
  'apps',
  'packages',
  'domains',
  'infrastructure',
  'docs',
  'docs/decisions/ADR-TEMPLATE.md',
  'docs/decisions/README.md',
  'apps/web/README.md',
  'apps/mobile-android/README.md',
  'apps/mobile-ios/README.md',
];

const missing = requiredFiles.filter((relativePath) =>
  !fs.existsSync(path.join(root, relativePath))
);

if (missing.length > 0) {
  throw new Error(`Missing workspace paths: ${missing.join(', ')}`);
}

const packageJson = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const workspaces = packageJson.workspaces;

if (!Array.isArray(workspaces) || workspaces.length === 0) {
  throw new Error('Root workspace patterns are missing');
}

const coveredRoots = workspaces.map((pattern) => pattern.split('/')[0]);
for (const requiredRoot of ['apps', 'packages', 'domains']) {
  if (!coveredRoots.includes(requiredRoot)) {
    throw new Error(`Workspace pattern missing for ${requiredRoot}`);
  }
}

console.log('Workspace validation passed');
console.log(`Workspace patterns: ${workspaces.join(', ')}`);

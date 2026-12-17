import fs from 'node:fs';

const rootConfig = JSON.parse(fs.readFileSync('tsconfig.json', 'utf8'));
const baseConfig = JSON.parse(fs.readFileSync('tsconfig.base.json', 'utf8'));

if (rootConfig.extends !== './tsconfig.base.json') {
  throw new Error('Root TypeScript configuration must extend tsconfig.base.json');
}

if (baseConfig.compilerOptions?.strict !== true) {
  throw new Error('TypeScript strict mode must remain enabled');
}

const envExample = fs.readFileSync('.env.example', 'utf8');
const assignmentPattern = /^([A-Z][A-Z0-9_]*)=(.*)$/gm;
let assignmentCount = 0;
for (const match of envExample.matchAll(assignmentPattern)) {
  assignmentCount += 1;
  const [, name, value] = match;
  if (/(SECRET|TOKEN|PASSWORD|PRIVATE_KEY)/.test(name) && value.trim() !== '') {
    throw new Error(`Secret-like value committed in .env.example: ${name}`);
  }
}

if (assignmentCount === 0) {
  throw new Error('.env.example contains no environment assignments');
}

console.log(`Root configuration validation passed (${assignmentCount} environment placeholders)`);

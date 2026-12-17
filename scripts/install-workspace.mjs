import { spawnSync } from 'node:child_process';

const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const result = spawnSync(npmCommand, ['install', '--ignore-scripts'], {
  cwd: process.cwd(),
  stdio: 'inherit',
  shell: true,
});

if (result.error) {
  console.error(`Install failed: ${result.error.message}`);
  process.exit(1);
}

process.exit(result.status ?? 1);

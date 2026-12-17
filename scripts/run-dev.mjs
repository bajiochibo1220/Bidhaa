import fs from 'node:fs';
import path from 'node:path';

const candidateApplications = fs
  .readdirSync(path.join(process.cwd(), 'apps'), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => path.join(process.cwd(), 'apps', entry.name, 'package.json'))
  .filter((packagePath) => fs.existsSync(packagePath));

if (candidateApplications.length === 0) {
  console.error('Development server unavailable: no application package is implemented yet.');
  console.error('Current prompt phase: repository architecture. Complete the web application prompt before running dev.');
  process.exit(1);
}

console.log(`Found ${candidateApplications.length} application package(s); package-specific dev commands should be run from their workspace.`);

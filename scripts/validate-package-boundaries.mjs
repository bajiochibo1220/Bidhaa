import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const packagesDirectory = path.join(root, 'packages');
const healthDomainModules = ['facility-discovery', 'departments', 'services', 'professionals', 'public-information', 'verified-handoffs'];
const healthDomainSource = path.join(root, 'domains', 'health', 'src');
const healthDomainRoot = fs.readFileSync(path.join(healthDomainSource, 'index.ts'), 'utf8');
for (const moduleName of healthDomainModules) {
  const moduleEntry = path.join(healthDomainSource, moduleName, 'index.ts');
  if (!fs.existsSync(moduleEntry)) {
    throw new Error(`Missing health domain boundary module: domains/health/src/${moduleName}/index.ts`);
  }
  if (!healthDomainRoot.includes(`./${moduleName}/index.js`)) {
    throw new Error(`Missing health domain barrel export: ${moduleName}`);
  }
}

const socialDomainModules = ['feed', 'posts', 'comments', 'likes', 'stories', 'reels', 'professional-cards', 'moderation'];
const socialDomainSource = path.join(root, 'domains', 'social-platform', 'src');
const socialDomainRoot = fs.readFileSync(path.join(socialDomainSource, 'index.ts'), 'utf8');
for (const moduleName of socialDomainModules) {
  const moduleEntry = path.join(socialDomainSource, moduleName, 'index.ts');
  if (!fs.existsSync(moduleEntry)) {
    throw new Error(`Missing social domain boundary module: domains/social-platform/src/${moduleName}/index.ts`);
  }
  if (!socialDomainRoot.includes(`./${moduleName}/index.js`)) {
    throw new Error(`Missing social domain barrel export: ${moduleName}`);
  }
}

const domainRegistryPath = path.join(root, 'domains', 'registry.ts');
if (!fs.existsSync(domainRegistryPath)) {
  throw new Error('Missing domains registry: domains/registry.ts');
}
const domainRegistry = fs.readFileSync(domainRegistryPath, 'utf8');
const registryEntryCount = (domainRegistry.match(/\{ id: '[^']+', kind: '[^']+' \}/g) ?? []).length;
if (registryEntryCount !== 20) {
  throw new Error(`Domains registry must contain 20 entries; found ${registryEntryCount}`);
}

const requiredPackages = [
  'shared-kernel',
  'security',
  'ui',
  'ai-engine',
  'config',
  'testing',
  'database',
];

for (const packageDirectory of fs.readdirSync(packagesDirectory, { withFileTypes: true })) {
  if (packageDirectory.isFile()) {
    continue;
  }

  if (!requiredPackages.includes(packageDirectory.name)) {
    throw new Error(`Unexpected package boundary directory: packages/${packageDirectory.name}`);
  }
}

for (const name of requiredPackages) {
  const directory = path.join(packagesDirectory, name);
  const manifestPath = path.join(directory, 'package.json');
  const entryPath = path.join(directory, 'src', 'index.ts');

  if (!fs.existsSync(manifestPath)) {
    throw new Error(`Missing package manifest: packages/${name}/package.json`);
  }
  if (!fs.existsSync(entryPath)) {
    throw new Error(`Missing package public entry: packages/${name}/src/index.ts`);
  }

  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  if (manifest.name !== `@bidhaalink/${name}`) {
    throw new Error(`Invalid package name for packages/${name}: ${manifest.name}`);
  }
  if (manifest.exports !== './src/index.ts') {
    throw new Error(`Invalid public export for packages/${name}: ${manifest.exports}`);
  }

  const dependencyGroups = [manifest.dependencies, manifest.devDependencies, manifest.peerDependencies];
  for (const dependencies of dependencyGroups) {
    if (!dependencies) {
      continue;
    }
    for (const dependencyName of Object.keys(dependencies)) {
      if (dependencyName.startsWith('@bidhaalink/') && !requiredPackages.includes(dependencyName.slice('@bidhaalink/'.length))) {
        throw new Error(`Package boundary dependency names a domain-specific package: ${dependencyName}`);
      }
    }
  }
}

const forbiddenImportPatterns = [
  /(?:from|import)\s*[('\"][^'\"]*(?:\/domains\/|\.\.\/domains|\.\.\/\.\.\/domains)/,
  /(?:from|import)\s*[('\"](?:\.\.\/)*apps(?:\/|['\"])/,
  /(?:from|import)\s*[('\"]@bidhaalink\/(?:social-platform|health|education|agriculture|real-estate|hospitality|travel|events|fintech|automotive|retail|service)/,
];
const domainDirectory = path.join(root, 'domains');
const domainManifestDependencyPattern = /@bidhaalink\/domain-/;
const forbiddenDomainImportPatterns = [
  /@bidhaalink\/domain-/,
  /(?:\.\.\/)+(?:domains\/)?[a-z][a-z-]*\/src\//,
  /(?:\/domains\/)/,
];
const forbiddenSharedKernelSourcePatterns = [
  /@bidhaalink\/shared-kernel\/src(?:\/|['"])/,
  /(?:\.\.\/)+packages\/shared-kernel\/src(?:\/|['"])/,
];

function walkSourceFiles(directory, collected = []) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      walkSourceFiles(entryPath, collected);
    } else if (entry.isFile() && (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx'))) {
      collected.push(entryPath);
    }
  }
  return collected;
}

for (const domainEntry of fs.readdirSync(domainDirectory, { withFileTypes: true })) {
  if (!domainEntry.isDirectory()) continue;

  const domainPath = path.join(domainDirectory, domainEntry.name);
  const manifestPath = path.join(domainPath, 'package.json');
  if (fs.existsSync(manifestPath)) {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    for (const dependencies of [manifest.dependencies, manifest.devDependencies, manifest.peerDependencies]) {
      if (!dependencies) continue;
      for (const dependencyName of Object.keys(dependencies)) {
        if (domainManifestDependencyPattern.test(dependencyName)) {
          throw new Error(`Domain-to-domain dependency forbidden in domains/${domainEntry.name}: ${dependencyName}`);
        }
      }
    }
  }

  const sourceDirectory = path.join(domainPath, 'src');
  if (!fs.existsSync(sourceDirectory)) continue;
  for (const sourcePath of walkSourceFiles(sourceDirectory)) {
    const source = fs.readFileSync(sourcePath, 'utf8');
    if (forbiddenDomainImportPatterns.some((pattern) => pattern.test(source))) {
      throw new Error(`Domain-to-domain or domain app-bypass import forbidden: ${path.relative(root, sourcePath)}`);
    }
    if (forbiddenSharedKernelSourcePatterns.some((pattern) => pattern.test(source))) {
      throw new Error(`Domain bypasses Shared Kernel public contract: ${path.relative(root, sourcePath)}`);
    }
  }
}
const sharedKernelModules = [
  'identity',
  'consent',
  'wallet',
  'inbox',
  'notifications',
  'calendar',
  'search',
  'location',
  'media',
  'navigation',
  'ai',
  'matching',
  'anchor',
  'quotes',
  'audit',
  'recommendation',
  'favourites',
  'handoffs',
  'aggregation',
  'comparison',
];

const databaseDirectory = path.join(packagesDirectory, 'database');
const databaseRequiredFiles = [
  'package.json',
  'README.md',
  'prisma.config.ts',
  'prisma/schema.prisma',
  'prisma/migrations/20261214000000_initial_repository_boundary/migration.sql',
  'src/index.ts',
];
for (const relativePath of databaseRequiredFiles) {
  if (!fs.existsSync(path.join(databaseDirectory, relativePath))) {
    throw new Error(`Missing database package file: packages/database/${relativePath}`);
  }
}

const databaseSchema = fs.readFileSync(path.join(databaseDirectory, 'prisma/schema.prisma'), 'utf8');
if (!databaseSchema.includes('provider = "postgresql"') || databaseSchema.includes('url      = env')) {
  throw new Error('Database package Prisma schema is not configured for Prisma 7 PostgreSQL boundaries');
}

const databaseConfig = fs.readFileSync(path.join(databaseDirectory, 'prisma.config.ts'), 'utf8');
if (!databaseConfig.includes("env('DATABASE_URL')")) {
  throw new Error('Database package configuration must read DATABASE_URL');
}

const testingModules = ['fixtures', 'factories', 'mocks', 'integration'];
const testingSourceDirectory = path.join(packagesDirectory, 'testing', 'src');
const testingRoot = fs.readFileSync(path.join(testingSourceDirectory, 'index.ts'), 'utf8');
for (const moduleName of testingModules) {
  const moduleEntry = path.join(testingSourceDirectory, moduleName, 'index.ts');
  if (!fs.existsSync(moduleEntry)) {
    throw new Error(`Missing testing boundary module: packages/testing/src/${moduleName}/index.ts`);
  }
  if (!testingRoot.includes(`./${moduleName}/index.js`)) {
    throw new Error(`Missing testing barrel export: ${moduleName}`);
  }
}

const testIntegrationSource = fs.readFileSync(path.join(testingSourceDirectory, 'integration/index.ts'), 'utf8');
if (!testIntegrationSource.includes("nodeEnv !== 'test'")) {
  throw new Error('Testing integration helpers must reject use outside NODE_ENV=test');
}

const configModules = ['environment', 'feature-flags'];
const configSourceDirectory = path.join(packagesDirectory, 'config', 'src');
const configRoot = fs.readFileSync(path.join(configSourceDirectory, 'index.ts'), 'utf8');
for (const moduleName of configModules) {
  const moduleEntry = path.join(configSourceDirectory, moduleName, 'index.ts');
  if (!fs.existsSync(moduleEntry)) {
    throw new Error(`Missing config boundary module: packages/config/src/${moduleName}/index.ts`);
  }
  if (!configRoot.includes(`./${moduleName}/index.js`)) {
    throw new Error(`Missing config barrel export: ${moduleName}`);
  }
}

const environmentSource = fs.readFileSync(path.join(configSourceDirectory, 'environment/index.ts'), 'utf8');
if (!environmentSource.includes("typeof window !== 'undefined'")) {
  throw new Error('Server environment configuration must include a client-code guard');
}

const aiEngineModules = ['providers', 'retrieval', 'plain-language', 'translation', 'matching', 'evaluation'];
const aiEngineSourceDirectory = path.join(packagesDirectory, 'ai-engine', 'src');
const aiEngineRoot = fs.readFileSync(path.join(aiEngineSourceDirectory, 'index.ts'), 'utf8');
for (const moduleName of aiEngineModules) {
  const moduleEntry = path.join(aiEngineSourceDirectory, moduleName, 'index.ts');
  if (!fs.existsSync(moduleEntry)) {
    throw new Error(`Missing AI engine boundary module: packages/ai-engine/src/${moduleName}/index.ts`);
  }
  if (!aiEngineRoot.includes(`./${moduleName}/index.js`)) {
    throw new Error(`Missing AI engine barrel export: ${moduleName}`);
  }
}

const uiModules = ['tokens', 'components', 'navigation', 'feedback-states'];
const uiSourceDirectory = path.join(packagesDirectory, 'ui', 'src');
const uiRoot = fs.readFileSync(path.join(uiSourceDirectory, 'index.ts'), 'utf8');
for (const moduleName of uiModules) {
  const moduleEntry = path.join(uiSourceDirectory, moduleName, 'index.ts');
  if (!fs.existsSync(moduleEntry)) {
    throw new Error(`Missing UI boundary module: packages/ui/src/${moduleName}/index.ts`);
  }
  if (!uiRoot.includes(`./${moduleName}/index.js`)) {
    throw new Error(`Missing UI barrel export: ${moduleName}`);
  }
}

const securityModules = ['authorization', 'mfa', 'encryption', 'vault', 'rate-limits', 'audit'];
const securitySourceDirectory = path.join(packagesDirectory, 'security', 'src');
const securityRoot = fs.readFileSync(path.join(securitySourceDirectory, 'index.ts'), 'utf8');
for (const moduleName of securityModules) {
  const moduleEntry = path.join(securitySourceDirectory, moduleName, 'index.ts');
  if (!fs.existsSync(moduleEntry)) {
    throw new Error(`Missing security boundary module: packages/security/src/${moduleName}/index.ts`);
  }
  if (!securityRoot.includes(`./${moduleName}/index.js`) && !securityRoot.includes(`./${moduleName}/index.ts`)) {
    throw new Error(`Missing security barrel export: ${moduleName}`);
  }
}

const sharedKernelSourceDirectory = path.join(packagesDirectory, 'shared-kernel', 'src');
const sharedKernelRoot = fs.readFileSync(path.join(sharedKernelSourceDirectory, 'index.ts'), 'utf8');
for (const moduleName of sharedKernelModules) {
  const moduleDirectory = path.join(sharedKernelSourceDirectory, moduleName);
  const moduleEntry = path.join(moduleDirectory, 'index.ts');
  if (!fs.existsSync(moduleEntry)) {
    throw new Error(`Missing Shared Kernel layout module: packages/shared-kernel/src/${moduleName}/index.ts`);
  }
  if (!sharedKernelRoot.includes(`./${moduleName}/index.js`)) {
    throw new Error(`Missing Shared Kernel barrel export: ${moduleName}`);
  }
}

for (const name of requiredPackages) {
  const sourceDirectory = path.join(packagesDirectory, name, 'src');
  const sourceFiles = fs.readdirSync(sourceDirectory, { withFileTypes: true });

  for (const sourceFile of sourceFiles) {
    if (!sourceFile.isFile()) {
      continue;
    }

    const sourcePath = path.join(sourceDirectory, sourceFile.name);
    const source = fs.readFileSync(sourcePath, 'utf8');
    if (forbiddenImportPatterns.some((pattern) => pattern.test(source))) {
      throw new Error(`Forbidden domain or app import in packages/${name}/src/${sourceFile.name}`);
    }
  }
}

console.log(`Package boundary validation passed (${requiredPackages.length} explicit packages)`);

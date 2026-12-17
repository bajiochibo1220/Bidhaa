import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { CategoryRegistry } from '../src/category-registry/index.ts';

test('Prompt 080 category registry registration is source-bounded', () => {
  const registry = new CategoryRegistry();
  registry.register({ category: 'health', subTypes: [], adminRole: 'health-admin', provisioningConfig: ['directory'] });
  assert.equal(registry.resolve('health')?.adminRole, 'health-admin');
});

test('Prompt 080 exposes the complete ordered 20-category registry', async () => {
  const { DEFAULT_CATEGORIES } = await import('../src/category-registry/index.ts');
  assert.equal(DEFAULT_CATEGORIES.length, 20);
  assert.deepEqual(DEFAULT_CATEGORIES.map(({ slug }) => slug), [
    'health',
    'education-training',
    'agriculture',
    'beauty-personal-care',
    'hospitality',
    'travel-leisure',
    'clothing-footwear',
    'food-dining',
    'real-estate',
    'furniture-home-decor',
    'home-appliances-kitchenware',
    'home-improvement-services',
    'hardware-construction',
    'technology-electronics',
    'sports-fitness',
    'professional-services',
    'events-entertainment',
    'fintech-financial-services',
    'automotive-transport',
    'media-marketing-creative',
  ]);
  assert.deepEqual(DEFAULT_CATEGORIES.filter(({ hasSubTypes }) => hasSubTypes).map(({ slug }) => slug), [
    'education-training',
    'fintech-financial-services',
  ]);
  assert.deepEqual(DEFAULT_CATEGORIES.map(({ order }) => order), Array.from({ length: 20 }, (_, index) => index + 1));
});

test('Prompt 080 persists registry entities and seeded categories in the database migration', () => {
  const schema = readFileSync(new URL('../../../packages/database/prisma/schema.prisma', import.meta.url), 'utf8');
  const migrations = readFileSync(new URL('../../../packages/database/prisma/migrations/20261216000200_prompt080_category_registry/migration.sql', import.meta.url), 'utf8');
  for (const model of ['Category', 'SubType', 'RoleType', 'ProvisioningConfig', 'ProtectedArea']) {
    assert.match(schema, new RegExp(`model ${model} \\{`));
    assert.match(migrations, new RegExp(`CREATE TABLE "${model}"`));
  }
  for (const field of ['icon', 'hasSubTypes', 'dashboardLayoutId', 'defaultForms', 'defaultTemplates', 'defaultKpis', 'isProtected', 'adminComponents', 'defaultAdminHierarchy', 'cascadeEnabled', 'studentAdminAllowed', 'financePrivate']) {
    assert.match(schema, new RegExp(`\\b${field}\\b`));
  }
  assert.equal((migrations.match(/INSERT INTO "Category"/g) ?? []).length, 1);
  assert.match(migrations, /'media-marketing-creative'/);
});

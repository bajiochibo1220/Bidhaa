import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import {
  CategoryRegistry,
  DEFAULT_ROLE_TYPES,
  DEFAULT_SUB_TYPES,
} from '../src/category-registry/index.ts';

test('Prompt 081 provisions education and fintech sub-types', () => {
  const registry = new CategoryRegistry();
  registry.register({ category: 'education-training', subTypes: ['University'], adminRole: 'university-admin', provisioningConfig: ['directory'] });
  registry.register({ category: 'fintech-financial-services', subTypes: ['Bank'], adminRole: 'bank-admin', provisioningConfig: ['directory'] });
  assert.equal(registry.resolveSubType('education-training', 'University')?.adminRole, 'university-admin');
  assert.equal(registry.resolveSubType('fintech-financial-services', 'Bank')?.adminRole, 'bank-admin');
});

test('Prompt 081 seeds all 13 Education and 12 FinTech sub-types', () => {
  const education = DEFAULT_SUB_TYPES.filter(({ categoryId }) => categoryId === 'education-training');
  const fintech = DEFAULT_SUB_TYPES.filter(({ categoryId }) => categoryId === 'fintech-financial-services');
  assert.deepEqual(education.map(({ name }) => name), [
    'Primary',
    'Junior Secondary',
    'Senior Secondary',
    'TVET',
    'Polytechnic',
    'Vocational',
    'College',
    'University',
    'Postgraduate',
    'Online/Bootcamp',
    'Lifelong Learning',
    'Special Needs',
    'International',
  ]);
  assert.deepEqual(fintech.map(({ name }) => name), [
    'Bank',
    'Microfinance',
    'SACCO',
    'Insurance',
    'Investment',
    'Money Transfer',
    'Payment Gateway',
    'Digital Wallet',
    'Lending',
    'Forex',
    'Stock Broker',
    'Pension Fund',
  ]);
});

test('Prompt 081 replicates role layout, permissions and defaults under the parent admin', () => {
  const registry = new CategoryRegistry();
  const roleType = DEFAULT_ROLE_TYPES.find(({ slug }) => slug === 'health-provider');
  assert.ok(roleType);
  const created = registry.createSubAdmin('parent-081', 'health-provider', {
    name: 'Clinic manager',
    scope: 'clinic-west',
  });
  assert.equal(created.dashboardLayoutId, roleType.dashboardLayoutId);
  assert.deepEqual(created.permissions, roleType.permissions);
  assert.deepEqual(created.defaultForms, roleType.defaultForms);
  assert.deepEqual(created.defaultTemplates, roleType.defaultTemplates);
  assert.deepEqual(created.defaultKpis, roleType.defaultKpis);
  assert.equal(registry.getSubAdmin(created.id, 'parent-081')?.name, 'Clinic manager');
  assert.equal(registry.getSubAdmin(created.id, 'another-parent'), undefined);
});

test('Prompt 081 prevents creating protected Finance role types', () => {
  const registry = new CategoryRegistry();
  assert.throws(() => registry.createSubAdmin('parent-081', 'finance', {
    name: 'Finance operator',
    scope: 'organization',
  }), /protected/);
});

test('Prompt 081 rejects role types linked to a sub-type owned by another category', () => {
  const registry = new CategoryRegistry();
  assert.throws(() => registry.registerRoleType({
    id: 'mismatched-role',
    categoryId: 'health',
    subTypeId: 'education-training:university',
    name: 'University Admin',
    slug: 'health-university-admin',
    dashboardLayoutId: 'health-university-dashboard',
    permissions: {},
    defaultForms: [],
    defaultTemplates: [],
    defaultKpis: [],
    isProtected: false,
    status: 'active',
  }), /sub-type must belong/);
});

test('Prompt 081 migration seeds subtype roles, provisioning defaults and protected areas', () => {
  const migration = readFileSync(new URL('../../../packages/database/prisma/migrations/20261216000300_prompt081_registry_seeds/migration.sql', import.meta.url), 'utf8');
  assert.match(migration, /'education-training:international'/);
  assert.match(migration, /'fintech-financial-services:pension-fund'/);
  assert.match(migration, /'Department Admin'/);
  assert.match(migration, /'Student Leader'/);
  assert.match(migration, /'education-training-university-student-leader'/);
  assert.match(migration, /'education-training-university-student-admin'/);
  assert.match(migration, /'Finance'/);
  assert.match(migration, /'Board Confidential'/);
  assert.match(migration, /INSERT INTO "ProvisioningConfig"/);
});

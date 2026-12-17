import assert from 'node:assert/strict';
import test from 'node:test';
import {
  CategoryRegistry,
  DEFAULT_PROTECTED_AREAS,
  validateFinanceAccess,
  validateStudentAdmin,
  validateStudentAdminRole,
  validateSubTypeSelection,
} from '../src/category-registry/index.ts';
import { GET as getCategories } from '../../../apps/web/app/api/registry/categories/route.ts';
import { GET as getSubTypes } from '../../../apps/web/app/api/registry/categories/[slug]/sub-types/route.ts';
import { GET as getRoleTypes } from '../../../apps/web/app/api/registry/role-types/route.ts';
import { GET as getProtectedAreas } from '../../../apps/web/app/api/registry/protected-areas/route.ts';
import { POST as postProvision } from '../../../apps/web/app/api/registry/provision/route.ts';
import { POST as postSubAdmin } from '../../../apps/web/app/api/registry/sub-admin/create/route.ts';
import { readFileSync } from 'node:fs';

test('Prompt 082 protected finance and student admin validators fail closed', () => {
  assert.equal(validateSubTypeSelection('education-training', 'University'), true);
  assert.throws(() => validateSubTypeSelection('health', 'Hospital'), /Education/);
  assert.throws(() => validateFinanceAccess('school-admin'), /never delegated/);
  assert.equal(validateStudentAdmin('education-training', 'University'), true);
  assert.equal(validateStudentAdmin('education-training', 'Primary School'), false);
});

test('Prompt 082 restricts Student Admin to higher-learning institutions and scopes parent access', () => {
  const registry = new CategoryRegistry();
  assert.equal(validateStudentAdminRole('Secondary', 'Student Admin'), false);
  assert.equal(validateStudentAdminRole('University', 'Student Admin'), true);
  assert.throws(() => registry.createSubAdmin('parent-082', 'education-training-university-student-admin', {
    name: 'Secondary student admin',
    scope: 'secondary-school',
    institutionLevel: 'Senior Secondary',
  }), /higher-learning/);

  const created = registry.createSubAdmin('parent-082', 'education-training-university-student-admin', {
    name: 'University student admin',
    scope: 'university',
    institutionLevel: 'University',
  });
  assert.equal(created.status, 'active');
  assert.equal(registry.revokeSubAdmin(created.id, 'another-parent'), false);
  assert.equal(registry.revokeSubAdmin(created.id, 'parent-082'), true);
  assert.equal(registry.getSubAdmin(created.id, 'parent-082')?.status, 'revoked');
  assert.deepEqual(registry.listEvents().map(({ event }) => event), [
    'registry.sub_admin.created',
    'registry.sub_admin.revoked',
  ]);
});

test('Prompt 082 exposes universal protected areas without delegating protected Finance roles', () => {
  assert.deepEqual(DEFAULT_PROTECTED_AREAS, [
    'Finance',
    'Payroll',
    'Legal',
    'Cyber Security',
    'HR Disciplinaries',
    'Salary Reviews',
    'Strategic Plans',
    'Board Confidential',
  ]);
  const registry = new CategoryRegistry();
  assert.throws(() => registry.registerRoleType({
    id: 'finance-admin',
    categoryId: 'fintech-financial-services',
    name: 'Finance Admin',
    slug: 'finance-admin',
    dashboardLayoutId: 'finance-dashboard',
    permissions: {},
    defaultForms: [],
    defaultTemplates: [],
    defaultKpis: [],
    isProtected: false,
    status: 'active',
  }), /Finance role types are protected/);
});

test('Prompt 082 registry read APIs expose seeded data and writes fail closed without trusted auth', async () => {
  const categoriesResponse = getCategories();
  const categories = await categoriesResponse.json();
  assert.equal(categoriesResponse.status, 200);
  assert.equal(categories.categories.length, 20);

  const subTypesResponse = await getSubTypes(
    new Request('http://localhost/api/registry/categories/education-training/sub-types'),
    { params: Promise.resolve({ slug: 'education-training' }) },
  );
  const subTypes = await subTypesResponse.json();
  assert.equal(subTypesResponse.status, 200);
  assert.equal(subTypes.subTypes.length, 13);

  const rolesResponse = getRoleTypes(new Request('http://localhost/api/registry/role-types?category=health'));
  const roles = await rolesResponse.json();
  assert.equal(rolesResponse.status, 200);
  assert.ok(roles.roleTypes.some((role) => role.name === 'Provider'));
  assert.equal('permissions' in roles.roleTypes[0], false);

  const areasResponse = getProtectedAreas();
  assert.equal((await areasResponse.json()).protectedAreas.length, 8);

  for (const response of [
    postProvision(new Request('http://localhost/api/registry/provision', { method: 'POST' })),
    postSubAdmin(new Request('http://localhost/api/registry/sub-admin/create', { method: 'POST' })),
  ]) {
    assert.equal(response.status, 503);
    assert.equal((await response.json()).code, 'AUTH_UNCONFIGURED');
  }
});

test('Prompt 082 registry page provides keyboard-accessible category selection and honest provisioning status', () => {
  const page = readFileSync(new URL('../../../apps/web/app/registry/page.tsx', import.meta.url), 'utf8');
  assert.match(page, /aria-label="Platform categories"/);
  assert.match(page, /useCategories/);
  assert.match(page, /useSubTypes/);
  assert.match(page, /useRoleTypes/);
  assert.match(page, /useProvisioning/);
  assert.match(page, /Server-side admin authentication is not configured/);
  assert.match(page, /Provision business/);
});

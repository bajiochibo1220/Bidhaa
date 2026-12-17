import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CategoryRegistry,
  validateFinanceAccess,
  validateStudentAdmin,
  validateSubTypeSelection,
} from '../src/category-registry/index.ts';

const registryWithCategories = () => {
  const registry = new CategoryRegistry();
  registry.register({
    category: 'education-training',
    subTypes: ['University', 'Primary School'],
    adminRole: 'university-admin',
    provisioningConfig: ['directory', 'protected-area'],
  });
  registry.register({
    category: 'fintech-financial-services',
    subTypes: ['Bank', 'Microfinance'],
    adminRole: 'bank-admin',
    provisioningConfig: ['directory', 'protected-area'],
  });
  registry.register({
    category: 'health',
    subTypes: [],
    adminRole: 'health-admin',
    provisioningConfig: ['directory', 'protected-area'],
  });
  return registry;
};

test('prompt 015 category lookup and authorized business provisioning', () => {
  const registry = registryWithCategories();
  const result = registry.provisionBusiness({
    actorRole: 'super-admin',
    ownerId: 'owner-015',
    businessId: 'business-015',
    name: 'Example University',
    category: 'education-training',
    subType: 'University',
  });

  assert.equal(result.business.category, 'education-training');
  assert.equal(result.business.subType, 'University');
  assert.equal(result.superAdminRole, 'super-admin');
  assert.equal(result.admin.role, 'university-admin');
  assert.deepEqual(result.defaults, ['forms', 'templates', 'KPIs']);
  assert.equal(result.cascadeEnabled, true);
  assert.equal(result.studentAdminAllowed, true);
  assert.equal(result.financePrivacy, 'super-admin-only');
  assert.equal(result.admin.components.includes('directory'), true);
  assert.equal(result.audit.action, 'category.business.provisioned');
});

test('prompt 015 rejects invalid subtype, unauthorized actor and missing category', () => {
  const registry = registryWithCategories();
  assert.throws(() => validateSubTypeSelection('health', 'Hospital'), /Education/);
  assert.equal(validateSubTypeSelection('education-training', 'Hospital'), true);
  assert.throws(() => registry.provisionBusiness({
    actorRole: 'super-admin', ownerId: 'owner-015', businessId: 'business-x', name: 'Bad Sub-type', category: 'education-training', subType: 'Hospital',
  }), /Invalid sub-type/);
  assert.throws(() => registry.provisionBusiness({
    actorRole: 'admin', ownerId: 'owner-015', businessId: 'business-x', name: 'Not Allowed', category: 'health',
  }), /authorized/);
  assert.throws(() => registry.provisionBusiness({
    actorRole: 'super-admin', ownerId: 'owner-015', businessId: 'business-x', name: 'Missing', category: 'retail',
  }), /Unknown category/);
});

test('prompt 015 finance is never delegated and student admin is higher learning only', () => {
  assert.throws(() => validateFinanceAccess('school-admin'), /never delegated/);
  assert.equal(validateFinanceAccess('super-admin'), true);
  assert.equal(validateStudentAdmin('education-training', 'Primary School'), false);
  assert.equal(validateStudentAdmin('education-training', 'University'), true);
  assert.equal(validateStudentAdmin('fintech-financial-services', 'Bank'), false);
});

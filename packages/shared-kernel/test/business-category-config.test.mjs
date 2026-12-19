import test from 'node:test';
import assert from 'node:assert/strict';
import { BUSINESS_CATEGORY_CONFIGS, getBusinessCategoryConfig } from '../src/business-category-config/index.ts';
import { DEFAULT_CATEGORIES } from '../src/category-registry/index.ts';

test('all registered business categories have complete generated workflow configuration', () => {
  assert.equal(BUSINESS_CATEGORY_CONFIGS.length, 20);
  assert.deepEqual(BUSINESS_CATEGORY_CONFIGS.map((item) => item.categoryId).sort(), DEFAULT_CATEGORIES.map((item) => item.slug).sort());
  for (const config of BUSINESS_CATEGORY_CONFIGS) {
    assert.ok(config.icon);
    assert.ok(config.commerceMode);
    assert.ok(config.dashboardModules.includes('Overview'));
    assert.ok(config.dashboardModules.includes('Verification'));
    assert.ok(config.publicProfileSections.length > 0);
  }
});

test('regulated categories require approval and Health and Education registration reflect their required records', () => {
  assert.equal(getBusinessCategoryConfig('health')?.requiresApproval, true);
  assert.equal(getBusinessCategoryConfig('education-training')?.requiresApproval, true);
  assert.equal(getBusinessCategoryConfig('fintech-financial-services')?.requiresApproval, true);
  assert.equal(getBusinessCategoryConfig('professional-services')?.requiresApproval, true);
  assert.ok(getBusinessCategoryConfig('health')?.requiredDocuments.some((value) => /licence/iu.test(value)));
  assert.ok(getBusinessCategoryConfig('education-training')?.requiredDocuments.some((value) => /Ministry/iu.test(value)));
});

import assert from 'node:assert/strict';
import test from 'node:test';
import {
  listKernelBuildSequence16To22,
  listKernelIntegrationPoints,
} from '../src/kernel.ts';

test('Prompt 089 cross-category integration keeps shared kernel ownership', () => {
  const sequence = listKernelBuildSequence16To22();
  assert.ok(sequence.map((item) => item.capability).includes('category-registry'));
  assert.ok(sequence.map((item) => item.capability).includes('recommendation-engine'));
});

test('Prompt 089 records existing shared-service reuse and explicit provider boundaries', () => {
  const integrations = listKernelIntegrationPoints();
  const find = (sourceModule, targetCapability) => integrations.find(
    (point) => point.sourceModule === sourceModule && point.targetCapability === targetCapability,
  );

  assert.equal(find('data-governance', 'consent')?.status, 'shared-service');
  assert.equal(find('data-governance', 'audit')?.status, 'shared-service');
  assert.equal(find('security-vault', 'identity')?.status, 'adapter-contract');
  assert.equal(find('security-vault', 'audit')?.status, 'shared-service');
  assert.equal(find('security-vault', 'notifications')?.status, 'adapter-contract');
  assert.equal(find('plain-language', 'ai')?.status, 'adapter-contract');
  assert.equal(find('time-bank', 'payment-provider')?.status, 'provider-unconfigured');
  assert.equal(find('time-bank', 'expiry-scheduler')?.status, 'adapter-contract');
  assert.equal(find('time-bank', 'search')?.status, 'provider-unconfigured');
  assert.equal(find('time-bank', 'recommendations')?.status, 'provider-unconfigured');
  assert.equal(find('security-vault', 'verified-handoffs')?.status, 'not-applicable');
  assert.ok(Object.isFrozen(integrations));
});

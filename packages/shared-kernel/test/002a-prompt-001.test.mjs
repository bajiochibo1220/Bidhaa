import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PLATFORM_TRUST_SAFETY_POLICIES,
  TrustSafetyPolicyRegistry,
} from '../src/trust-safety/policy.ts';

test('prompt 1 policy registry covers every category with owner and unresolved state', () => {
  const categories = new Set(PLATFORM_TRUST_SAFETY_POLICIES.map((policy) => policy.category));
  assert.equal(categories.size, 11);
  for (const policy of PLATFORM_TRUST_SAFETY_POLICIES) {
    assert.ok(policy.owner);
    assert.ok(policy.escalationPath);
    assert.ok(policy.reviewCadence);
    assert.equal(policy.status, 'unresolved');
  }
});

test('prompt 1 enforcement requires approved policy version and reason', () => {
  const registry = new TrustSafetyPolicyRegistry(PLATFORM_TRUST_SAFETY_POLICIES);
  assert.throws(
    () => registry.assertEnforcementAllowed({ policyId: 'kernel.content' }),
    /requires an approved policy version and reason code/,
  );
  assert.throws(
    () => registry.assertEnforcementAllowed({
      policyId: 'kernel.content',
      policyVersion: '1',
      reasonCode: 'HARASSMENT',
    }),
    /missing, unresolved, or has the wrong version/,
  );
});

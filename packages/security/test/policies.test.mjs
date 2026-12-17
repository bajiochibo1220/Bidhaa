import test from 'node:test';
import assert from 'node:assert/strict';
import { getSafetyPolicy, listSafetyPolicies, requirePolicyVersion } from '../src/policies.ts';

test('every policy category has an owner, review cadence and escalation path', () => {
  const policies = listSafetyPolicies();

  assert.equal(policies.length, 11);
  for (const policy of policies) {
    assert.ok(policy.owner);
    assert.ok(policy.reviewCadence);
    assert.ok(policy.escalationPath);
  }
});

test('unapproved child-safety policy blocks enforcement', () => {
  const policy = getSafetyPolicy('child-safety');
  assert.equal(policy.status, 'unresolved');
  assert.throws(() => requirePolicyVersion('child-safety', 'blocked-contact'), /blocked/);
});

test('a reason is required and a policy version cannot be fabricated for draft policy', () => {
  assert.throws(() => requirePolicyVersion('content', ''), /reason/i);
  assert.throws(() => requirePolicyVersion('content', 'remove-content'), /draft/);
});

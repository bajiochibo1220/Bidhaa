import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getKernelCapability,
  isKernelOwnedCapability,
  listKernelCapabilities,
} from '../src/kernel.ts';

test('the registry exposes the foundational shared capabilities', () => {
  const capabilities = listKernelCapabilities();

  assert.equal(capabilities.length, 10);
  assert.equal(getKernelCapability('identity')?.owner, 'shared-kernel');
  assert.equal(getKernelCapability('search')?.status, 'reserved');
});

test('identity is owned by the kernel and not a sector domain', () => {
  assert.equal(isKernelOwnedCapability('identity'), true);

  const identity = getKernelCapability('identity');
  assert.match(identity.boundary, /domain-owned/);
});

test('unknown capabilities do not appear as kernel-owned', () => {
  assert.equal(getKernelCapability('health-records'), undefined);
  assert.equal(isKernelOwnedCapability('health-records'), false);
});

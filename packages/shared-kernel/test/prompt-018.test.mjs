import test from 'node:test';
import assert from 'node:assert/strict';
import { listKernelBuildSequence16To22 } from '../src/kernel.ts';

test('prompt 018 exposes the exact kernel build sequence 16 through 22', () => {
  assert.deepEqual(listKernelBuildSequence16To22(), [
    { promptNumber: 16, capability: 'quote-engine' },
    { promptNumber: 17, capability: 'audit-log' },
    { promptNumber: 18, capability: 'recommendation-engine' },
    { promptNumber: 19, capability: 'favourites' },
    { promptNumber: 20, capability: 'handoffs' },
    { promptNumber: 21, capability: 'aggregation' },
    { promptNumber: 22, capability: 'category-registry' },
  ]);
});

test('prompt 018 sequence is frozen and cannot replace Kernel ownership', () => {
  const sequence = listKernelBuildSequence16To22();
  assert.equal(Object.isFrozen(sequence), true);
  assert.equal(Object.isFrozen(sequence[0]), true);
  assert.throws(() => { sequence[0].promptNumber = 1; }, TypeError);
});

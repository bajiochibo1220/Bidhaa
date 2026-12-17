import assert from 'node:assert/strict';
import test from 'node:test';
import { listKernelBuildSequence16To22 } from '../src/kernel.ts';

test('Prompt 083 kernel completion preserves the 16-22 build sequence', () => {
  assert.equal(listKernelBuildSequence16To22().length, 7);
  assert.equal(listKernelBuildSequence16To22().at(-1).capability, 'category-registry');
});

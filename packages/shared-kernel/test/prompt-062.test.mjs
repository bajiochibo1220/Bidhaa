import assert from 'node:assert/strict';
import test from 'node:test';

import { SharedAnchorStore, getAnchorKpiTargets, useAnchorContract, useClearAnchorContract, useSetAnchorContract } from '../src/anchor/index.ts';

test('Prompt 062 anchor survives exploration and return to source', () => {
  const store = new SharedAnchorStore();
  store.setAnchor({ anchorId: 'a062', userId: 'u062', sourceType: 'course', sourceId: 'bsc-cs', sourceTitle: 'BSc Computer Science', context: { requirements: 5 }, requirements: [{ requirementId: 'laptop', label: '4GB RAM Lenovo', completed: false, businessCount: 14 }], }, 'u062');
  store.addExploration('a062', 'u062', '/matching/businesses/tech-hub');
  assert.equal(store.getAnchor('a062', 'u062')?.sourceId, 'bsc-cs');
  assert.equal(store.getAnchor('a062', 'u062')?.explorationHistory.at(-1), '/matching/businesses/tech-hub');
  assert.equal(store.getAnchor('a062', 'u062')?.requirements[0]?.businessCount, 14);
});

test('Prompt 062 source-only anchor hooks match exact names', () => {
  assert.equal(useAnchorContract('u062').hookName, 'useAnchor');
  assert.equal(useSetAnchorContract('u062').hookName, 'useSetAnchor');
  assert.equal(useClearAnchorContract('u062').hookName, 'useClearAnchor');
  assert.ok([useAnchorContract('u062'), useSetAnchorContract('u062'), useClearAnchorContract('u062')].every((hook) => hook.status === 'present-in-memory'));
});

test('Prompt 062 KPI targets remain disclosed and unmeasured', () => {
  assert.deepEqual(getAnchorKpiTargets(), { restoreMs: '<=100ms target', persistence: '100% target', returnToAnchor: '>=90% target', anchorUsage: '>=40% of sessions target', measurements: 'live telemetry unresolved' });
});

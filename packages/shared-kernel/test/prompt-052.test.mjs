import test from 'node:test';
import assert from 'node:assert/strict';
import { getNavigationKpiStatus } from '../../../packages/ui/src/navigation/index.ts';

test('prompt 052 navigation KPIs are disclosed as targets until telemetry exists', () => {
  assert.deepEqual(getNavigationKpiStatus(), {
    navDepth: '≤ 3 taps target',
    statePreservation: '100% target',
    deadEndPages: '0 target',
    commandPaletteUsage: '≥ 20% target',
    breadcrumbVisibility: '100% target',
  });
});

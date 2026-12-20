import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

import { evaluateTrustSafetyLaunch } from '../src/trust-safety/launch.ts';

test('Prompt 9 launch gate blocks unresolved critical safety findings', () => {
  const result = evaluateTrustSafetyLaunch([
    { name: 'Report and block journeys', status: 'passed', critical: true },
    { name: 'Specialist escalation responder', status: 'unconfigured', critical: true },
    { name: 'Backup recovery drill', status: 'failed', critical: true },
  ]);
  assert.equal(result.launchAllowed, false);
  assert.deepEqual(result.blockers, ['Specialist escalation responder', 'Backup recovery drill']);
});

test('Prompt 9 launch gate allows only when all critical checks pass', () => {
  const result = evaluateTrustSafetyLaunch([
    { name: 'Report and block journeys', status: 'passed', critical: true },
    { name: 'Incident runbook exercised', status: 'passed', critical: true },
  ]);
  assert.equal(result.launchAllowed, true);
  assert.deepEqual(result.blockers, []);
});

test('Prompt 9 records named incident ownership and specialist escalation', () => {
  const runbook = readFileSync(new URL('../../../docs/runbooks/trust-safety.md', import.meta.url), 'utf8');
  assert.match(runbook, /Incident Commander/);
  assert.match(runbook, /Child Safety Specialist/);
  assert.match(runbook, /Privacy Lead/);
  assert.match(runbook, /Backup and recovery/);
  assert.match(runbook, /Critical findings block launch/);
});

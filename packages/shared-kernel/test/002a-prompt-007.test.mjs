import assert from 'node:assert/strict';
import test from 'node:test';

import { evaluateSafetyRanking } from '../src/trust-safety/ranking.ts';

test('Prompt 7 held and repeat-abuse content receives reduced distribution', () => {
  assert.deepEqual(evaluateSafetyRanking({
    state: 'held_for_review',
    repeatAbuse: false,
    childProfile: false,
    restrictedPersona: false,
    paidPlacement: false,
    userSensitiveContentPreference: 'show',
  }), { included: false, distribution: 'reduced', label: 'none', reason: 'held_for_review' });

  assert.equal(evaluateSafetyRanking({
    state: 'active',
    repeatAbuse: true,
    childProfile: false,
    restrictedPersona: false,
    paidPlacement: false,
    userSensitiveContentPreference: 'show',
  }).distribution, 'reduced');
});

test('Prompt 7 restricted personas, child gambling and sensitive preferences are fail-safe', () => {
  assert.equal(evaluateSafetyRanking({
    state: 'active',
    repeatAbuse: false,
    childProfile: false,
    restrictedPersona: true,
    paidPlacement: false,
    userSensitiveContentPreference: 'show',
  }).included, false);

  assert.equal(evaluateSafetyRanking({
    state: 'active',
    repeatAbuse: false,
    childProfile: true,
    sensitiveCategory: 'gambling',
    restrictedPersona: false,
    paidPlacement: true,
    userSensitiveContentPreference: 'show',
  }).included, false);
});

test('Prompt 7 paid placements are always labelled without enabling child targeting', () => {
  const sponsored = evaluateSafetyRanking({
    state: 'active',
    repeatAbuse: false,
    childProfile: false,
    restrictedPersona: false,
    paidPlacement: true,
    userSensitiveContentPreference: 'show',
  });
  assert.equal(sponsored.label, 'sponsored');
  assert.equal(sponsored.included, true);

  const childPaid = evaluateSafetyRanking({
    state: 'active',
    repeatAbuse: false,
    childProfile: true,
    sensitiveCategory: 'health',
    restrictedPersona: false,
    paidPlacement: true,
    userSensitiveContentPreference: 'show',
  });
  assert.equal(childPaid.label, 'sponsored');
});

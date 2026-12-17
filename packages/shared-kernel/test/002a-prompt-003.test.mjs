import assert from 'node:assert/strict';
import test from 'node:test';

import { SafetyInteractionStore } from '../src/trust-safety/controls.ts';

const timestamp = '2026-12-16T08:30:00.000Z';
const authenticatedReporter = { subjectRef: 'user-1', authenticated: true };

function reportInput(overrides = {}) {
  return {
    idempotencyKey: 'request-1',
    targetRef: { type: 'post', id: 'post-1' },
    category: 'harassment',
    policyId: 'kernel.harassment',
    policyVersion: null,
    reasonCode: 'HARASSMENT_REVIEW',
    evidenceReferences: ['evidence-ref-1'],
    accessClassification: 'restricted',
    retentionBasis: 'safety_case_review',
    ...overrides,
  };
}

function createStore() {
  let nextId = 0;
  return new SafetyInteractionStore(() => `report-${++nextId}`);
}

test('Prompt 3 rejects report and block actions without an authenticated actor', () => {
  const store = createStore();
  assert.throws(() => store.submitReport({ subjectRef: 'spoofed', authenticated: false }, reportInput(), timestamp), /authenticated actor/i);
  assert.throws(() => store.setBlock({ subjectRef: 'spoofed', authenticated: false }, 'target-1', true), /authenticated actor/i);
});

test('Prompt 3 report submission is idempotent without suppressing a later distinct report', () => {
  const store = createStore();
  const first = store.submitReport(authenticatedReporter, reportInput(), timestamp);
  const retry = store.submitReport(authenticatedReporter, reportInput(), timestamp);
  const distinct = store.submitReport(
    authenticatedReporter,
    reportInput({ idempotencyKey: 'request-2' }),
    timestamp,
  );

  assert.equal(first.reportId, retry.reportId);
  assert.equal(distinct.reportId, 'report-2');
  assert.throws(
    () => store.submitReport(authenticatedReporter, reportInput({
      idempotencyKey: 'request-1',
      targetRef: { type: 'account', id: 'user-2' },
    }), timestamp),
    /idempotency key was reused/i,
  );
});

test('Prompt 3 report status is visible only to the reporting user and omits reporter identity', () => {
  const store = createStore();
  const report = store.submitReport(authenticatedReporter, reportInput(), timestamp);

  const ownerStatus = store.getOwnReportStatus(authenticatedReporter, report.reportId);
  const otherStatus = store.getOwnReportStatus({ subjectRef: 'user-2', authenticated: true }, report.reportId);

  assert.deepEqual(ownerStatus, {
    reportId: report.reportId,
    status: 'submitted',
    submittedAt: timestamp,
  });
  assert.equal('reporterRef' in ownerStatus, false);
  assert.equal(otherStatus, null);
});

test('Prompt 3 blocks prevent contact in both directions and can be removed by the blocker', () => {
  const store = createStore();
  store.setBlock(authenticatedReporter, 'user-2', true);

  assert.equal(store.canContact('user-1', 'user-2'), false);
  assert.equal(store.canContact('user-2', 'user-1'), false);
  assert.deepEqual(store.getBlockedSubjects(authenticatedReporter), ['user-2']);

  store.setBlock(authenticatedReporter, 'user-2', false);
  assert.equal(store.canContact('user-1', 'user-2'), true);
  assert.equal(store.canContact('user-2', 'user-1'), true);
});

test('Prompt 3 contact controls restrict inbound contact and blocks override connection status', () => {
  const store = createStore();
  store.setContactControl({ subjectRef: 'user-2', authenticated: true }, 'connections_only');
  assert.equal(store.canContact('user-1', 'user-2'), false);
  assert.equal(store.canContact('user-1', 'user-2', true), true);

  store.setBlock({ subjectRef: 'user-2', authenticated: true }, 'user-1', true);
  assert.equal(store.canContact('user-1', 'user-2', true), false);

  store.setContactControl({ subjectRef: 'user-2', authenticated: true }, 'nobody');
  store.setBlock({ subjectRef: 'user-2', authenticated: true }, 'user-1', false);
  assert.equal(store.canContact('user-1', 'user-2', true), false);
});

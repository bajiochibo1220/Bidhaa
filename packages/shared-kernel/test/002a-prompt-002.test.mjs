import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

import {
  createModerationCase,
  createModerationDecision,
  createSafetyAppeal,
  createSafetyAuditEvent,
  createSafetyEnforcement,
  createSafetyReport,
  readModerationCase,
  transitionModerationCase,
} from '../src/trust-safety/cases.ts';
import { TrustSafetyPolicyRegistry } from '../src/trust-safety/policy.ts';

const targetRef = { type: 'post', id: 'post-1' };
const timestamp = '2026-12-16T08:00:00.000Z';

function caseInput(overrides = {}) {
  return {
    caseId: 'case-1',
    reportIds: ['report-1'],
    openedByRef: 'user-ref-1',
    targetRef,
    policyId: 'kernel.harassment',
    policyVersion: null,
    reasonCode: 'HARASSMENT_REVIEW',
    openedAt: timestamp,
    evidenceReferences: ['evidence-ref-1'],
    accessClassification: 'restricted',
    retentionBasis: 'safety_case_review',
    ...overrides,
  };
}

function decisionInput(overrides = {}) {
  return {
    decisionId: 'decision-1',
    caseId: 'case-1',
    actorRef: 'moderator-ref-1',
    targetRef,
    policyId: 'kernel.harassment',
    policyVersion: 'v1',
    reasonCode: 'HARASSMENT_CONFIRMED',
    action: 'limit',
    occurredAt: timestamp,
    evidenceReferences: ['evidence-ref-1'],
    accessClassification: 'restricted',
    retentionBasis: 'safety_case_review',
    ...overrides,
  };
}

test('Prompt 2 contracts keep reports and evidence as references, not copied content', () => {
  const report = createSafetyReport({
    reportId: 'report-1',
    reporterRef: 'user-ref-1',
    targetRef,
    category: 'harassment',
    policyId: 'kernel.harassment',
    policyVersion: null,
    reasonCode: 'HARASSMENT_REVIEW',
    submittedAt: timestamp,
    evidenceReferences: ['evidence-ref-1'],
    accessClassification: 'restricted',
    retentionBasis: 'safety_case_review',
  });

  assert.deepEqual(report.evidenceReferences, ['evidence-ref-1']);
  assert.equal('media' in report, false);
  assert.equal('content' in report, false);
  assert.throws(() => createSafetyReport({
    reportId: 'report-2',
    reporterRef: 'user-ref-1',
    targetRef,
    category: 'harassment',
    policyId: 'kernel.harassment',
    policyVersion: null,
    reasonCode: 'HARASSMENT_REVIEW',
    submittedAt: timestamp,
    evidenceReferences: ['evidence-ref-2'],
    accessClassification: 'restricted',
    retentionBasis: 'safety_case_review',
    media: 'raw-media-payload',
  }), /unexpected safety contract field/i);
});

test('Prompt 2 case transitions accept valid paths and reject terminal or skipped paths', () => {
  const openCase = createModerationCase(caseInput());
  const triaged = transitionModerationCase(openCase, 'triaged', timestamp);
  const review = transitionModerationCase(triaged, 'under_review', timestamp);
  const resolved = transitionModerationCase(review, 'resolved', timestamp);

  assert.equal(resolved.status, 'resolved');
  assert.throws(() => transitionModerationCase(openCase, 'resolved', timestamp), /invalid case transition/i);
  assert.throws(() => transitionModerationCase(resolved, 'under_review', timestamp), /invalid case transition/i);
});

test('Prompt 2 decisions require actor, target, policy version, reason, timestamp, and retention basis', () => {
  const decision = createModerationDecision(decisionInput());
  assert.equal(decision.actorRef, 'moderator-ref-1');
  assert.equal(decision.targetRef.id, 'post-1');
  assert.equal(decision.policyVersion, 'v1');
  assert.equal(decision.reasonCode, 'HARASSMENT_CONFIRMED');
  assert.equal(decision.occurredAt, timestamp);

  assert.throws(() => createModerationDecision(decisionInput({ policyVersion: null })), /policy version/i);
  assert.throws(() => createModerationDecision(decisionInput({ reasonCode: '' })), /reason code/i);
  assert.throws(() => createModerationDecision(decisionInput({ actorRef: '' })), /actor reference/i);
});

test('Prompt 2 enforcement requires an approved policy and carries audit-ready references', () => {
  const unresolvedPolicies = new TrustSafetyPolicyRegistry([{
    category: 'harassment',
    policyId: 'kernel.harassment',
    policyVersion: null,
    owner: 'Trust & Safety Lead',
    applicability: 'cross_platform',
    effectiveDate: null,
    reviewCadence: 'quarterly',
    escalationPath: 'Trust & Safety Lead -> Safety Director',
    status: 'unresolved',
  }]);

  assert.throws(() => createSafetyEnforcement({
    enforcementId: 'enforcement-1',
    caseId: 'case-1',
    actorRef: 'moderator-ref-1',
    targetRef,
    policyId: 'kernel.harassment',
    policyVersion: 'v1',
    reasonCode: 'HARASSMENT_CONFIRMED',
    action: 'limit',
    effectiveAt: timestamp,
    evidenceReferences: ['evidence-ref-1'],
    accessClassification: 'restricted',
    retentionBasis: 'safety_case_review',
  }, unresolvedPolicies), /missing, unresolved, or has the wrong version/i);

  const approvedPolicies = new TrustSafetyPolicyRegistry([{
    category: 'harassment',
    policyId: 'kernel.harassment',
    policyVersion: 'v1',
    owner: 'Trust & Safety Lead',
    applicability: 'cross_platform',
    effectiveDate: timestamp,
    reviewCadence: 'quarterly',
    escalationPath: 'Trust & Safety Lead -> Safety Director',
    status: 'approved',
  }]);
  const enforcement = createSafetyEnforcement({
    enforcementId: 'enforcement-1',
    caseId: 'case-1',
    actorRef: 'moderator-ref-1',
    targetRef,
    policyId: 'kernel.harassment',
    policyVersion: 'v1',
    reasonCode: 'HARASSMENT_CONFIRMED',
    action: 'limit',
    effectiveAt: timestamp,
    evidenceReferences: ['evidence-ref-1'],
    accessClassification: 'restricted',
    retentionBasis: 'safety_case_review',
  }, approvedPolicies);

  assert.equal(enforcement.actorRef, 'moderator-ref-1');
  assert.equal(enforcement.policyVersion, 'v1');
  assert.equal(enforcement.reasonCode, 'HARASSMENT_CONFIRMED');
  assert.equal(enforcement.evidenceReferences[0], 'evidence-ref-1');
});

test('Prompt 2 appeals and audit events retain actor, target, policy, and time references', () => {
  const appeal = createSafetyAppeal({
    appealId: 'appeal-1',
    caseId: 'case-1',
    appellantRef: 'user-ref-2',
    targetRef,
    policyId: 'kernel.harassment',
    policyVersion: 'v1',
    reasonCode: 'DECISION_DISPUTED',
    submittedAt: timestamp,
    evidenceReferences: [],
    accessClassification: 'restricted',
    retentionBasis: 'appeal_review',
  });
  const audit = createSafetyAuditEvent({
    eventId: 'audit-1',
    caseId: 'case-1',
    actorRef: 'moderator-ref-1',
    targetRef,
    policyId: 'kernel.harassment',
    policyVersion: 'v1',
    reasonCode: 'HARASSMENT_CONFIRMED',
    action: 'limit',
    occurredAt: timestamp,
    evidenceReferences: ['evidence-ref-1'],
    accessClassification: 'restricted',
    retentionBasis: 'safety_case_review',
  });

  assert.equal(appeal.appellantRef, 'user-ref-2');
  assert.equal(appeal.policyVersion, 'v1');
  assert.equal(audit.actorRef, 'moderator-ref-1');
  assert.equal(audit.targetRef.id, 'post-1');
  assert.equal(audit.reasonCode, 'HARASSMENT_CONFIRMED');
  assert.equal(audit.occurredAt, timestamp);
});

test('Prompt 2 case reads deny unauthorized evidence and enforce specialist-only access', () => {
  const moderationCase = createModerationCase(caseInput({
    accessClassification: 'specialist_only',
  }));
  const denied = readModerationCase(moderationCase, {
    subjectRef: 'moderator-ref-1',
    roles: ['safety_moderator'],
    assignedCaseIds: ['case-1'],
  });
  const allowed = readModerationCase(moderationCase, {
    subjectRef: 'specialist-ref-1',
    roles: ['child_safety_specialist'],
    assignedCaseIds: ['case-1'],
  });

  assert.equal(denied, null);
  assert.deepEqual(allowed?.evidenceReferences, ['evidence-ref-1']);
  assert.equal(readModerationCase(moderationCase, {
    subjectRef: 'specialist-ref-1',
    roles: ['child_safety_specialist'],
    assignedCaseIds: [],
  }), null);
});

test('Prompt 2 migration persists contract references without storing raw evidence payloads', () => {
  const schema = readFileSync(new URL('../../../packages/database/prisma/schema.prisma', import.meta.url), 'utf8');
  const migration = readFileSync(new URL('../../../packages/database/prisma/migrations/20261216000200_trust_safety_case_contracts/migration.sql', import.meta.url), 'utf8');

  for (const model of ['SafetyReport', 'ModerationCase', 'ModerationDecision', 'SafetyEnforcement', 'SafetyAppeal', 'SafetyAuditEvent']) {
    assert.match(schema, new RegExp(`model ${model} \\{`), `missing Prisma model ${model}`);
    assert.match(migration, new RegExp(`CREATE TABLE "${model}"`), `missing SQL table ${model}`);
  }
  for (const field of ['actorRef', 'targetRef', 'policyVersion', 'reasonCode', 'evidenceReferences', 'accessClassification', 'retentionBasis']) {
    assert.match(schema, new RegExp(`\\b${field}\\b`), `missing Prisma field ${field}`);
    assert.match(migration, new RegExp(`"${field}"`), `missing SQL column ${field}`);
  }
  assert.doesNotMatch(schema, /mediaContent|rawContent|evidenceBlob/i);
  assert.doesNotMatch(migration, /mediaContent|rawContent|evidenceBlob/i);
});

import assert from 'node:assert/strict';
import test from 'node:test';

import { isRestrictedStaffAccessAllowed, redactSensitiveText } from '../src/trust-safety/privacy.ts';

test('Prompt 8 redacts sensitive fixtures from logs and analytics', () => {
  const redacted = redactSensitiveText('Contact jane@example.com or +254712345678 at incident 123456');
  assert.equal(redacted, 'Contact [REDACTED_EMAIL] or [REDACTED_PHONE] at incident [REDACTED_IDENTIFIER]');
});

test('Prompt 8 staff access is purpose limited and case scoped', () => {
  assert.equal(isRestrictedStaffAccessAllowed({
    subjectRef: 'moderator-1',
    role: 'safety_moderator',
    classification: 'restricted',
    purpose: 'safety_review',
    assignedCaseId: 'case-1',
    caseId: 'case-1',
  }), true);
  assert.equal(isRestrictedStaffAccessAllowed({
    subjectRef: 'moderator-1',
    role: 'safety_moderator',
    classification: 'specialist_only',
    purpose: 'safety_review',
    assignedCaseId: 'case-1',
    caseId: 'case-1',
  }), false);
  assert.equal(isRestrictedStaffAccessAllowed({
    subjectRef: 'specialist-1',
    role: 'child_safety_specialist',
    classification: 'specialist_only',
    purpose: 'specialist_escalation',
    assignedCaseId: 'case-1',
    caseId: 'case-2',
  }), false);
});

export type SensitiveFixtureValue = string;

export function redactSensitiveText(value: SensitiveFixtureValue): string {
  return value
    .replace(/[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+/gu, '[REDACTED_EMAIL]')
    .replace(/\+254\d{9}/gu, '[REDACTED_PHONE]')
    .replace(/\b\d{6,}\b/gu, '[REDACTED_IDENTIFIER]');
}

export interface RestrictedStaffAccessInput {
  readonly subjectRef: string;
  readonly role: 'safety_moderator' | 'privacy_officer' | 'security_responder' | 'child_safety_specialist' | 'legal_responder';
  readonly classification: 'internal' | 'restricted' | 'specialist_only';
  readonly purpose: 'safety_review' | 'privacy_review' | 'security_response' | 'specialist_escalation';
  readonly assignedCaseId: string;
  readonly caseId: string;
}

export function isRestrictedStaffAccessAllowed(input: RestrictedStaffAccessInput): boolean {
  if (!input.subjectRef.trim() || !input.assignedCaseId || input.assignedCaseId !== input.caseId) return false;
  if (input.classification === 'specialist_only') {
    return input.role === 'child_safety_specialist' || input.role === 'legal_responder'
      && input.purpose === 'specialist_escalation';
  }
  if (input.classification === 'restricted') {
    return input.role === 'safety_moderator' || input.role === 'privacy_officer' || input.role === 'security_responder';
  }
  return input.role === 'safety_moderator' || input.role === 'privacy_officer' || input.role === 'security_responder'
    || input.role === 'child_safety_specialist' || input.role === 'legal_responder';
}

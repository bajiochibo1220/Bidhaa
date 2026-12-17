export type PolicyStatus = 'approved' | 'draft' | 'unresolved';

export type PolicyCategory =
  | 'content'
  | 'account-abuse'
  | 'child-safety'
  | 'privacy'
  | 'harassment'
  | 'fraud'
  | 'impersonation'
  | 'sensitive-domains'
  | 'enforcement'
  | 'appeals'
  | 'evidence-retention';

export interface SafetyPolicy {
  readonly category: PolicyCategory;
  readonly owner: string;
  readonly domains: readonly string[];
  readonly status: PolicyStatus;
  readonly effectiveDate: string | null;
  readonly reviewCadence: 'monthly' | 'quarterly' | 'annual';
  readonly escalationPath: string;
}

const POLICIES: readonly SafetyPolicy[] = Object.freeze([
  { category: 'content', owner: 'Trust and Safety', domains: ['all'], status: 'draft', effectiveDate: null, reviewCadence: 'quarterly', escalationPath: 'trust-safety-lead -> specialist-review' },
  { category: 'account-abuse', owner: 'Trust and Safety', domains: ['all'], status: 'draft', effectiveDate: null, reviewCadence: 'monthly', escalationPath: 'trust-safety-lead -> security-on-call' },
  { category: 'child-safety', owner: 'Safeguarding Lead', domains: ['all'], status: 'unresolved', effectiveDate: null, reviewCadence: 'monthly', escalationPath: 'safeguarding-lead -> approved-specialist-channel' },
  { category: 'privacy', owner: 'Data Protection Lead', domains: ['all'], status: 'unresolved', effectiveDate: null, reviewCadence: 'quarterly', escalationPath: 'privacy-lead -> legal-review' },
  { category: 'harassment', owner: 'Trust and Safety', domains: ['all'], status: 'draft', effectiveDate: null, reviewCadence: 'monthly', escalationPath: 'moderation-lead -> trust-safety-lead' },
  { category: 'fraud', owner: 'Fraud Operations', domains: ['marketplace', 'fintech', 'betting'], status: 'draft', effectiveDate: null, reviewCadence: 'monthly', escalationPath: 'fraud-on-call -> security-and-compliance' },
  { category: 'impersonation', owner: 'Verification Operations', domains: ['all'], status: 'draft', effectiveDate: null, reviewCadence: 'monthly', escalationPath: 'verification-lead -> trust-safety-lead' },
  { category: 'sensitive-domains', owner: 'Compliance Lead', domains: ['health', 'finance', 'betting', 'government'], status: 'unresolved', effectiveDate: null, reviewCadence: 'monthly', escalationPath: 'compliance-lead -> legal-and-domain-specialist' },
  { category: 'enforcement', owner: 'Trust and Safety', domains: ['all'], status: 'draft', effectiveDate: null, reviewCadence: 'monthly', escalationPath: 'moderation-lead -> appeal-review' },
  { category: 'appeals', owner: 'Trust and Safety', domains: ['all'], status: 'draft', effectiveDate: null, reviewCadence: 'monthly', escalationPath: 'appeal-reviewer -> trust-safety-lead' },
  { category: 'evidence-retention', owner: 'Data Governance', domains: ['all'], status: 'unresolved', effectiveDate: null, reviewCadence: 'quarterly', escalationPath: 'data-governance -> privacy-legal-review' },
]);

export function listSafetyPolicies(): readonly SafetyPolicy[] {
  return POLICIES;
}

export function getSafetyPolicy(category: PolicyCategory): SafetyPolicy | undefined {
  return POLICIES.find((policy) => policy.category === category);
}

export function requirePolicyVersion(category: PolicyCategory, reason: string): { policyVersion: string; reason: string } {
  const policy = getSafetyPolicy(category);
  if (!policy) {
    throw new TypeError(`Unknown safety policy category: ${category}`);
  }
  if (!reason.trim()) {
    throw new TypeError('A reason is required for a safety action');
  }
  if (policy.status !== 'approved') {
    throw new Error(`Safety action blocked: policy ${category} is ${policy.status}`);
  }
  return { policyVersion: `${category}-v1`, reason };
}

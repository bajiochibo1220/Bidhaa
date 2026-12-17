export type TrustSafetyPolicyCategory =
  | 'content'
  | 'account_abuse'
  | 'child_safety'
  | 'privacy'
  | 'harassment'
  | 'fraud'
  | 'impersonation'
  | 'sensitive_domains'
  | 'enforcement'
  | 'appeals'
  | 'evidence_retention';

export type TrustSafetyPolicyStatus = 'draft' | 'approved' | 'unresolved';

export interface TrustSafetyPolicy {
  category: TrustSafetyPolicyCategory;
  policyId: string;
  policyVersion: string | null;
  owner: string;
  applicability: 'kernel' | 'domain' | 'cross_platform';
  effectiveDate: string | null;
  reviewCadence: 'monthly' | 'quarterly' | 'semiannual' | 'annual';
  escalationPath: string;
  status: TrustSafetyPolicyStatus;
  unresolvedReason?: string;
}

export interface EnforcementRequest {
  policyId: string;
  policyVersion?: string | null;
  reasonCode?: string | null;
}

export class TrustSafetyPolicyRegistry {
  private readonly policies = new Map<string, TrustSafetyPolicy>();

  constructor(policies: readonly TrustSafetyPolicy[]) {
    for (const policy of policies) {
      if (this.policies.has(policy.policyId)) {
        throw new Error(`Duplicate policy id: ${policy.policyId}`);
      }
      this.policies.set(policy.policyId, policy);
    }
  }

  get(policyId: string): TrustSafetyPolicy | undefined {
    return this.policies.get(policyId);
  }

  list(): readonly TrustSafetyPolicy[] {
    return [...this.policies.values()];
  }

  assertEnforcementAllowed(request: EnforcementRequest): void {
    if (!request.policyVersion || !request.reasonCode) {
      throw new Error('Enforcement requires an approved policy version and reason code');
    }

    const policy = this.policies.get(request.policyId);
    if (!policy || policy.status !== 'approved' || policy.policyVersion !== request.policyVersion) {
      throw new Error('Enforcement policy is missing, unresolved, or has the wrong version');
    }
  }
}

export const PLATFORM_TRUST_SAFETY_POLICIES: readonly TrustSafetyPolicy[] = [
  { category: 'content', policyId: 'kernel.content', policyVersion: null, owner: 'Trust & Safety Lead', applicability: 'kernel', effectiveDate: null, reviewCadence: 'quarterly', escalationPath: 'Trust & Safety Lead -> Safety Director', status: 'unresolved', unresolvedReason: 'Approved content thresholds are not configured' },
  { category: 'account_abuse', policyId: 'kernel.account-abuse', policyVersion: null, owner: 'Security Lead', applicability: 'cross_platform', effectiveDate: null, reviewCadence: 'quarterly', escalationPath: 'Security Lead -> Incident Commander', status: 'unresolved', unresolvedReason: 'Approved abuse thresholds are not configured' },
  { category: 'child_safety', policyId: 'kernel.child-safety', policyVersion: null, owner: 'Child Safety Specialist', applicability: 'cross_platform', effectiveDate: null, reviewCadence: 'monthly', escalationPath: 'Child Safety Specialist -> Approved legal/specialist responder', status: 'unresolved', unresolvedReason: 'Approved specialist procedure and responder are not configured' },
  { category: 'privacy', policyId: 'kernel.privacy', policyVersion: null, owner: 'Privacy Lead', applicability: 'cross_platform', effectiveDate: null, reviewCadence: 'quarterly', escalationPath: 'Privacy Lead -> DPO/Incident Commander', status: 'unresolved', unresolvedReason: 'Jurisdiction-specific retention and approval details are unresolved' },
  { category: 'harassment', policyId: 'kernel.harassment', policyVersion: null, owner: 'Trust & Safety Lead', applicability: 'cross_platform', effectiveDate: null, reviewCadence: 'quarterly', escalationPath: 'Trust & Safety Lead -> Safety Director', status: 'unresolved', unresolvedReason: 'Approved harassment policy is not configured' },
  { category: 'fraud', policyId: 'kernel.fraud', policyVersion: null, owner: 'Fraud Lead', applicability: 'cross_platform', effectiveDate: null, reviewCadence: 'monthly', escalationPath: 'Fraud Lead -> Incident Commander', status: 'unresolved', unresolvedReason: 'Approved fraud thresholds are not configured' },
  { category: 'impersonation', policyId: 'kernel.impersonation', policyVersion: null, owner: 'Trust & Safety Lead', applicability: 'kernel', effectiveDate: null, reviewCadence: 'quarterly', escalationPath: 'Trust & Safety Lead -> Identity Lead', status: 'unresolved', unresolvedReason: 'Approved impersonation verification rules are not configured' },
  { category: 'sensitive_domains', policyId: 'kernel.sensitive-domains', policyVersion: null, owner: 'Domain Governance Lead', applicability: 'cross_platform', effectiveDate: null, reviewCadence: 'quarterly', escalationPath: 'Domain Governance Lead -> Legal/Compliance Lead', status: 'unresolved', unresolvedReason: 'Domain and jurisdiction-specific rules are unresolved' },
  { category: 'enforcement', policyId: 'kernel.enforcement', policyVersion: null, owner: 'Trust & Safety Lead', applicability: 'kernel', effectiveDate: null, reviewCadence: 'quarterly', escalationPath: 'Trust & Safety Lead -> Safety Director', status: 'unresolved', unresolvedReason: 'Approved enforcement matrix is not configured' },
  { category: 'appeals', policyId: 'kernel.appeals', policyVersion: null, owner: 'Appeals Lead', applicability: 'kernel', effectiveDate: null, reviewCadence: 'quarterly', escalationPath: 'Appeals Lead -> Safety Director', status: 'unresolved', unresolvedReason: 'Appeal service levels and reviewer authority are unresolved' },
  { category: 'evidence_retention', policyId: 'kernel.evidence-retention', policyVersion: null, owner: 'Privacy Lead', applicability: 'cross_platform', effectiveDate: null, reviewCadence: 'quarterly', escalationPath: 'Privacy Lead -> Records Lead', status: 'unresolved', unresolvedReason: 'Approved retention periods and deletion hooks are unresolved' },
];

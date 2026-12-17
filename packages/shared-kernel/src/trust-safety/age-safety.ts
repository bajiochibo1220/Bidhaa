export type AgeAssuranceStatus = 'unavailable' | 'pending' | 'verified_minor' | 'verified_adult';
export type AgeAssuranceSource = 'approved_service' | 'self_reported' | 'unavailable';
export type AgeRestrictedFeature = 'gambling' | 'targeted_advertising';

export interface AgeAssuranceEvidence {
  readonly status: AgeAssuranceStatus;
  readonly source: AgeAssuranceSource;
}

export interface RestrictedFeatureEligibility {
  readonly jurisdictionEligible: boolean;
  readonly purposeConsent: boolean;
}

export type RestrictedFeatureDecision =
  | Readonly<{ allowed: true }>
  | Readonly<{ allowed: false; reason: 'age_assurance_unavailable' | 'minor' | 'eligibility_required' | 'consent_required' }>;

export function evaluateAgeRestrictedFeature(
  evidence: AgeAssuranceEvidence,
  feature: AgeRestrictedFeature,
  eligibility: RestrictedFeatureEligibility,
): RestrictedFeatureDecision {
  if (evidence.source !== 'approved_service'
    || evidence.status === 'unavailable'
    || evidence.status === 'pending'
    || evidence.status === 'verified_adult' && evidence.source !== 'approved_service') {
    return Object.freeze({ allowed: false, reason: 'age_assurance_unavailable' });
  }
  if (evidence.status === 'verified_minor') return Object.freeze({ allowed: false, reason: 'minor' });
  if (feature === 'gambling' && !eligibility.jurisdictionEligible) {
    return Object.freeze({ allowed: false, reason: 'eligibility_required' });
  }
  if (feature === 'targeted_advertising' && !eligibility.purposeConsent) {
    return Object.freeze({ allowed: false, reason: 'consent_required' });
  }
  return Object.freeze({ allowed: true });
}

export function canSendUnsolicitedAdultContact(input: {
  readonly sender: AgeAssuranceEvidence;
  readonly recipient: AgeAssuranceEvidence;
  readonly recipientOptedIn: boolean;
}): boolean {
  return input.sender.source === 'approved_service'
    && input.sender.status === 'verified_adult'
    && input.recipient.source === 'approved_service'
    && input.recipient.status === 'verified_adult'
    && input.recipientOptedIn;
}

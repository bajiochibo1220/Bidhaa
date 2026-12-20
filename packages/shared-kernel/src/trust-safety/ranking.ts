export type SafetyRankingState = 'active' | 'held_for_review';

export interface SafetyRankingInput {
  readonly state: SafetyRankingState;
  readonly repeatAbuse: boolean;
  readonly childProfile: boolean;
  readonly sensitiveCategory?: 'politics' | 'health' | 'finance' | 'gambling';
  readonly restrictedPersona: boolean;
  readonly paidPlacement: boolean;
  readonly userSensitiveContentPreference: 'hide' | 'warn' | 'show';
}

export interface SafetyRankingDecision {
  readonly included: boolean;
  readonly distribution: 'normal' | 'reduced' | 'excluded';
  readonly label: 'none' | 'sponsored';
  readonly reason: 'allowed' | 'held_for_review' | 'repeat_abuse' | 'restricted_persona' | 'child_sensitive_category';
}

export function evaluateSafetyRanking(input: SafetyRankingInput): SafetyRankingDecision {
  if (input.restrictedPersona) {
    return Object.freeze({ included: false, distribution: 'excluded', label: input.paidPlacement ? 'sponsored' : 'none', reason: 'restricted_persona' });
  }
  if (input.childProfile && (input.sensitiveCategory === 'gambling' || input.paidPlacement)) {
    return Object.freeze({ included: false, distribution: 'excluded', label: 'sponsored', reason: 'child_sensitive_category' });
  }
  if (input.state === 'held_for_review') {
    return Object.freeze({ included: false, distribution: 'reduced', label: input.paidPlacement ? 'sponsored' : 'none', reason: 'held_for_review' });
  }
  if (input.repeatAbuse) {
    return Object.freeze({ included: true, distribution: 'reduced', label: input.paidPlacement ? 'sponsored' : 'none', reason: 'repeat_abuse' });
  }
  if (input.userSensitiveContentPreference === 'hide' && input.sensitiveCategory) {
    return Object.freeze({ included: false, distribution: 'excluded', label: input.paidPlacement ? 'sponsored' : 'none', reason: 'allowed' });
  }
  return Object.freeze({ included: true, distribution: 'normal', label: input.paidPlacement ? 'sponsored' : 'none', reason: 'allowed' });
}

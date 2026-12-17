export interface RecommendationPreferences {
  readonly consent: boolean;
  readonly more: readonly string[];
  readonly less: readonly string[];
}

export interface RecommendationCandidate {
  readonly entityId: string;
  readonly category: string;
  readonly location?: string;
  readonly freshnessScore: number;
  readonly qualityScore: number;
  readonly engagementProbability?: number;
  readonly interestMatch?: number;
  readonly categoryAffinity?: number;
  readonly locationRelevance?: number;
  readonly businessRating?: number;
  readonly followed?: boolean;
  readonly diversity?: number;
  readonly calmness?: number;
  readonly typicalActiveTime?: RecommendationTimeOfDay;
}

export type RecommendationAction = 'like' | 'comment' | 'share' | 'save' | 'click';
export type RecommendationTimeOfDay = 'morning' | 'afternoon' | 'evening' | 'night';

export interface RecommendationActivity {
  readonly action: RecommendationAction;
  readonly category: string;
  readonly location?: string;
  readonly occurredAt: string;
}

export interface RecommendationBehaviorSummary {
  readonly categoryCounts: Readonly<Record<string, number>>;
  readonly locationCounts: Readonly<Record<string, number>>;
  readonly timeOfDayCounts: Readonly<Record<RecommendationTimeOfDay, number>>;
}

export type RecommendationKind = 'feed' | 'businesses' | 'products';

export interface RecommendationResult {
  readonly candidate: RecommendationCandidate;
  readonly score: number;
  readonly reasons: readonly string[];
  readonly personalized: boolean;
}

export const RECOMMENDATION_SIGNALS = Object.freeze([
  'engagement-probability',
  'interest-match',
  'category-affinity',
  'location-relevance',
  'freshness',
  'quality',
  'business-rating',
  'follow-graph',
  'diversity',
  'calmness',
] as const);

export const RECOMMENDATION_ROUTE_CONTRACTS = Object.freeze([
  Object.freeze({ method: 'GET', path: '/api/recommendations/feed', runtime: 'present-in-memory' }),
  Object.freeze({ method: 'GET', path: '/api/recommendations/businesses', runtime: 'present-in-memory' }),
  Object.freeze({ method: 'GET', path: '/api/recommendations/products', runtime: 'present-in-memory' }),
  Object.freeze({ method: 'GET', path: '/api/recommendations/similar/:entityType/:entityId', runtime: 'present-in-memory' }),
]);

export const RECOMMENDATION_HOOK_CONTRACTS = Object.freeze({ useRecommendations: 'type', useResetRecommendations: 'none' });

export function getRecommendationKpiTargets() {
  return Object.freeze({
    relevance: '>=40% target',
    diversity: '>=3 categories target',
    freshness: '>=30% within 24h target',
    response: '<=300ms target',
    measurements: 'live telemetry unresolved',
  });
}

function normalizedSignal(value: number | undefined, defaultValue = 0): number {
  if (value === undefined) return defaultValue;
  if (!Number.isFinite(value)) throw new TypeError('Recommendation signals must be finite numbers');
  const scaled = value > 1 ? value / 10 : value;
  return Math.max(0, Math.min(1, scaled));
}

export class SharedRecommendationEngine {
  private readonly preferences = new Map<string, RecommendationPreferences>();
  private readonly behavior = new Map<string, RecommendationActivity[]>();

  setPreferences(userId: string, preferences: RecommendationPreferences): void {
    if (!userId.trim()) throw new TypeError('Recommendation user is required');
    this.preferences.set(userId, Object.freeze({ consent: preferences.consent, more: Object.freeze([...preferences.more]), less: Object.freeze([...preferences.less]) }));
    if (!preferences.consent) this.behavior.delete(userId);
  }

  resetPreferences(userId: string): void {
    if (!userId.trim()) throw new TypeError('Recommendation user is required');
    this.preferences.set(userId, Object.freeze({ consent: false, more: Object.freeze([]), less: Object.freeze([]) }));
    this.behavior.delete(userId);
  }

  getPreferences(userId: string): RecommendationPreferences {
    if (!userId.trim()) throw new TypeError('Recommendation user is required');
    return this.preferences.get(userId) ?? Object.freeze({ consent: false, more: Object.freeze([]), less: Object.freeze([]) });
  }

  setMore(userId: string, category: string): RecommendationPreferences {
    if (!category.trim()) throw new TypeError('Recommendation category is required');
    const current = this.getPreferences(userId);
    this.setPreferences(userId, { ...current, more: [...new Set([...current.more, category])], less: current.less.filter((item) => item !== category) });
    return this.getPreferences(userId);
  }

  setLess(userId: string, category: string): RecommendationPreferences {
    if (!category.trim()) throw new TypeError('Recommendation category is required');
    const current = this.getPreferences(userId);
    this.setPreferences(userId, { ...current, less: [...new Set([...current.less, category])], more: current.more.filter((item) => item !== category) });
    return this.getPreferences(userId);
  }

  recordActivity(userId: string, activity: RecommendationActivity): boolean {
    if (!userId.trim() || !activity.category.trim() || !Number.isFinite(Date.parse(activity.occurredAt))) {
      throw new TypeError('Recommendation activity user, category and valid timestamp are required');
    }
    if (!['like', 'comment', 'share', 'save', 'click'].includes(activity.action)) throw new TypeError('Unsupported recommendation activity');
    if (!this.getPreferences(userId).consent) return false;
    const current = this.behavior.get(userId) ?? [];
    this.behavior.set(userId, [...current, Object.freeze({ ...activity })].slice(-5000));
    return true;
  }

  getBehaviorSummary(userId: string): RecommendationBehaviorSummary | undefined {
    if (!userId.trim()) throw new TypeError('Recommendation user is required');
    const activities = this.behavior.get(userId);
    if (!activities?.length || !this.getPreferences(userId).consent) return undefined;
    const categoryCounts: Record<string, number> = {};
    const locationCounts: Record<string, number> = {};
    const timeOfDayCounts: Record<RecommendationTimeOfDay, number> = { morning: 0, afternoon: 0, evening: 0, night: 0 };
    for (const activity of activities) {
      categoryCounts[activity.category] = (categoryCounts[activity.category] ?? 0) + 1;
      if (activity.location) locationCounts[activity.location] = (locationCounts[activity.location] ?? 0) + 1;
      const hour = new Date(activity.occurredAt).getUTCHours();
      const timeOfDay: RecommendationTimeOfDay = hour < 6 ? 'night' : hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'evening';
      timeOfDayCounts[timeOfDay] += 1;
    }
    return Object.freeze({ categoryCounts: Object.freeze(categoryCounts), locationCounts: Object.freeze(locationCounts), timeOfDayCounts: Object.freeze(timeOfDayCounts) });
  }

  whyThis(userId: string, result: RecommendationResult): readonly string[] {
    if (!userId.trim()) throw new TypeError('Recommendation user is required');
    if (!this.getPreferences(userId).consent && result.personalized) return Object.freeze(['Not personalized']);
    return result.reasons;
  }

  resetHistory(userId: string): void {
    this.resetPreferences(userId);
  }

  optOut(userId: string): RecommendationPreferences {
    this.resetPreferences(userId);
    return this.getPreferences(userId);
  }

  rank(userId: string, candidates: readonly RecommendationCandidate[], fallbackLocation?: string): readonly RecommendationCandidate[] {
    return Object.freeze(this.recommend(userId, 'feed', candidates, fallbackLocation).map((result) => result.candidate));
  }

  recommend(userId: string, kind: RecommendationKind, candidates: readonly RecommendationCandidate[], fallbackLocation?: string): readonly RecommendationResult[] {
    if (!userId.trim()) throw new TypeError('Recommendation user is required');
    if (!['feed', 'businesses', 'products'].includes(kind)) throw new TypeError('Invalid recommendation kind');
    for (const candidate of candidates) {
      if (!candidate.entityId.trim() || !candidate.category.trim()) throw new TypeError('Recommendation candidate entity and category are required');
      normalizedSignal(candidate.freshnessScore);
      normalizedSignal(candidate.qualityScore);
    }
    const preference = this.preferences.get(userId) ?? { consent: false, more: [], less: [] };
    const personalized = preference.consent;
    const behavior = personalized ? this.getBehaviorSummary(userId) : undefined;
    const ranked = candidates
      .filter((candidate) => !preference.less.includes(candidate.category))
      .filter((candidate) => personalized || !fallbackLocation || candidate.location === fallbackLocation)
      .map((candidate, index) => {
        const values = [
          normalizedSignal(candidate.engagementProbability, 0.5),
          normalizedSignal(candidate.interestMatch, behavior?.categoryCounts[candidate.category] ? Math.min((behavior.categoryCounts[candidate.category] ?? 0) / 5, 1) : 0.5),
          normalizedSignal(candidate.categoryAffinity, behavior?.categoryCounts[candidate.category] ? Math.min((behavior.categoryCounts[candidate.category] ?? 0) / 5, 1) : 0.5),
          normalizedSignal(candidate.locationRelevance, behavior?.locationCounts[candidate.location ?? ''] ? 1 : candidate.location === fallbackLocation ? 1 : 0.5),
          normalizedSignal(candidate.freshnessScore),
          normalizedSignal(candidate.qualityScore),
          normalizedSignal(candidate.businessRating === undefined ? 0.5 : candidate.businessRating / 5),
          candidate.followed ? 1 : 0,
          normalizedSignal(candidate.diversity, 0.5),
          normalizedSignal(candidate.calmness, 1),
        ];
        const score = values.reduce((total, value) => total + value, 0) * 10
          + (personalized && preference.more.includes(candidate.category) ? 5 : 0);
        const reasons = RECOMMENDATION_SIGNALS.filter((_signal, signalIndex) => (values[signalIndex] ?? 0) >= 0.75)
          .map((signal) => {
            const label = signal.replaceAll('-', ' ');
            return label.charAt(0).toUpperCase() + label.slice(1);
          });
        if (personalized && preference.more.includes(candidate.category)) reasons.push(`More of ${candidate.category}`);
        if (behavior?.categoryCounts[candidate.category]) reasons.push('Based on your activity');
        if (behavior?.locationCounts[candidate.location ?? '']) reasons.push('Location preference');
        if (!personalized) reasons.push('Not personalized');
        const calmness = values[9] ?? 1;
        if (calmness >= 0.75) reasons.push('Calm ranking preference');
        if (calmness < 0.5) reasons.push('Reduced for calmness');
        return { candidate, score, reasons: Object.freeze([...new Set(reasons)]), personalized, index };
      })
      .sort((left, right) => right.score - left.score || left.index - right.index);

    const diverse: typeof ranked = [];
    const remaining = [...ranked];
    while (remaining.length > 0) {
      const previousCategory = diverse.at(-1)?.candidate.category;
      const nextIndex = previousCategory && remaining.length > 1
        ? remaining.findIndex((item) => item.candidate.category !== previousCategory)
        : 0;
      const [next] = remaining.splice(nextIndex < 0 ? 0 : nextIndex, 1);
      if (next) diverse.push(next);
    }

    return Object.freeze(diverse.map(({ index: _index, ...result }) => Object.freeze(result)));
  }
}

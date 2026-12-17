import { SharedRecommendationEngine, type RecommendationCandidate, type RecommendationKind } from '../../../../../packages/shared-kernel/src/recommendation/index';

type RuntimeGlobal = typeof globalThis & {
  bidhaaLinkRecommendationEngine?: SharedRecommendationEngine;
};

const runtime = globalThis as RuntimeGlobal;
runtime.bidhaaLinkRecommendationEngine ??= new SharedRecommendationEngine();
export const recommendationEngine = runtime.bidhaaLinkRecommendationEngine;

export function recommendationJson(value: unknown, status = 200): Response {
  return Response.json(value, { status });
}

export function authenticate(request: Request): { readonly userId: string } | null {
  const userId = request.headers.get('x-bidhaalink-user-id')?.trim();
  return userId ? Object.freeze({ userId }) : null;
}

export function candidates(): readonly RecommendationCandidate[] {
  return Object.freeze([
    { entityId: 'aga-khan-hospital', category: 'health', location: 'Nairobi', freshnessScore: 0.8, qualityScore: 0.9, engagementProbability: 0.6, interestMatch: 0.7, categoryAffinity: 0.8, locationRelevance: 0.9, businessRating: 4.8, followed: true, diversity: 0.8, calmness: 1 },
    { entityId: 'uon-cs-course', category: 'education', location: 'Nairobi', freshnessScore: 0.9, qualityScore: 0.9, engagementProbability: 0.7, interestMatch: 0.8, categoryAffinity: 0.8, locationRelevance: 0.9, businessRating: 4.7, followed: false, diversity: 0.7, calmness: 1 },
    { entityId: 'techhub-laptop', category: 'retail', location: 'Nairobi', freshnessScore: 0.7, qualityScore: 0.8, engagementProbability: 0.6, interestMatch: 0.7, categoryAffinity: 0.7, locationRelevance: 0.9, businessRating: 4.6, followed: false, diversity: 0.7, calmness: 1 },
    { entityId: 'maize-market', category: 'agriculture', location: 'Nairobi', freshnessScore: 0.6, qualityScore: 0.8, engagementProbability: 0.5, interestMatch: 0.5, categoryAffinity: 0.6, locationRelevance: 0.8, businessRating: 4.5, followed: false, diversity: 0.8, calmness: 1 },
  ]);
}

export function recommend(request: Request, kind: RecommendationKind): Response {
  const user = authenticate(request);
  if (!user) return recommendationJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  const location = request.headers.get('x-bidhaalink-location')?.trim() || 'Nairobi';
  const results = recommendationEngine.recommend(user.userId, kind, candidates(), location);
  return recommendationJson({ recommendations: results, personalized: results[0]?.personalized ?? false });
}

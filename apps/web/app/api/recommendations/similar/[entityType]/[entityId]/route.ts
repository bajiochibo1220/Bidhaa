import { authenticate, candidates, recommendationEngine, recommendationJson } from '../../../_runtime';

export function GET(request: Request, context: { params: Promise<{ entityType: string; entityId: string }> }): Promise<Response> {
  const user = authenticate(request);
  if (!user) return Promise.resolve(recommendationJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401));
  return context.params.then((params) => {
    if (!params.entityType.trim() || !params.entityId.trim()) return recommendationJson({ error: 'entityType and entityId are required', code: 'VALIDATION' }, 400);
    const source = candidates().find((candidate) => candidate.entityId === params.entityId);
    if (!source) return recommendationJson({ error: 'Similar entity was not found', code: 'NOT_FOUND' }, 404);
    const similar = candidates().filter((candidate) => candidate.entityId !== source.entityId && candidate.category === source.category);
    const results = recommendationEngine.recommend(user.userId, 'feed', similar.length ? similar : candidates().filter((candidate) => candidate.entityId !== source.entityId), 'Nairobi');
    return recommendationJson({ entityType: params.entityType, entityId: params.entityId, recommendations: results });
  });
}

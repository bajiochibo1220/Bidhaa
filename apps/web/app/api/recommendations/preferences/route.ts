import { authenticate, recommendationEngine, recommendationJson } from '../_runtime';

export async function POST(request: Request): Promise<Response> {
  const user = authenticate(request);
  if (!user) return recommendationJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  let body: { action?: unknown; category?: unknown; consent?: unknown };
  try {
    body = await request.json();
  } catch {
    return recommendationJson({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, 400);
  }
  try {
    if (body.action === 'consent') {
      recommendationEngine.setPreferences(user.userId, { consent: body.consent === true, more: [], less: [] });
    } else if (body.action === 'more' && typeof body.category === 'string') {
      recommendationEngine.setMore(user.userId, body.category);
    } else if (body.action === 'less' && typeof body.category === 'string') {
      recommendationEngine.setLess(user.userId, body.category);
    } else if (body.action === 'reset') {
      recommendationEngine.resetHistory(user.userId);
    } else if (body.action === 'opt-out') {
      recommendationEngine.optOut(user.userId);
    } else {
      return recommendationJson({ error: 'Recommendation preference action is invalid', code: 'VALIDATION' }, 400);
    }
    return recommendationJson({ preferences: recommendationEngine.getPreferences(user.userId), event: 'recommendations.preferences.updated' });
  } catch (error) {
    return recommendationJson({ error: error instanceof Error ? error.message : 'Recommendation preferences failed', code: 'VALIDATION' }, 400);
  }
}

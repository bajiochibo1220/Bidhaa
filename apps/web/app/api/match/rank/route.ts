import { authenticateMatchRequest, matchJson, matchingEngine } from '../_runtime';

export async function POST(request: Request): Promise<Response> {
  const user = authenticateMatchRequest(request);
  if (!user) return matchJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  let body: { matches?: unknown };
  try {
    body = await request.json();
  } catch {
    return matchJson({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, 400);
  }
  if (!Array.isArray(body.matches)) return matchJson({ error: 'matches must be an array', code: 'VALIDATION' }, 400);
  try {
    const ranked = matchingEngine.rank(body.matches as Parameters<typeof matchingEngine.rank>[0]);
    return matchJson({ matches: ranked, event: 'match.found' });
  } catch (error) {
    return matchJson({ error: error instanceof Error ? error.message : 'Invalid rank input', code: 'VALIDATION' }, 400);
  }
}

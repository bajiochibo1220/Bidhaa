import { authenticateMatchRequest, matchJson, matchingEngine } from '../_runtime';

export async function POST(request: Request): Promise<Response> {
  const user = authenticateMatchRequest(request);
  if (!user) return matchJson({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  let body: { text?: unknown };
  try {
    body = await request.json();
  } catch {
    return matchJson({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, 400);
  }
  if (typeof body.text !== 'string') return matchJson({ error: 'text must be a string', code: 'VALIDATION' }, 400);
  try {
    return matchJson({ extracted: matchingEngine.extract(body.text), event: 'match.extracted' });
  } catch (error) {
    return matchJson({ error: error instanceof Error ? error.message : 'Invalid matching text', code: 'VALIDATION' }, 400);
  }
}

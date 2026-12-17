import {
  SharedAnchorStore,
  type AnchorRequirement,
  type SharedAnchor,
} from '../../../../../packages/shared-kernel/src/anchor/index';

type RuntimeGlobal = typeof globalThis & {
  bidhaaLinkAnchorStore?: SharedAnchorStore;
};

const runtime = globalThis as RuntimeGlobal;
runtime.bidhaaLinkAnchorStore ??= new SharedAnchorStore();
const anchorStore = runtime.bidhaaLinkAnchorStore;

function authenticate(request: Request): { readonly userId: string; readonly role: 'public' | 'admin' | 'provider' } | null {
  const userId = request.headers.get('x-bidhaalink-user-id')?.trim();
  const role = request.headers.get('x-bidhaalink-role')?.trim();
  if (!userId || (role !== 'public' && role !== 'admin' && role !== 'provider')) return null;
  return Object.freeze({ userId, role });
}

function json(value: unknown, status = 200): Response {
  return Response.json(value, { status });
}

export function GET(request: Request): Response {
  const user = authenticate(request);
  if (!user) return json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  const anchor = anchorStore.getAnchorByUser(user.userId);
  return json({ anchor: anchor ?? null });
}

export async function POST(request: Request): Promise<Response> {
  const user = authenticate(request);
  if (!user) return json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  let body: {
    anchorId?: unknown;
    sourceType?: unknown;
    sourceId?: unknown;
    sourceTitle?: unknown;
    context?: unknown;
    requirements?: unknown;
    expiresAt?: unknown;
  };
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, 400);
  }
  if (typeof body.anchorId !== 'string' || typeof body.sourceType !== 'string' || typeof body.sourceId !== 'string' || typeof body.sourceTitle !== 'string') {
    return json({ error: 'anchorId, sourceType, sourceId and sourceTitle are required', code: 'VALIDATION' }, 400);
  }
  if (typeof body.context !== 'object' || body.context === null || Array.isArray(body.context)) {
    return json({ error: 'context must be an object', code: 'VALIDATION' }, 400);
  }
  if (!Array.isArray(body.requirements)) {
    return json({ error: 'requirements must be an array', code: 'VALIDATION' }, 400);
  }
  try {
    const anchor = anchorStore.setAnchor({
      anchorId: body.anchorId,
      userId: user.userId,
      sourceType: body.sourceType,
      sourceId: body.sourceId,
      sourceTitle: body.sourceTitle,
      context: body.context as Record<string, unknown>,
      requirements: body.requirements as readonly AnchorRequirement[],
      ...(typeof body.expiresAt === 'string' ? { expiresAt: body.expiresAt } : {}),
    }, user.userId);
    return json({ anchor }, 201);
  } catch (error) {
    return json({ error: error instanceof Error ? error.message : 'Anchor could not be created', code: 'VALIDATION' }, 400);
  }
}

export async function PATCH(request: Request): Promise<Response> {
  const user = authenticate(request);
  if (!user) return json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  let body: {
    anchorId?: unknown;
    sourceTitle?: unknown;
    context?: unknown;
    requirements?: unknown;
    quotes?: unknown;
    explorationHistory?: unknown;
    expiresAt?: unknown;
  };
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, 400);
  }
  if (typeof body.anchorId !== 'string') return json({ error: 'anchorId is required', code: 'VALIDATION' }, 400);
  try {
    const anchor = anchorStore.updateAnchor(body.anchorId, user.userId, {
      ...(typeof body.sourceTitle === 'string' ? { sourceTitle: body.sourceTitle } : {}),
      ...(typeof body.context === 'object' && body.context !== null && !Array.isArray(body.context) ? { context: body.context as Record<string, unknown> } : {}),
      ...(Array.isArray(body.requirements) ? { requirements: body.requirements as readonly AnchorRequirement[] } : {}),
      ...(Array.isArray(body.quotes) ? { quotes: body.quotes as readonly string[] } : {}),
      ...(Array.isArray(body.explorationHistory) ? { explorationHistory: body.explorationHistory as readonly string[] } : {}),
      ...(typeof body.expiresAt === 'string' ? { expiresAt: body.expiresAt } : {}),
    });
    return json({ anchor });
  } catch (error) {
    return json({ error: error instanceof Error ? error.message : 'Anchor is missing or unauthorized', code: 'FORBIDDEN' }, 403);
  }
}

export async function DELETE(request: Request): Promise<Response> {
  const user = authenticate(request);
  if (!user) return json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, 401);
  const url = new URL(request.url);
  const anchorId = url.searchParams.get('anchorId');
  const anchor = anchorId ? anchorStore.getAnchor(anchorId, user.userId) : anchorStore.getAnchorByUser(user.userId);
  if (!anchor) return json({ error: 'Anchor is missing or unauthorized', code: 'FORBIDDEN' }, 403);
  anchorStore.clearAnchor(anchor.anchorId, user.userId);
  return json({ deleted: true, anchorId: anchor.anchorId });
}

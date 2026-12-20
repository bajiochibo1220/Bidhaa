import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../_auth';
export async function GET(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  const userId = actor.userId;
  try {
    const database = createDatabaseClient();
    const cart = await database.feedCart.findUnique({ where: { userId }, include: { items: true } });
    return Response.json({ cart: cart ? { id: cart.id, userId: cart.userId, items: cart.items } : { id: null, userId, items: [] } });
  } catch { return Response.json({ error: 'Cart could not be loaded', code: 'FEED_UNAVAILABLE' }, { status: 500 }); }
}

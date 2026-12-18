import { createDatabaseClient } from '@bidhaalink/database';
export async function GET(request: Request): Promise<Response> {
  const userId = request.headers.get('x-bidhaalink-user-id')?.trim();
  if (!userId) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  try {
    const database = createDatabaseClient();
    const cart = await database.feedCart.findUnique({ where: { userId }, include: { items: true } });
    return Response.json({ cart: cart ? { id: cart.id, userId: cart.userId, items: cart.items } : { id: null, userId, items: [] } });
  } catch { return Response.json({ error: 'Cart could not be loaded', code: 'FEED_UNAVAILABLE' }, { status: 500 }); }
}

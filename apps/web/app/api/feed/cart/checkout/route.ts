import { createDatabaseClient } from '@bidhaalink/database';
export async function POST(request: Request): Promise<Response> {
  const userId = request.headers.get('x-bidhaalink-user-id')?.trim();
  if (!userId) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  try {
    const database = createDatabaseClient();
    const cart = await database.feedCart.findUnique({ where: { userId }, include: { items: true } });
    if (!cart || cart.items.length === 0) return Response.json({ error: 'Cart is empty', code: 'VALIDATION' }, { status: 400 });
    return Response.json({
      error: 'Payment provider and checkout confirmation are not configured',
      code: 'CHECKOUT_UNCONFIGURED',
      event: 'feed.cart.checkout.blocked',
      cartId: cart.id,
    }, { status: 503 });
  } catch { return Response.json({ error: 'Checkout could not be evaluated', code: 'FEED_UNAVAILABLE' }, { status: 500 }); }
}

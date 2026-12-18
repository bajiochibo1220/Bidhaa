import { createDatabaseClient } from '@bidhaalink/database';
export async function POST(request: Request): Promise<Response> {
  const userId = request.headers.get('x-bidhaalink-user-id')?.trim();
  if (!userId) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  let body: { itemId?: unknown; title?: unknown; quantity?: unknown; unitPrice?: unknown; businessId?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  if (typeof body.itemId !== 'string' || typeof body.title !== 'string' || typeof body.quantity !== 'number' || body.quantity < 1 || typeof body.unitPrice !== 'number' || body.unitPrice < 0) {
    return Response.json({ error: 'Cart item, title, quantity and price are required', code: 'VALIDATION' }, { status: 400 });
  }
  try {
    const database = createDatabaseClient();
    const cart = await database.feedCart.upsert({ where: { userId }, create: { id: crypto.randomUUID(), userId }, update: {} });
    await database.feedCartItem.upsert({
      where: { cartId_itemId: { cartId: cart.id, itemId: body.itemId } },
      create: { id: crypto.randomUUID(), cartId: cart.id, itemId: body.itemId, title: body.title, quantity: body.quantity, unitPrice: body.unitPrice, ...(typeof body.businessId === 'string' ? { businessId: body.businessId } : {}) },
      update: { quantity: body.quantity },
    });
    return Response.json({ event: 'feed.cart.item.added', itemId: body.itemId }, { status: 201 });
  } catch { return Response.json({ error: 'Cart item could not be added', code: 'FEED_UNAVAILABLE' }, { status: 500 }); }
}

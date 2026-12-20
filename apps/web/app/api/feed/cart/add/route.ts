import { createDatabaseClient } from '@bidhaalink/database';
import { resolveFeedActor } from '../../_auth';
export async function POST(request: Request): Promise<Response> {
  const actor = await resolveFeedActor(request);
  if (!actor) return Response.json({ error: 'Authentication is required', code: 'UNAUTHORIZED' }, { status: 401 });
  const userId = actor.userId;
  let body: { itemId?: unknown; quantity?: unknown };
  try { body = await request.json(); } catch { return Response.json({ error: 'Request body must be valid JSON', code: 'VALIDATION' }, { status: 400 }); }
  if (typeof body.itemId !== 'string' || !Number.isSafeInteger(body.quantity) || Number(body.quantity) < 1 || Number(body.quantity) > 99) {
    return Response.json({ error: 'Choose a product and a quantity from 1 to 99.', code: 'VALIDATION' }, { status: 400 });
  }
  try {
    const database = createDatabaseClient();
    const product = await database.socialFeedPost.findFirst({ where: { id: body.itemId, cardType: 'product', status: 'published', visibility: 'public', isDemo: false, price: { not: null } }, select: { id: true, title: true, body: true, price: true, businessId: true, authorKind: true } });
    if (!product || product.authorKind !== 'business' || product.price === null) return Response.json({ error: 'This product is no longer available.', code: 'NOT_FOUND' }, { status: 404 });
    const cart = await database.feedCart.upsert({ where: { userId }, create: { id: crypto.randomUUID(), userId }, update: {} });
    await database.feedCartItem.upsert({
      where: { cartId_itemId: { cartId: cart.id, itemId: body.itemId } },
      create: { id: crypto.randomUUID(), cartId: cart.id, itemId: product.id, title: product.title ?? product.body.slice(0, 120), quantity: Number(body.quantity), unitPrice: product.price, ...(product.businessId ? { businessId: product.businessId } : {}) },
      update: { quantity: Number(body.quantity), unitPrice: product.price, title: product.title ?? product.body.slice(0, 120) },
    });
    return Response.json({ event: 'feed.cart.item.added', itemId: product.id, currency: 'KES', unitPrice: Number(product.price) }, { status: 201 });
  } catch { return Response.json({ error: 'Cart item could not be added', code: 'FEED_UNAVAILABLE' }, { status: 500 }); }
}

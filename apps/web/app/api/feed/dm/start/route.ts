import { randomUUID } from 'node:crypto';
import { createDatabaseClient } from '@bidhaalink/database';
import { consumeAuthAttempt } from '../../../auth/_runtime';

export async function POST(request: Request): Promise<Response> {
  const userId = request.headers.get('x-bidhaalink-user-id')?.trim();
  const role = request.headers.get('x-bidhaalink-role')?.trim();
  if (!userId || role !== 'public') return Response.json({ error: 'Sign in with a customer account to contact this business.', code: 'UNAUTHORIZED' }, { status: 401 });
  let body: Record<string, unknown>;
  try { const value: unknown = await request.json(); if (typeof value !== 'object' || value === null || Array.isArray(value)) throw new TypeError(); body = value as Record<string, unknown>; }
  catch { return Response.json({ error: 'Choose the listing you want to ask about.', code: 'VALIDATION' }, { status: 400 }); }
  const postId = typeof body.postId === 'string' ? body.postId.trim() : '';
  const messageText = typeof body.message === 'string' ? body.message.trim() : "Hello, I'm interested in this listing.";
  if (!postId || !messageText || messageText.length > 2000) return Response.json({ error: 'Write a short message about this listing.', code: 'VALIDATION' }, { status: 400 });
  try {
    const limit = await consumeAuthAttempt(request, `dm:${userId}`);
    if (!limit.allowed) return Response.json({ error: 'Too many messages. Please try again later.' }, { status: 429, headers: { 'retry-after': String(limit.retryAfterSeconds) } });
    const database = createDatabaseClient();
    const post = await database.socialFeedPost.findFirst({ where: { id: postId, status: 'published', visibility: 'public', isDemo: false, authorKind: 'business', businessId: { not: null } }, select: { id: true, title: true, body: true, category: true, businessId: true, mediaUrl: true, price: true, currency: true } });
    if (!post?.businessId) return Response.json({ error: 'This business listing is no longer available.', code: 'NOT_FOUND' }, { status: 404 });
    const application = await database.businessApplication.findUnique({ where: { id: post.businessId }, select: { ownerAccountId: true, status: true } });
    if (!application || application.status !== 'approved') return Response.json({ error: 'This business is not accepting messages yet.', code: 'NOT_FOUND' }, { status: 404 });
    if (application.ownerAccountId === userId) return Response.json({ error: 'You cannot start a customer conversation with your own business.', code: 'FORBIDDEN' }, { status: 403 });
    const userThreads = await database.inboxThreadParticipant.findMany({ where: { userId }, select: { threadId: true }, take: 500 });
    const candidate = userThreads.length ? await database.inboxThreadParticipant.findFirst({ where: { businessId: post.businessId, threadId: { in: userThreads.map((item) => item.threadId) }, role: 'recipient' }, select: { threadId: true } }) : null;
    const existingThread = candidate ? await database.inboxThread.findFirst({ where: { id: candidate.threadId, category: post.category, status: 'active' }, select: { id: true } }) : null;
    const now = new Date();
    const threadId = existingThread?.id ?? randomUUID();
    const attachment = { kind: 'social-post', postId: post.id, title: post.title ?? post.body.slice(0, 100), category: post.category, ...(post.mediaUrl ? { mediaUrl: post.mediaUrl } : {}), ...(post.price !== null ? { price: Number(post.price), currency: post.currency } : {}) };
    const result = await database.$transaction(async (transaction) => {
      if (!existingThread) {
        await transaction.inboxThread.create({ data: { id: threadId, category: post.category, contextType: 'general', contextId: post.id, subject: post.title ?? post.body.slice(0, 120), status: 'active', createdAt: now, lastMessageAt: now } });
        await transaction.inboxThreadParticipant.createMany({ data: [
          { id: randomUUID(), threadId, userId, role: 'initiator', joinedAt: now },
          { id: randomUUID(), threadId, businessId: post.businessId, role: 'recipient', joinedAt: now },
        ] });
      }
      const message = await transaction.inboxMessage.create({ data: { id: randomUUID(), threadId, senderId: userId, senderType: 'user', content: messageText, attachments: [attachment], contentType: 'text', status: 'sent', createdAt: now } });
      await transaction.inboxThread.update({ where: { id: threadId }, data: { lastMessageAt: now } });
      return { id: message.id, threadId, createdAt: message.createdAt };
    });
    return Response.json({ conversation: result, attachedPost: attachment, event: 'feed.dm.started' }, { status: 201, headers: { 'cache-control': 'no-store' } });
  } catch { return Response.json({ error: 'This business could not be reached right now.', code: 'INBOX_UNAVAILABLE' }, { status: 503 }); }
}

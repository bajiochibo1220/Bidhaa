import test from 'node:test';
import assert from 'node:assert/strict';
import { SharedInboxStore, UnconfiguredInboxChannelAdapter } from '../src/inbox/index.ts';

test('prompt 027 inbox owner isolation and lets-talk context are preserved', async () => {
  const inbox = new SharedInboxStore();
  const thread = inbox.createLetsTalkThread({
    requesterSubjectId: 'person-027',
    businessSubjectId: 'business-027',
    card: { cardId: 'product-027', title: 'Tea Kettle', category: 'retail', reference: 'product/product-027', excerpt: 'KES 3500' },
  }, 'thread-027', '2026-12-14T10:00:00.000Z', 'message-027');

  assert.equal(inbox.getThread(thread.threadId, 'person-027')?.category, 'retail');
  assert.equal(inbox.getThread(thread.threadId, 'unrelated-person'), undefined);
  assert.equal(inbox.listMessages(thread.threadId, 'business-027')[0].content, "Hi, I'm interested in this product/service. Can you tell me more?");

  const provider = new UnconfiguredInboxChannelAdapter();
  assert.deepEqual(await provider.send(inbox.listMessages(thread.threadId, 'person-027')[0]), { status: 'unconfigured' });
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { SharedInboxStore, UnconfiguredInboxChannelAdapter } from '../src/inbox/index.ts';

test('prompt 028 inbox operations are participant-scoped and adapters stay unconfigured', async () => {
  const inbox = new SharedInboxStore();
  const thread = inbox.createThread({
    participants: [{ subjectId: 'person-028', role: 'user' }, { subjectId: 'staff-028', role: 'staff' }],
    category: 'health',
    context: 'referral-028',
  }, 'thread-028', '2026-12-14T10:00:00.000Z');
  const message = inbox.sendMessage({ threadId: thread.threadId, senderSubjectId: 'person-028', content: 'Referral question' }, 'message-028', '2026-12-14T10:01:00.000Z');

  assert.equal(inbox.getUnreadCount(thread.threadId, 'staff-028'), 1);
  inbox.markRead({ threadId: thread.threadId, subjectId: 'staff-028', messageId: message.messageId }, '2026-12-14T10:02:00.000Z');
  assert.equal(inbox.getUnreadCount(thread.threadId, 'staff-028'), 0);

  assert.throws(() => inbox.assignThread(thread.threadId, 'person-028', 'staff-028', 'user'), /Unauthorized thread assign/);
  const assigned = inbox.assignThread(thread.threadId, 'admin-028', 'staff-028', 'admin');
  assert.equal(assigned.assigneeId, 'staff-028');
  assert.equal(inbox.muteThread(thread.threadId, 'person-028').mutedBy.includes('person-028'), true);
  assert.equal(inbox.archiveThread(thread.threadId).status, 'archived');

  const adapter = new UnconfiguredInboxChannelAdapter();
  assert.deepEqual(await adapter.receive({}), { status: 'unconfigured' });
  assert.deepEqual(await adapter.verify({}), { status: 'unconfigured' });
});

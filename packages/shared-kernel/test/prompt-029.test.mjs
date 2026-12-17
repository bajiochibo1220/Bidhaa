import test from 'node:test';
import assert from 'node:assert/strict';
import { SharedInboxStore, InboxRateLimiter, detectInboxSpam } from '../src/inbox/index.ts';
import { ConsentStore } from '../src/consent/index.ts';

test('prompt 029 blocks PHI and plaintext SMS without consent', () => {
  const consent = new ConsentStore();
  consent.grantConsent('patient-029', {
    grantedTo: { type: 'facility', id: 'facility-029' },
    category: 'health',
    facilityId: 'facility-029',
    dataType: 'phi',
    purpose: 'care_conversation',
    channel: 'in_app',
  }, 'scope-029', '2026-12-14T10:00:00.000Z', new Date('2026-12-14T10:00:00.000Z'));

  const inbox = new SharedInboxStore({ consentStore: consent });
  const thread = inbox.createThread({
    participants: [
      { subjectId: 'patient-029', role: 'user' },
      { subjectId: 'facility-029', role: 'provider' },
    ],
    category: 'health',
    context: 'facility-029',
  }, 'thread-029', '2026-12-14T10:00:00.000Z');

  assert.throws(() => inbox.sendMessage({
    threadId: thread.threadId,
    senderSubjectId: 'patient-029',
    content: 'My diagnosis and patient record',
    channel: 'sms',
    dataClassification: 'phi',
  }), /PHI in SMS requires active consent and encryption/);

  assert.throws(() => inbox.sendMessage({
    threadId: thread.threadId,
    senderSubjectId: 'patient-029',
    content: 'My diagnosis and patient record',
    dataClassification: 'phi',
  }), /PHI message requires active consent/);

  const sent = inbox.sendMessage({
    threadId: thread.threadId,
    senderSubjectId: 'patient-029',
    content: 'Appointment follow-up',
    dataClassification: 'phi',
    consentScopeId: 'scope-029',
  }, 'message-029', '2026-12-14T10:01:00.000Z');

  assert.equal(sent.dataClassification, 'phi');
  assert.equal(sent.consentScopeId, 'scope-029');
});

test('prompt 029 rate limiting and spam detection return bounded decisions', () => {
  const limiter = new InboxRateLimiter({ limit: 2, windowMs: 60_000 });

  assert.equal(limiter.check('person-029', 1_000).allowed, true);
  assert.equal(limiter.check('person-029', 2_000).allowed, true);
  assert.equal(limiter.check('person-029', 3_000).allowed, false);

  assert.equal(detectInboxSpam({ content: 'BUY NOW BUY NOW BUY NOW', repeatedInWindow: 1 }).spam, true);
  assert.equal(detectInboxSpam({ content: 'Hello, can you help?', repeatedInWindow: 1 }).spam, false);
  assert.equal(detectInboxSpam({ content: 'Hello again', repeatedInWindow: 4 }).spam, true);
});

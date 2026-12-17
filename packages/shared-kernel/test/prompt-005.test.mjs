import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SharedWalletStore,
  UnconfiguredPaymentProviderAdapter,
} from '../src/wallet/index.ts';
import {
  SharedInboxStore,
  UnconfiguredInboxChannelAdapter,
} from '../src/inbox/index.ts';

test('prompt 005 wallet records category transactions and blocked receipts', async () => {
  const wallets = new SharedWalletStore();
  const wallet = wallets.openWallet({
    ownerType: 'user',
    ownerId: 'person-005',
    currency: 'kes',
  }, 'wallet-005');

  const topUp = wallets.recordTransaction({
    walletId: wallet.walletId,
    type: 'top_up',
    amountMinorUnits: 250000,
    currency: 'KES',
    category: 'wallet',
    reference: 'topup-005',
    status: 'completed',
  }, 'transaction-topup');

  const payment = wallets.recordTransaction({
    walletId: wallet.walletId,
    type: 'payment',
    amountMinorUnits: 75000,
    currency: 'KES',
    category: 'health',
    reference: 'health-005',
    status: 'completed',
  }, 'transaction-health');

  assert.equal(wallets.getWallet(wallet.walletId)?.balanceMinorUnits, 175000);
  assert.equal(wallets.listTransactions(wallet.walletId, 'health').length, 1);
  assert.equal(wallets.getReceipt(payment.transactionId)?.status, 'blocked');
  assert.equal(wallets.getReceipt(topUp.transactionId)?.status, 'blocked');

  const provider = new UnconfiguredPaymentProviderAdapter();
  assert.deepEqual(await provider.authorize({
    requestId: 'request-005',
    walletId: wallet.walletId,
    category: 'health',
    reference: 'health-provider-005',
    amountMinorUnits: 1000,
    currency: 'KES',
    paymentMethodId: 'method-005',
  }), { status: 'unconfigured' });
});

test('prompt 005 wallet denies invalid, replayed, currency, and balance errors', () => {
  const wallets = new SharedWalletStore();
  const wallet = wallets.openWallet({ ownerType: 'business', ownerId: 'business-005', currency: 'KES' }, 'wallet-business-005');

  assert.throws(() => wallets.openWallet({ ownerType: 'business', ownerId: 'business-005', currency: 'kes' }, 'wallet-duplicate'), /already exists/);
  assert.throws(() => wallets.recordTransaction({
    walletId: wallet.walletId,
    type: 'payment',
    amountMinorUnits: 1,
    currency: 'USD',
    category: 'health',
    reference: 'health-usd',
    status: 'completed',
  }), /currency/i);
  assert.throws(() => wallets.recordTransaction({
    walletId: wallet.walletId,
    type: 'payment',
    amountMinorUnits: 1,
    currency: 'KES',
    category: '',
    reference: 'health-empty',
    status: 'completed',
  }), /category and reference/i);

  wallets.recordTransaction({
    walletId: wallet.walletId,
    type: 'top_up',
    amountMinorUnits: 100,
    currency: 'KES',
    category: 'wallet',
    reference: 'replay-005',
    status: 'completed',
  }, 'transaction-replay');
  assert.throws(() => wallets.recordTransaction({
    walletId: wallet.walletId,
    type: 'top_up',
    amountMinorUnits: 100,
    currency: 'KES',
    category: 'wallet',
    reference: 'replay-005',
    status: 'completed',
  }, 'transaction-replay-2'), /replay/i);
  assert.throws(() => wallets.recordTransaction({
    walletId: wallet.walletId,
    type: 'payment',
    amountMinorUnits: 101,
    currency: 'KES',
    category: 'health',
    reference: 'insufficient-005',
    status: 'completed',
  }), /Insufficient/i);
});

test('prompt 005 inbox isolates threads, participants, messages and read receipts', async () => {
  const inbox = new SharedInboxStore();
  const thread = inbox.createThread({
    participants: [
      { subjectId: 'person-005', role: 'user' },
      { subjectId: 'provider-005', role: 'provider' },
    ],
    category: 'health',
    context: 'appointment-005',
  }, 'thread-005');

  const message = inbox.sendMessage({
    threadId: thread.threadId,
    senderSubjectId: 'person-005',
    content: 'Hello from the patient',
  }, 'message-005');

  assert.equal(inbox.getThread(thread.threadId, 'person-005')?.context, 'appointment-005');
  assert.equal(inbox.getThread(thread.threadId, 'person-other')?.context, undefined);
  assert.equal(inbox.listThreads('person-005', 'health').length, 1);
  assert.equal(inbox.listMessages(thread.threadId, 'provider-005').length, 1);
  assert.equal(inbox.listMessages(thread.threadId, 'person-other').length, 0);

  assert.throws(() => inbox.sendMessage({
    threadId: thread.threadId,
    senderSubjectId: 'person-other',
    content: 'Unauthorized',
  }), /authorized thread participant/);

  const receipt = inbox.markRead({
    threadId: thread.threadId,
    subjectId: 'provider-005',
    messageId: message.messageId,
  }, '2026-12-14T10:10:00.000Z');
  assert.equal(receipt.subjectId, 'provider-005');

  const unconfigured = new UnconfiguredInboxChannelAdapter();
  assert.deepEqual(await unconfigured.send(message), { status: 'unconfigured' });
});

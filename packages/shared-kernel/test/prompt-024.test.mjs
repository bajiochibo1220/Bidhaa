import test from 'node:test';
import assert from 'node:assert/strict';
import { SharedWalletStore } from '../src/wallet/index.ts';

test('prompt 024 wallet service aliases preserve owner isolation and idempotency', () => {
  const wallets = new SharedWalletStore();
  wallets.openWallet({ ownerType: 'user', ownerId: 'person-024', currency: 'KES' }, 'wallet-024');

  assert.throws(() => wallets.getWalletForOwner('user', 'person-024', 'other-person'), /Unauthorized wallet owner/);
  const topUp = wallets.topUp('person-024', 1000, 'wallet-024-method', 'wallet-024-ref', 'idem-024-topup');
  const payment = wallets.pay('person-024', 250, 'wallet-024-method', 'health', 'wallet-024-pay', 'idem-024-pay');

  assert.equal(topUp.status, 'completed');
  assert.equal(payment.status, 'completed');
  assert.throws(() => wallets.topUp('person-024', 1000, 'wallet-024-method', 'wallet-024-ref', 'idem-024-topup'), /idempotency/i);

  const refunded = wallets.refund(payment.transactionId, 'person-024', 'Duplicate charge');
  assert.equal(refunded.type, 'refund');
  assert.equal(wallets.generateReceipt(payment.transactionId)?.status, 'blocked');
});

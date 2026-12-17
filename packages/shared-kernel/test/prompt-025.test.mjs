import test from 'node:test';
import assert from 'node:assert/strict';
import { FixedWindowRateLimiter, verifyWebhookSignature } from '../../security/src/rate-limits/index.ts';
import { SharedWalletStore } from '../src/wallet/index.ts';

test('prompt 025 rate limiting and webhook verification protect wallet operations', () => {
  const limiter = new FixedWindowRateLimiter({ keyPrefix: 'wallet', limit: 2, windowMs: 60000 });
  assert.equal(limiter.check('person-025', new Date('2026-12-14T10:00:00.000Z')).allowed, true);
  assert.equal(limiter.check('person-025', new Date('2026-12-14T10:00:10.000Z')).allowed, true);
  assert.equal(limiter.check('person-025', new Date('2026-12-14T10:00:20.000Z')).allowed, false);

  const secret = 'test-provider-secret';
  const payload = '{"event":"wallet.payment.completed","id":"evt-025"}';
  const signature = 'sha256=t0';
  assert.equal(verifyWebhookSignature(payload, signature, secret), false);
  assert.throws(() => verifyWebhookSignature('', '', ''), /Webhook payload, signature and secret are required/);
});

test('prompt 025 reconciliation is private to Super Admin and reports mismatches', () => {
  const wallets = new SharedWalletStore();
  const wallet = wallets.openWallet({ ownerType: 'user', ownerId: 'person-025', currency: 'KES' }, 'wallet-025');
  wallets.recordTransaction({ walletId: wallet.walletId, type: 'top_up', amountMinorUnits: 10000, currency: 'KES', category: 'wallet', reference: 'topup-025', status: 'completed' }, 'txn-025');

  assert.throws(() => wallets.reconcileTransactions('Finance Admin', [{ transactionId: 'txn-025', providerStatus: 'completed' }]), /Unauthorized reconciliation role/);
  const report = wallets.reconcileTransactions('Super Admin', [{ transactionId: 'txn-025', providerStatus: 'failed' }]);
  assert.equal(report.mismatches.length, 1);
  assert.equal(report.mismatches[0].transactionId, 'txn-025');
});

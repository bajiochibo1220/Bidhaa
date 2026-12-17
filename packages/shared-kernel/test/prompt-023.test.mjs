import test from 'node:test';
import assert from 'node:assert/strict';
import { SharedWalletStore, UnconfiguredPaymentProviderAdapter } from '../src/wallet/index.ts';

test('prompt 023 wallet adapter operations remain unconfigured and wallet models isolate owners', async () => {
  const wallets = new SharedWalletStore();
  const userWallet = wallets.openWallet({ ownerType: 'user', ownerId: 'person-023', currency: 'KES' }, 'wallet-023-user');
  const businessWallet = wallets.openWallet({ ownerType: 'business', ownerId: 'business-023', currency: 'KES' }, 'wallet-023-business');

  assert.equal(wallets.listWalletsForOwner('person-023').length, 1);
  assert.equal(wallets.listWalletsForOwner('business-023')[0].walletId, businessWallet.walletId);
  assert.equal(userWallet.status, 'active');

  const provider = new UnconfiguredPaymentProviderAdapter();
  assert.deepEqual(await provider.charge({ requestId: 'charge-023', walletId: userWallet.walletId, category: 'health', reference: 'charge-ref-023', amountMinorUnits: 100, currency: 'KES', paymentMethodId: 'method-023' }), { status: 'unconfigured' });
  assert.deepEqual(await provider.refund({ transactionId: 'txn-023', amountMinorUnits: 100, currency: 'KES', reference: 'refund-ref-023' }), { status: 'unconfigured' });
  assert.deepEqual(await provider.payout({ walletId: businessWallet.walletId, amountMinorUnits: 100, currency: 'KES', destination: 'bank-023', reference: 'payout-ref-023' }), { status: 'unconfigured' });
  assert.deepEqual(await provider.verify({ providerReference: 'provider-023' }), { status: 'unconfigured' });
});

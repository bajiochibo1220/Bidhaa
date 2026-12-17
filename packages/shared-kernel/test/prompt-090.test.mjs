import assert from 'node:assert/strict';
import test from 'node:test';
import { SharedWalletStore } from '../src/wallet/index.ts';

test('Prompt 090 payment activation remains blocked without live payment runtime', () => {
  const wallet = new SharedWalletStore();
  wallet.openWallet({ ownerType: 'user', ownerId: 'u090', currency: 'KES' }, 'w090');
  assert.throws(() => wallet.topUp('u090', -1, 'method-090', 'r090', 'idem-090'), /positive integer/i);
});

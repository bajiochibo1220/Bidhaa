import test from 'node:test';
import assert from 'node:assert/strict';
import { hashPassword, validatePassword, verifyPassword } from '../src/passwords/index.ts';
import { decryptTotpSecret, encryptTotpSecret, verifyTotpCode } from '../src/mfa/index.ts';

test('password policy rejects short, oversized and low-complexity values', () => {
  assert.match(validatePassword('short') ?? '', /12 characters/u);
  assert.match(validatePassword('alllowercase123') ?? '', /uppercase/u);
  assert.match(validatePassword(`Aa1${'x'.repeat(126)}`) ?? '', /128 characters/u);
  assert.equal(validatePassword('NairobiMarket2026'), null);
});

test('scrypt password hashes are salted and verify only the matching password', async () => {
  const first = await hashPassword('NairobiMarket2026');
  const second = await hashPassword('NairobiMarket2026');
  assert.notEqual(first, second);
  assert.equal(await verifyPassword('NairobiMarket2026', first), true);
  assert.equal(await verifyPassword('WrongMarket2026', first), false);
  assert.equal(await verifyPassword('NairobiMarket2026', 'invalid'), false);
});

test('TOTP follows RFC 6238 six-digit SHA-1 and encrypted secrets authenticate', () => {
  assert.equal(verifyTotpCode('GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ', '287082', 59_000, 0), true);
  assert.equal(verifyTotpCode('GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ', '287083', 59_000, 0), false);
  const key = 'a'.repeat(40);
  const encrypted = encryptTotpSecret('JBSWY3DPEHPK3PXP', key);
  assert.equal(decryptTotpSecret(encrypted, key), 'JBSWY3DPEHPK3PXP');
  assert.throws(() => decryptTotpSecret(encrypted, 'b'.repeat(40)));
});

import assert from 'node:assert/strict';
import test from 'node:test';
import { decryptHealthPersonalData, encryptHealthPersonalData, getHealthAppointmentExpiry } from '../src/sensitive-data/index.ts';

test('health personal data encryption round trips and uses a fresh nonce', () => {
  process.env.HEALTH_DATA_ENCRYPTION_KEY = 'test-only-health-key-which-is-long-enough';
  const first = encryptHealthPersonalData('0712 345 678');
  const second = encryptHealthPersonalData('0712 345 678');
  assert.equal(decryptHealthPersonalData(first), '0712 345 678');
  assert.notEqual(first, second);
  assert.notEqual(first.split('.')[3], '0712 345 678');
});

test('health personal data rejects missing keys, tampering and malformed ciphertext', () => {
  process.env.HEALTH_DATA_ENCRYPTION_KEY = 'test-only-health-key-which-is-long-enough';
  const encrypted = encryptHealthPersonalData('private note');
  const parts = encrypted.split('.');
  parts[2] = `${parts[2][0] === 'A' ? 'B' : 'A'}${parts[2].slice(1)}`;
  assert.throws(() => decryptHealthPersonalData(parts.join('.')));
  assert.throws(() => decryptHealthPersonalData('not-ciphertext'));
  delete process.env.HEALTH_DATA_ENCRYPTION_KEY;
  assert.throws(() => encryptHealthPersonalData('private note'), /not configured/);
});

test('appointment personal data expires after 90 days', () => {
  const start = new Date('2026-12-19T12:00:00.000Z');
  assert.equal(getHealthAppointmentExpiry(start).toISOString(), '2027-03-19T12:00:00.000Z');
});

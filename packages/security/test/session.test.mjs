import test from 'node:test';
import assert from 'node:assert/strict';
import { clearSessionCookie, readSessionCookie, serializeSessionCookie, signSessionToken, verifySessionToken } from '../src/session/index.ts';

const secret = 'a-long-random-test-secret-that-is-at-least-32-characters';

test('signed session claims round-trip and expire at their stated time', async () => {
  const token = await signSessionToken({ subjectId: 'person-1', sessionId: 'session-1', role: 'public', expiresAt: 2_000 }, secret, 1_000);
  assert.deepEqual(await verifySessionToken(token, secret, 1_500), {
    subjectId: 'person-1', sessionId: 'session-1', role: 'public', issuedAt: 1_000, expiresAt: 2_000,
  });
  assert.equal(await verifySessionToken(token, secret, 2_000), null);
});

test('tampered, malformed, unknown-role and weak-secret tokens fail closed', async () => {
  const token = await signSessionToken({ subjectId: 'person-1', sessionId: 'session-1', role: 'provider', expiresAt: 2_000 }, secret, 1_000);
  assert.equal(await verifySessionToken(`${token}x`, secret, 1_500), null);
  assert.equal(await verifySessionToken(token, 'wrong secret that is long enough to be rejected', 1_500), null);
  await assert.rejects(signSessionToken({ subjectId: 'person-1', sessionId: 'session-1', role: 'admin', expiresAt: 2_000 }, 'short', 1_000), /at least 32/);
  await assert.rejects(signSessionToken({ subjectId: '', sessionId: 'session-1', role: 'public', expiresAt: 2_000 }, secret, 1_000), /subject/);
});

test('session cookie serialization uses HttpOnly, SameSite and Secure in production', () => {
  const cookie = serializeSessionCookie('signed.token', { secure: true, maxAgeSeconds: 120 });
  assert.match(cookie, /^bidhaalink_session=signed\.token;/u);
  assert.match(cookie, /HttpOnly/u);
  assert.match(cookie, /SameSite=Lax/u);
  assert.match(cookie, /; Secure/u);
  assert.match(clearSessionCookie(false), /Max-Age=0/u);
});

test('session cookie parser ignores similarly named and empty cookies', () => {
  const request = new Request('https://example.test/api', { headers: { cookie: 'other=1; bidhaalink_session=abc.def; bidhaalink_session_extra=bad' } });
  assert.equal(readSessionCookie(request), 'abc.def');
  assert.equal(readSessionCookie(new Request('https://example.test/api', { headers: { cookie: 'bidhaalink_session=' } })), null);
});

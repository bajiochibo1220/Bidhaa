import test from 'node:test';
import assert from 'node:assert/strict';
import { SharedSearchStore, UnconfiguredSearchProviderAdapter } from '../src/search/index.ts';

function publicEntity(overrides = {}) {
  return {
    entityId: 'bank-038',
    type: 'business',
    title: 'Maua Bank',
    description: 'Community banking',
    category: 'fintech',
    location: { country: 'Kenya', region: 'Nairobi' },
    rating: 4.8,
    verified: true,
    publishedAt: '2026-12-01T00:00:00.000Z',
    updatedAt: '2026-12-10T00:00:00.000Z',
    visibility: 'public',
    searchableText: 'maua bank kenya community banking',
    ...overrides,
  };
}

test('prompt 038 indexes, updates and removes entities through an idempotent local lifecycle', async () => {
  const calls = [];
  const provider = {
    send: async (entity) => { calls.push(['send', entity.entityId]); return { status: 'sent' }; },
    update: async (entity) => { calls.push(['update', entity.entityId]); return { status: 'updated' }; },
    delete: async (entityId, type) => { calls.push(['delete', entityId, type]); return { status: 'deleted' }; },
  };
  const search = new SharedSearchStore(provider);

  assert.equal(search.indexEntity(publicEntity()).entityId, 'bank-038');
  assert.deepEqual(await search.sendEntity('bank-038'), { status: 'indexed', attempts: 1, entityId: 'bank-038', type: 'business' });
  assert.deepEqual(await search.sendEntity('bank-038'), { status: 'indexed', attempts: 0, entityId: 'bank-038', type: 'business' });

  assert.equal((await search.updateEntity(publicEntity({ title: 'Maua Bank Updated', updatedAt: '2026-12-11T00:00:00.000Z' }))).status, 'updated');
  assert.equal((await search.removeEntity('bank-038', 'business')).status, 'removed');
  assert.equal(search.getEntity('bank-038'), undefined);
  assert.deepEqual(calls.map((call) => call[0]), ['send', 'update', 'delete']);
});

test('prompt 038 visibility-aware indexing protects authenticated and authorized entities', async () => {
  const calls = [];
  const provider = {
    send: async (entity) => { calls.push(entity.entityId); return { status: 'sent' }; },
    update: async (entity) => { calls.push(entity.entityId); return { status: 'updated' }; },
    delete: async (entityId) => { calls.push(entityId); return { status: 'deleted' }; },
  };
  const search = new SharedSearchStore(provider);

  search.indexEntity(publicEntity({ entityId: 'public-038' }));
  search.indexEntity(publicEntity({ entityId: 'login-038', visibility: 'authenticated', title: 'Member Bank' }));
  search.indexEntity(publicEntity({ entityId: 'role-038', visibility: 'authorized', title: 'Restricted Bank' }));

  assert.equal((await search.sendEntity('public-038')).status, 'indexed');
  assert.equal((await search.sendEntity('login-038')).status, 'skipped');
  assert.equal((await search.sendEntity('role-038')).status, 'skipped');
  assert.equal(search.search({ query: 'member' }).length, 0);
  assert.equal(search.search({ query: 'member', requesterSubjectId: 'person-038' }).length, 1);
  assert.equal(search.search({ query: 'restricted' }).length, 0);
  assert.deepEqual(calls, ['public-038']);
});

test('prompt 038 rejects invalid entities and mismatched update/remove operations', async () => {
  const search = new SharedSearchStore();

  assert.throws(() => search.indexEntity(publicEntity({ entityId: '' })), /required/);
  assert.throws(() => search.indexEntity(publicEntity({ rating: 6 })), /rating/);
  assert.throws(() => search.indexEntity(publicEntity({ price: { currency: '', amount: -1 } })), /price/);
  await assert.rejects(() => search.updateEntity(publicEntity({ entityId: 'missing-038' })), /does not exist/);
  search.indexEntity(publicEntity());
  await assert.rejects(() => search.updateEntity(publicEntity({ type: 'product' })), /cannot change/);
  await assert.rejects(() => search.removeEntity('bank-038', 'product'), /does not match/);
});

test('prompt 038 reindex and verify expose provider boundaries without live success claims', async () => {
  const search = new SharedSearchStore(new UnconfiguredSearchProviderAdapter());
  search.indexEntity(publicEntity());
  search.indexEntity(publicEntity({ entityId: 'login-038', visibility: 'authenticated' }));

  const reindex = await search.reindexAll();
  assert.equal(reindex.status, 'unconfigured');
  assert.equal(reindex.count, 1);
  assert.equal(reindex.results[0].status, 'unconfigured');
  assert.deepEqual(await search.verifyEntity('bank-038', 'business'), { status: 'unconfigured', attempts: 1, entityId: 'bank-038', type: 'business' });
  assert.deepEqual(await search.verifyEntity('login-038', 'business'), { status: 'skipped', attempts: 0, entityId: 'login-038', type: 'business' });
});

test('prompt 038 retries transient failures and fails safely after the bounded attempt limit', async () => {
  let sendAttempts = 0;
  const provider = {
    send: async () => {
      sendAttempts += 1;
      if (sendAttempts === 1) throw new Error('temporary index outage');
      return { status: 'sent' };
    },
  };
  const search = new SharedSearchStore({ provider, maxAttempts: 3 });
  search.indexEntity(publicEntity());

  const retried = await search.sendEntity('bank-038');
  assert.equal(retried.status, 'indexed');
  assert.equal(retried.attempts, 2);
  assert.equal(sendAttempts, 2);
  assert.equal((await search.sendEntity('bank-038')).attempts, 0);
  assert.equal(sendAttempts, 2);

  let deleteAttempts = 0;
  const failing = new SharedSearchStore({ provider: {
    delete: async () => {
      deleteAttempts += 1;
      return { status: 'failed', error: 'delete unavailable' };
    },
  }, maxAttempts: 2 });
  failing.indexEntity(publicEntity());
  const removed = await failing.removeEntity('bank-038', 'business');
  assert.equal(removed.status, 'failed');
  assert.equal(removed.attempts, 2);
  assert.equal(deleteAttempts, 2);
  assert.equal(failing.getEntity('bank-038'), undefined);
});

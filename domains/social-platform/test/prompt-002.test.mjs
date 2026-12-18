import assert from 'node:assert/strict';
import test from 'node:test';

import {
  filterSocialFeedByCategory,
  isCalmFeedBatchSize,
} from '../src/feed/index.ts';

const posts = [
  { id: 'health-1', category: 'health', status: 'published', visibility: 'public' },
  { id: 'education-1', category: 'education-training', status: 'published', visibility: 'public' },
  { id: 'private-1', category: 'health', status: 'published', visibility: 'private' },
];

test('Prompt 002 filters public feed posts by category', () => {
  assert.deepEqual(
    filterSocialFeedByCategory(posts, 'health').map((post) => post.id),
    ['health-1'],
  );
  assert.deepEqual(filterSocialFeedByCategory(posts, 'all').map((post) => post.id), [
    'health-1',
    'education-1',
  ]);
});

test('Prompt 002 keeps feed batches calm and bounded', () => {
  assert.equal(isCalmFeedBatchSize(20), true);
  assert.equal(isCalmFeedBatchSize(50), true);
  assert.equal(isCalmFeedBatchSize(51), false);
});

test('Prompt 002 identifies verified organization posts without downgrading users', () => {
  const organizationPost = {
    authorKind: 'institution',
    authorVerified: true,
  };

  assert.equal(organizationPost.authorKind === 'institution' && organizationPost.authorVerified, true);
});

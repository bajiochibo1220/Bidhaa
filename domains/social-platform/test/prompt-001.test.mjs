import assert from 'node:assert/strict';
import test from 'node:test';

import {
  createSocialFeedPost,
  filterPublicSocialFeed,
} from '../src/feed/index.ts';

test('Prompt 001 creates a published mixed-format public feed post for an authorized author', () => {
  const post = createSocialFeedPost(
    { subjectId: 'person-1', role: 'user', authorized: true },
    {
      id: 'post-1',
      authorName: 'Amina',
      authorKind: 'user',
      format: 'text',
      category: 'social-feed',
      body: 'A calm community update.',
      visibility: 'public',
      status: 'published',
      locationLabel: 'Nairobi',
    },
  );

  assert.equal(post.authorId, 'person-1');
  assert.equal(post.visibility, 'public');
  assert.equal(post.status, 'published');
});

test('Prompt 001 rejects unauthorized and invalid feed-post writes', () => {
  assert.throws(
    () => createSocialFeedPost(
      { subjectId: 'person-1', role: 'user', authorized: false },
      {
        id: 'post-2',
        authorName: 'Amina',
        authorKind: 'user',
        format: 'text',
        category: 'social-feed',
        body: 'Blocked',
      },
    ),
    /unauthorized/i,
  );

  assert.throws(
    () => createSocialFeedPost(
      { subjectId: 'person-1', role: 'user', authorized: true },
      {
        id: 'post-3',
        authorName: '',
        authorKind: 'user',
        format: 'text',
        category: 'social-feed',
        body: '',
      },
    ),
    /required/i,
  );
});

test('Prompt 001 public feed projection excludes drafts and private posts', () => {
  const visible = filterPublicSocialFeed([
    { id: '1', status: 'published', visibility: 'public' },
    { id: '2', status: 'draft', visibility: 'public' },
    { id: '3', status: 'published', visibility: 'private' },
  ]);

  assert.deepEqual(visible.map((post) => post.id), ['1']);
});

import assert from 'node:assert/strict';
import test from 'node:test';

import {
  validateUserPostDraft,
  normalizeComposerPublishState,
} from '../src/feed/index.ts';

test('Prompt 018-022 composer rejects empty drafts and invalid privacy', () => {
  assert.throws(
    () => validateUserPostDraft({ body: '', category: 'health', privacy: 'public', format: 'text' }),
    /body/i,
  );
  assert.throws(
    () => validateUserPostDraft({ body: 'A post', category: 'health', privacy: 'unknown', format: 'text' }),
    /privacy/i,
  );
});

test('Prompt 018-022 composer supports draft, publish and scheduled states', () => {
  assert.equal(normalizeComposerPublishState('draft'), 'draft');
  assert.equal(normalizeComposerPublishState('publish'), 'published');
  assert.equal(normalizeComposerPublishState('schedule'), 'published');
  assert.throws(() => normalizeComposerPublishState('unknown'), /publish state/i);
});

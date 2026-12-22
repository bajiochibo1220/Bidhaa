import assert from 'node:assert/strict';
import test from 'node:test';

import {
  validateUserPostDraft,
  normalizeComposerPublishState,
} from '../src/feed/index.ts';

test('Prompt 018-022 composer requires text or media and validates privacy', () => {
  assert.throws(
    () => validateUserPostDraft({ body: '', category: '', privacy: 'public', format: 'text' }),
    /text or media/i,
  );
  assert.throws(
    () => validateUserPostDraft({ body: 'A post', category: '', privacy: 'unknown', format: 'text' }),
    /privacy/i,
  );
  assert.doesNotThrow(() => validateUserPostDraft({ body: '', category: '', privacy: 'public', format: 'photo', mediaCount: 1 }));
  assert.throws(() => validateUserPostDraft({ body: '', category: '', privacy: 'public', format: 'photo', mediaCount: 11 }), /media/i);
});

test('Prompt 018-022 composer supports draft, publish and scheduled states', () => {
  assert.equal(normalizeComposerPublishState('draft'), 'draft');
  assert.equal(normalizeComposerPublishState('publish'), 'published');
  assert.equal(normalizeComposerPublishState('schedule'), 'published');
  assert.throws(() => normalizeComposerPublishState('unknown'), /publish state/i);
});

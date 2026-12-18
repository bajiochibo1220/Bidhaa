import assert from 'node:assert/strict';
import test from 'node:test';

import { getBusinessContentTypes } from '../src/feed/index.ts';

test('Prompt 023 exposes all business-specific content types', () => {
  assert.deepEqual(getBusinessContentTypes(), [
    'business-post',
    'product',
    'service',
    'job',
    'event',
    'article',
    'property',
    'scholarship',
    'course',
    'attachment',
    'produce',
    'equipment',
  ]);
});

import assert from 'node:assert/strict';
import test from 'node:test';

import {
  getFeedProfileTabs,
  getFeedModerationActions,
  getFeedAnalyticsTargets,
  getEducationFeedTypes,
} from '../src/feed/index.ts';

test('Prompt 043-063 profile and moderation contracts remain source-bounded', () => {
  assert.deepEqual(getFeedProfileTabs('education'), ['Posts','Courses','Scholarships','Events','Reviews']);
  assert.deepEqual(getFeedModerationActions(), ['report','block','mute','not-interested']);
});

test('Prompt 043-063 education feed types and analytics targets are explicit', () => {
  assert.ok(getEducationFeedTypes().includes('CourseAnnouncement'));
  assert.equal(getFeedAnalyticsTargets().liveMeasured, false);
  assert.equal(getFeedAnalyticsTargets().feedLoadFirstPageMs.target, '<= 500');
});

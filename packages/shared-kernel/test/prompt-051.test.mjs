import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getMobileBreadcrumb,
  createReturnContext,
  createDeepLink,
  preserveNavigationPosition,
} from '../../../packages/ui/src/navigation/index.ts';

test('prompt 051 mobile breadcrumbs show ellipsis and last two levels', () => {
  assert.deepEqual(getMobileBreadcrumb(['/health', '/health/facility', '/health/facility/profile']), {
    prefix: '...', items: ['/health/facility', '/health/facility/profile'],
  });
  assert.deepEqual(getMobileBreadcrumb(['/health']), { prefix: '', items: ['/health'] });
});

test('prompt 051 return context deep links and scroll position are bounded', () => {
  assert.deepEqual(createReturnContext('/calendar', { scrollY: 420, filter: 'Health' }), {
    href: '/calendar', scrollY: 420, state: { scrollY: 420, filter: 'Health' },
  });
  assert.equal(createDeepLink('/nav-demo', { tab: 'health', view: 'grid' }), '/nav-demo?tab=health&view=grid');
  assert.deepEqual(preserveNavigationPosition('/calendar', 420), { href: '/calendar', scrollY: 420 });
});

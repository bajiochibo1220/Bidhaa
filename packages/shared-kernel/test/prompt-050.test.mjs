import test from 'node:test';
import assert from 'node:assert/strict';
import {
  detectNavigationBreakpoint,
  getRoleBottomNavigation,
  trimNavigationHistory,
  getBreadcrumbItems,
} from '../../../packages/ui/src/navigation/index.ts';

test('prompt 050 navigation breakpoints match phone tablet desktop', () => {
  assert.equal(detectNavigationBreakpoint(320), 'phone');
  assert.equal(detectNavigationBreakpoint(767), 'phone');
  assert.equal(detectNavigationBreakpoint(768), 'tablet');
  assert.equal(detectNavigationBreakpoint(1023), 'tablet');
  assert.equal(detectNavigationBreakpoint(1024), 'desktop');
});

test('prompt 050 phone bottom nav is role-aware and capped at five slots', () => {
  assert.equal(getRoleBottomNavigation('public').length, 5);
  assert.equal(getRoleBottomNavigation('provider').some((item) => item.label === 'Create'), true);
  assert.equal(getRoleBottomNavigation('admin').some((item) => item.label === 'Notifications'), true);
});

test('prompt 050 history and breadcrumbs preserve bounded context', () => {
  const history = Array.from({ length: 55 }, (_, index) => `/page-${index}`);
  assert.equal(trimNavigationHistory(history).length, 50);
  assert.deepEqual(getBreadcrumbItems('/calendar/day'), [
    { label: 'Home', href: '/' },
    { label: 'Calendar', href: '/calendar' },
    { label: 'Day', href: '/calendar/day' },
  ]);
});

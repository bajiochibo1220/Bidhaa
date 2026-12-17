import test from 'node:test';
import assert from 'node:assert/strict';
import { SharedNavigationShell } from '../src/navigation/index.ts';

test('prompt 009 shell history, contextual back and command palette preserve bounded navigation state', () => {
  const shell = new SharedNavigationShell();
  shell.registerDestination({ routeId: 'feed', label: 'Feed', href: '/feed', category: 'social', requiresAuth: true });
  shell.registerDestination({ routeId: 'directory', label: 'Directory', href: '/directory', category: 'public', requiresAuth: false });

  assert.equal(shell.resolveDestination('feed', { breadcrumbs: [] }), undefined);
  assert.equal(shell.resolveDestination('feed', { authenticatedSubjectId: 'person-009', breadcrumbs: [] })?.href, '/feed');

  for (let index = 0; index < 55; index += 1) {
    shell.rememberPage(`/page-${index}`, `Page ${index}`, `2026-12-14T00:${String(index % 60).padStart(2, '0')}:00.000Z`);
  }
  assert.equal(shell.listHistory().length, 50);
  assert.equal(shell.listHistory()[0].href, '/page-5');

  assert.equal(shell.contextualBack([{ label: 'Home', href: '/' }, { label: 'Directory', href: '/directory' }])?.href, '/');
  assert.equal(shell.contextualBack([{ label: 'Home', href: '/' }]), undefined);

  shell.saveState({ href: '/directory', scrollY: 320, filters: { country: 'Kenya' }, activeTab: 'institutions', formDraft: { query: 'clinic' } });
  assert.equal(shell.restoreState('/directory')?.scrollY, 320);
  assert.equal(shell.restoreState('/directory')?.filters.country, 'Kenya');
  assert.equal(shell.restoreState('/missing'), undefined);
  assert.throws(() => shell.saveState({ href: 'relative', scrollY: 0, filters: {} }), /rooted/);
  assert.throws(() => shell.saveState({ href: '/', scrollY: -1, filters: {} }), /scroll/);

  assert.deepEqual(shell.searchCommands('dir', { authenticatedSubjectId: 'person-009', breadcrumbs: [] }).map((item) => item.href), ['/directory']);
  assert.equal(shell.searchCommands('', { breadcrumbs: [] }).length, 1);
});

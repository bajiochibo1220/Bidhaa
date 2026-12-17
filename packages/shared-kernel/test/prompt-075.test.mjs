import assert from 'node:assert/strict';
import test from 'node:test';

import { SharedHandoffStore } from '../src/handoffs/index.ts';

test('Prompt 075 handoff admin update delete and click analytics', () => {
  const store = new SharedHandoffStore();
  store.registerLink({
    handoffId: 'handoff-075',
    institutionId: 'institution-075',
    title: 'Student Portal',
    description: 'Access your student account',
    icon: 'portal',
    url: 'https://university.example/student',
    category: 'university',
    disclaimerRequired: true,
    openedInNewTab: true,
    active: true,
    order: 0,
  });
  const updated = store.updateLink('handoff-075', { title: 'Student Account', order: 1 });
  assert.equal(updated.title, 'Student Account');
  const click = store.recordClick({
    clickId: 'click-075',
    handoffId: 'handoff-075',
    userId: 'person-075',
    institutionId: 'institution-075',
    title: 'Student Account',
    consentCaptured: true,
    sourcePage: '/university/institution-075',
  });
  assert.equal(click.acceptedDisclaimer, true);
  assert.equal(store.listClicksForHandoff('handoff-075').length, 1);
  assert.equal(store.deleteLink('handoff-075'), true);
  assert.equal(store.deleteLink('handoff-075'), false);
});

test('Prompt 075 rejects insecure and credential-bearing handoff URLs', () => {
  const store = new SharedHandoffStore();
  assert.throws(() => store.registerLink({
    institutionId: 'institution-075',
    title: 'Unsafe',
    description: 'Unsafe',
    icon: 'unsafe',
    url: 'http://institution.example',
    category: 'university',
    disclaimerRequired: false,
    openedInNewTab: true,
    active: true,
    order: 0,
  }), /HTTPS/);
  assert.throws(() => store.registerLink({
    institutionId: 'institution-075',
    title: 'Credential URL',
    description: 'Unsafe',
    icon: 'unsafe',
    url: 'https://institution.example/login?email=person@example.com',
    category: 'university',
    disclaimerRequired: false,
    openedInNewTab: true,
    active: true,
    order: 0,
  }), /PII|query/i);
});

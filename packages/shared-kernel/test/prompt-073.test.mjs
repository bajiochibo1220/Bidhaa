import test from 'node:test';
import assert from 'node:assert/strict';
import { SharedHandoffStore } from '../src/handoffs/index.ts';

test('prompt 073 prepares a labelled institutional handoff and preserves return context', () => {
  const handoffs = new SharedHandoffStore();
  handoffs.registerLink({ institutionId: 'bank-073', title: 'Online Banking', description: 'Continue on the bank system', icon: 'bank', url: 'https://bank.example/login', category: 'banks', disclaimerRequired: true, openedInNewTab: true, active: true, order: 0 });

  const consentRequired = handoffs.prepareHandoff({ institutionId: 'bank-073', title: 'Online Banking', userId: 'person-073', returnContext: '/directory/banks/bank-073' });
  assert.equal(consentRequired.status, 'consent-required');
  assert.equal(consentRequired.returnContext, '/directory/banks/bank-073');

  const ready = handoffs.prepareHandoff({ institutionId: 'bank-073', title: 'Online Banking', userId: 'person-073', returnContext: '/directory/banks/bank-073', consentCaptured: true });
  assert.equal(ready.status, 'ready');
  assert.equal(ready.url, 'https://bank.example/login');
  assert.equal(ready.destinationOwnedByInstitution, true);
  assert.equal(ready.externalOpened, false);
  assert.throws(() => handoffs.prepareHandoff({ institutionId: 'bank-073', title: 'Online Banking', userId: 'person-073', returnContext: '//evil.example' }), /return context/i);

  const click = handoffs.recordClick({ clickId: 'click-073', userId: 'person-073', institutionId: 'bank-073', title: 'Online Banking', consentCaptured: true }, '2026-12-15T10:00:00.000Z');
  assert.equal(handoffs.listClicks('person-073')[0].clickId, click.clickId);
  assert.equal(handoffs.listClicks('other-073').length, 0);
});

test('prompt 073 rejects unsafe, inactive and missing handoff destinations', () => {
  const handoffs = new SharedHandoffStore();
  assert.throws(() => handoffs.registerLink({ institutionId: 'bank-073', title: 'Unsafe', description: '', icon: '', url: 'http://bank.example', category: 'banks', disclaimerRequired: false, openedInNewTab: true, active: true, order: 0 }), /HTTPS/);
  assert.throws(() => handoffs.prepareHandoff({ institutionId: 'missing', title: 'Portal', userId: 'person-073', returnContext: '/profile' }), /missing|inactive/i);
  handoffs.registerLink({ institutionId: 'bank-073', title: 'Offline', description: 'Unavailable', icon: 'bank', url: 'https://bank.example', category: 'banks', disclaimerRequired: false, openedInNewTab: false, active: false, order: 0 });
  assert.throws(() => handoffs.prepareHandoff({ institutionId: 'bank-073', title: 'Offline', userId: 'person-073', returnContext: '/profile' }), /inactive/i);
});

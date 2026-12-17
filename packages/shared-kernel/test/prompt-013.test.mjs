import test from 'node:test';
import assert from 'node:assert/strict';
import { SharedFavouritesStore } from '../src/favourites/index.ts';
import { SharedHandoffStore } from '../src/handoffs/index.ts';

test('prompt 013 favourites support folders, labels, notes, search and owner isolation', () => {
  const favourites = new SharedFavouritesStore();
  favourites.createFolder({ folderId: 'folder-013', userId: 'person-013', label: 'My Banks', order: 1 });
  favourites.save({ favouriteId: 'fav-013', userId: 'person-013', entityType: 'institution', entityId: 'bank-013', category: 'Banks', customLabel: 'Main bank', order: 2, notes: 'Salary account', folderId: 'folder-013', savedAt: '2026-12-14T00:00:00.000Z' });
  assert.equal(favourites.listFolders('person-013')[0]?.label, 'My Banks');
  assert.equal(favourites.list('person-013', 'salary')[0]?.entityId, 'bank-013');
  assert.equal(favourites.list('person-013', '', 'Banks').length, 1);
  assert.equal(favourites.list('person-other').length, 0);
  assert.throws(() => favourites.save({ favouriteId: 'bad', userId: 'person-013', entityType: 'institution', entityId: 'bank-014', category: 'Banks', folderId: 'missing', savedAt: '2026-12-14T00:00:00.000Z' }), /unauthorized/);
});

test('prompt 013 handoffs require HTTPS, explicit disclaimer consent and audit clicks', () => {
  const handoffs = new SharedHandoffStore();
  handoffs.registerLink({ institutionId: 'hospital-013', title: 'Patient Portal', description: 'Open the hospital-owned portal', icon: 'portal', url: 'https://hospital.example/patient', category: 'hospitals', disclaimerRequired: true, openedInNewTab: true, active: true, order: 1 });
  assert.equal(handoffs.listLinks('hospital-013').length, 1);
  assert.throws(() => handoffs.recordClick({ clickId: 'click-1', userId: 'person-013', institutionId: 'hospital-013', title: 'Patient Portal', consentCaptured: false }, '2026-12-14T00:00:00.000Z'), /consent/);
  const click = handoffs.recordClick({ clickId: 'click-2', userId: 'person-013', institutionId: 'hospital-013', title: 'Patient Portal', consentCaptured: true }, '2026-12-14T00:00:00.000Z');
  assert.equal(click.clickedAt, '2026-12-14T00:00:00.000Z');
  assert.equal(handoffs.listClicks('person-013').length, 1);
  assert.equal(handoffs.listClicks('person-other').length, 0);
  assert.throws(() => handoffs.registerLink({ institutionId: 'bad', title: 'Bad', description: '', icon: '', url: 'http://unsafe.example', category: 'test', disclaimerRequired: false, openedInNewTab: true, active: true, order: 0 }), /HTTPS/);
});

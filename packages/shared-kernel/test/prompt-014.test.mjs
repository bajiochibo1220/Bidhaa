import test from 'node:test';
import assert from 'node:assert/strict';
import { OneDirectory } from '../src/aggregation/index.ts';
import { buildSideBySideComparison } from '../src/comparison/index.ts';
import { CategoryRegistry } from '../src/category-registry/index.ts';
import { AirlineHandoffService } from '../../../domains/travel-leisure/src/airlines/index.ts';

test('prompt 014 airline handoffs use consent, HTTPS and exact return context', () => {
  const airlines = new AirlineHandoffService();
  const link = airlines.configureHandoff('airline-admin', 'airline-014', 'Manage Booking', 'https://airline.example/manage');
  assert.equal(link.openedInNewTab, true);
  assert.throws(() => airlines.configureHandoff('traveller', 'airline-014', 'Check-In', 'https://airline.example/check-in'), /authorized/);
  assert.throws(() => airlines.configureHandoff('airline-admin', 'bad', 'Baggage', 'http://unsafe.example'), /HTTPS/);
  assert.throws(() => airlines.initiate({ institutionId: 'airline-014', userId: 'person-014', action: 'Manage Booking', returnContext: '/travel', consentCaptured: false }), /consent/);
  const handoff = airlines.initiate({ institutionId: 'airline-014', userId: 'person-014', action: 'Manage Booking', returnContext: '/travel/bookings/014', consentCaptured: true });
  assert.equal(handoff.href, 'https://airline.example/manage');
  assert.equal(handoff.returnContext, '/travel/bookings/014');
});

test('prompt 014 directory filters, sort, best-of and 2-4 comparison', () => {
  const directory = new OneDirectory();
  directory.register({ id: 'bank-a', name: 'Alpha Bank', category: 'banks', location: 'Westlands', rating: 4.8, specialties: ['SMEs'], availability: 'available', verification: 'verified' });
  directory.register({ id: 'bank-b', name: 'Beta Bank', category: 'banks', location: 'Kasarani', rating: 4.2, specialties: ['Retail'], availability: 'limited', verification: 'verified' });
  assert.equal(directory.search({ category: 'banks', location: 'Westlands', minimumRating: 4.5 }).length, 1);
  assert.equal(directory.bestOf('banks', 10)[0]?.id, 'bank-a');
  assert.equal(directory.compare(['bank-a', 'bank-b']).length, 2);
  assert.throws(() => directory.compare(['bank-a']), /between 2 and 4/);
  const table = buildSideBySideComparison([
    { entityId: 'bank-a', attributes: [{ name: 'Rating', value: 4.8 }, { name: 'Location', value: 'Westlands' }] },
    { entityId: 'bank-b', attributes: [{ name: 'Rating', value: 4.2 }, { name: 'Location', value: 'Kasarani' }] },
  ]);
  assert.equal(table.length, 2);
});

test('prompt 014 category registry resolves subtypes and protected admin provisioning', () => {
  const registry = new CategoryRegistry();
  registry.register({ category: 'education-training', subTypes: ['University'], adminRole: 'university-admin', provisioningConfig: ['directory', 'protected-area'] });
  assert.equal(registry.resolve('education-training')?.adminRole, 'university-admin');
  assert.ok(registry.resolveSubType('education-training', 'University'));
  assert.equal(registry.resolveSubType('education-training', 'Primary School'), undefined);
});

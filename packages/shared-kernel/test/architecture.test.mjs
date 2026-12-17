import test from 'node:test';
import assert from 'node:assert/strict';
import {
  namespacedApiRoute,
  namespacedEvent,
  namespacedRoute,
  namespacedTable,
  registerDomainPlugin,
  validateDomainName,
} from '../src/architecture.ts';

test('domain plugins declare owned resources through a stable contract', () => {
  const plugin = registerDomainPlugin({
    name: 'health',
    version: '1.0.0',
    owns: ['health_facilities', 'health_bookings'],
  });

  assert.equal(plugin.name, 'health');
  assert.equal(plugin.owns.length, 2);
  assert.equal(Object.isFrozen(plugin), true);
});

test('invalid domain plugin contracts are rejected', () => {
  assert.throws(() => validateDomainName('Health'), TypeError);
  assert.throws(() => registerDomainPlugin({ name: 'health', version: 'draft', owns: [] }), TypeError);
});

test('routes, tables and events use the required domain namespace', () => {
  assert.equal(namespacedRoute('health', 'facilities'), '/health/facilities');
  assert.equal(namespacedApiRoute('education', 'courses'), '/api/education/courses');
  assert.equal(namespacedTable('real-estate', 'property-listings'), 'real_estate_property_listings');
  assert.equal(namespacedEvent('agriculture', 'order.created'), 'agriculture.order.created');
});

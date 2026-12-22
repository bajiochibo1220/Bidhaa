import assert from 'node:assert/strict';
import test from 'node:test';
import { emptyCustomerLocation, formatCustomerLocation, parseCustomerLocation, publicCustomerLocation } from '../app/customer-location.ts';

test('customer location trims values and accepts the full geographic hierarchy', () => {
  const result = parseCustomerLocation({
    continent: ' Africa ',
    region: ' East Africa ',
    country: ' Kenya ',
    countryRegion: ' Nyanza ',
    county: ' Kisumu ',
    subCounty: ' Kisumu Central ',
    ward: ' Market Milimani ',
  });

  assert.equal(result.ok, true);
  if (!result.ok) return;
  assert.equal(result.location?.country, 'Kenya');
  assert.equal(formatCustomerLocation(result.location), 'Africa, East Africa, Kenya, Nyanza, Kisumu, Kisumu Central, Market Milimani');
});

test('customer location rejects child levels without their parent and oversized values', () => {
  assert.deepEqual(parseCustomerLocation({ ward: 'Market Milimani' }), {
    ok: false,
    error: 'Add sub-county or local area before ward or neighbourhood.',
  });
  assert.deepEqual(parseCustomerLocation({ country: 'K'.repeat(101), continent: 'Africa' }), {
    ok: false,
    error: 'Country must be 100 characters or fewer.',
  });
  assert.deepEqual(parseCustomerLocation({ country: 42 }), {
    ok: false,
    error: 'Enter a valid country.',
  });
});

test('empty location is optional and public disclosure requires explicit opt-in', () => {
  const empty = parseCustomerLocation(emptyCustomerLocation());
  assert.deepEqual(empty, { ok: true, location: null });

  const location = { ...emptyCustomerLocation(), continent: 'Africa', country: 'Kenya' };
  assert.equal(publicCustomerLocation(location, false), null);
  assert.equal(publicCustomerLocation(location, true), 'Africa, Kenya');
});

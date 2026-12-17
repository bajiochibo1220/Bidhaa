import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  SharedLocationStore,
  UnconfiguredGeolocationAdapter,
  UnconfiguredMapAdapter,
  UnconfiguredDirectionsAdapter,
} from '../src/location/index.ts';

function addHierarchy(store) {
  store.addArea({ areaId: 'africa', name: 'Africa', code: 'AF', level: 'continent', type: 'continent', timezone: 'UTC' });
  store.addArea({ areaId: 'east-africa', name: 'East Africa', code: 'EA', level: 'region', type: 'region', timezone: 'UTC', parentAreaId: 'africa' });
  store.addArea({ areaId: 'kenya', name: 'Kenya', code: 'KE', level: 'country', type: 'country', timezone: 'Africa/Nairobi', parentAreaId: 'east-africa' });
  store.addArea({ areaId: 'nairobi-county', name: 'Nairobi County', code: '047', level: 'state', type: 'state', timezone: 'Africa/Nairobi', parentAreaId: 'kenya' });
  store.addArea({ areaId: 'westlands-subcounty', name: 'Westlands', code: 'WL', level: 'sub_county', type: 'sub_county', timezone: 'Africa/Nairobi', parentAreaId: 'nairobi-county' });
  store.addArea({ areaId: 'parklands-ward', name: 'Parklands/Highridge', code: 'PK', level: 'ward', type: 'ward', timezone: 'Africa/Nairobi', parentAreaId: 'westlands-subcounty' });
  store.addArea({ areaId: 'nairobi-city', name: 'Nairobi', code: 'NBO', level: 'city', type: 'city', timezone: 'Africa/Nairobi', parentAreaId: 'parklands-ward' });
  store.addArea({ areaId: 'kileleshwa', name: 'Kileleshwa', code: 'KIL', level: 'neighborhood', type: 'neighborhood', timezone: 'Africa/Nairobi', parentAreaId: 'nairobi-city' });
  store.addArea({ areaId: 'ring-road', name: 'Ring Road', code: 'RR', level: 'street', type: 'street', timezone: 'Africa/Nairobi', parentAreaId: 'kileleshwa' });
  store.addArea({ areaId: 'building-a', name: 'Kileleshwa Plaza', code: 'KLP', level: 'building', type: 'building', timezone: 'Africa/Nairobi', parentAreaId: 'ring-road' });
}

function addEntity(store) {
  addHierarchy(store);
  for (const [id, name, type] of [
    ['l1', 'Mall A', 'commercial'], ['l2', 'Bus Stage', 'transport'], ['l3', 'Market', 'market'],
    ['l4', 'County Hall', 'government'], ['l5', 'Clinic', 'health'], ['l6', 'Basilica', 'religious'],
  ]) {
    store.addLandmark({ landmarkId: id, name, aliases: [name], type, latitude: -1.28, longitude: 36.79, radiusMeters: 500, parentAreaId: 'kileleshwa', popularity: 80, verified: true, createdBy: 'editor-041' });
  }
  store.setEntityLocation({
    locationId: 'loc-041', entityType: 'facility', entityId: 'facility-041', ownerSubjectId: 'owner-041',
    administrativeAreaIds: ['africa', 'east-africa', 'kenya', 'nairobi-county', 'westlands-subcounty', 'parklands-ward', 'nairobi-city', 'kileleshwa', 'ring-road', 'building-a'],
    latitude: -1.28639, longitude: 36.80871, plusCode: 'P6R5+M5', what3words: 'calm.route.place',
    directionsText: 'At the main entrance', directionsVideoUrl: 'https://example.invalid/directions.mp4', directionsImages: ['https://example.invalid/1.jpg'],
    accessibilityNotes: 'Step-free entrance', parkingInfo: 'Street parking', publicTransportInfo: 'Two bus stops nearby', precision: 'approximate', publiclyApproximate: true,
  });
  for (let i = 1; i <= 6; i += 1) store.addEntityLandmark({ entityId: 'facility-041', landmarkId: `l${i}`, relation: 'near', distanceMeters: i * 100, direction: i % 2 ? 'north' : 'south', description: 'Near landmark', isPrimary: i === 1, priority: i });
}

test('prompt 041 hierarchy depth and parent-child rules are complete', () => {
  const store = new SharedLocationStore();
  addHierarchy(store);

  assert.equal(store.getAreaDepth('africa'), 0);
  assert.equal(store.getAreaDepth('building-a'), 9);
  assert.deepEqual(store.getAdministrativeChain('building-a'), ['africa', 'east-africa', 'kenya', 'nairobi-county', 'westlands-subcounty', 'parklands-ward', 'nairobi-city', 'kileleshwa', 'ring-road', 'building-a']);
  assert.throws(() => store.addArea({ areaId: 'bad-country', name: 'Bad', level: 'country', parentAreaId: 'nairobi-county' }), /parent level/i);
  assert.throws(() => store.addArea({ areaId: 'bad-continent', name: 'Bad', level: 'continent', parentAreaId: 'kenya' }), /must not have a parent/i);
});

test('prompt 041 lookup and privacy-safe public projections cover location contracts', () => {
  const store = new SharedLocationStore();
  addEntity(store);

  assert.equal(store.lookupAreas({ code: 'KE' })[0]?.areaId, 'kenya');
  assert.equal(store.lookupAreas({ name: 'nairobi', level: 'city' })[0]?.areaId, 'nairobi-city');
  const unauthorized = store.viewEntityLocation('facility-041', { requesterSubjectId: 'stranger' });
  assert.equal(unauthorized.status, 'visible');
  if (unauthorized.status === 'visible') {
    assert.equal(unauthorized.location.latitude, -1.29);
    assert.equal(unauthorized.location.longitude, 36.81);
  }
});

test('prompt 041 near, radius, category and landmark filters match relevant locations', () => {
  const store = new SharedLocationStore();
  addEntity(store);

  assert.deepEqual(store.findNearbyLandmarks(-1.286, 36.809, 3000).map((item) => item.landmarkId).sort(), ['l1', 'l2', 'l3', 'l4', 'l5', 'l6']);
  assert.equal(store.findLandmarks({ type: 'health', areaId: 'kileleshwa', name: 'clinic' })[0]?.landmarkId, 'l5');
  assert.equal(store.listPrimaryLandmarks('facility-041')[0]?.landmarkId, 'l1');
  assert.equal(store.filterEntityLandmarks('facility-041', { relation: 'near', type: 'transport', maxDistanceMeters: 300 })[0]?.landmarkId, 'l2');
});

test('prompt 041 landmark count and primary relations are valid', () => {
  const store = new SharedLocationStore();
  addEntity(store);
  assert.throws(() => store.addEntityLandmark({ entityId: 'facility-041', landmarkId: 'l1', relation: 'near', isPrimary: true, priority: 7 }), /primary landmark/i);

  store.setEntityLocation({ entityId: 'small', entityType: 'store', administrativeAreaIds: ['nairobi-city'], precision: 'landmark' });
  store.addLandmark({ landmarkId: 'x', name: 'X', aliases: [], type: 'financial', latitude: 0, longitude: 0, radiusMeters: 10, popularity: 1, verified: false, createdBy: 'editor' });
  store.addEntityLandmark({ entityId: 'small', landmarkId: 'x', relation: 'inside', isPrimary: true, priority: 1 });
  assert.equal(store.listEntityLandmarks('small').length, 1);
});

test('prompt 041 invalid parent, coordinates, landmark fields and service areas are explicit', () => {
  const store = new SharedLocationStore();

  store.addArea({ areaId: 'africa', name: 'Africa', level: 'continent' });
  assert.throws(() => store.addArea({ areaId: 'bad', name: 'Bad', level: 'street', parentAreaId: 'africa' }), /parent level/i);
  assert.throws(() => store.addLandmark({ landmarkId: 'bad', name: 'Bad', aliases: [], type: 'industrial', latitude: 91, longitude: 36, radiusMeters: 1, popularity: 1, verified: true, createdBy: 'x' }), /coordinates are invalid/i);
  assert.throws(() => store.setEntityLocation({ entityId: 'bad-service', entityType: 'business', administrativeAreaIds: [], serviceAreas: [{ areaId: 'primary', level: 'building', radiusMeters: -1, isPrimary: true }] }), /service area/i);
  assert.equal(store.lookupArea('missing-area'), undefined);
});

test('prompt 041 exact hidden and missing behavior does not leak location', () => {
  const store = new SharedLocationStore();
  addHierarchy(store);
  store.setEntityLocation({ entityId: 'exact-041', ownerSubjectId: 'owner-041', entityType: 'facility', administrativeAreaIds: ['nairobi-city'], latitude: -1.28, longitude: 36.8, precision: 'exact' });
  store.setEntityLocation({ entityId: 'hidden-041', ownerSubjectId: 'owner-041', entityType: 'facility', administrativeAreaIds: ['nairobi-city'], latitude: -1.28, longitude: 36.8, precision: 'hidden' });

  assert.equal(store.viewEntityLocation('exact-041', { requesterSubjectId: 'stranger', roles: ['location_viewer'] }).status, 'unauthorized');
  assert.equal(store.viewEntityLocation('hidden-041', { requesterSubjectId: 'owner-041' }).status, 'visible');
  assert.equal(store.viewEntityLocation('missing-041').status, 'missing');
});

test('prompt 041 provider adapters stay explicitly unconfigured', async () => {
  const geolocation = new UnconfiguredGeolocationAdapter();
  const map = new UnconfiguredMapAdapter();
  const directions = new UnconfiguredDirectionsAdapter();

  assert.deepEqual(await geolocation.activate({ consent: true }), { status: 'unconfigured' });
  assert.deepEqual(await geolocation.activate({ consent: false }), { status: 'consent_required' });
  assert.deepEqual(await map.search({ latitude: -1.28, longitude: 36.8, radiusMeters: 1000 }), { status: 'unconfigured', locations: [] });
  assert.deepEqual(await directions.route({ latitude: -1.28, longitude: 36.8, destinationEntityId: 'facility-041' }), { status: 'unconfigured' });
  await assert.rejects(() => geolocation.activate({ consent: true, fallbackToIp: false, latitude: 91 }), /coordinates are invalid/i);
});

test('prompt 041 source discloses geospatial, map and directions gaps', async () => {
  const source = await readFile(new URL('../src/location/index.ts', import.meta.url), 'utf8');
  assert.match(source, /UnconfiguredGeolocationAdapter/);
  assert.match(source, /UnconfiguredMapAdapter/);
  assert.match(source, /UnconfiguredDirectionsAdapter/);
  assert.doesNotMatch(source, /mapbox live|geolocation live|directions live/i);
});

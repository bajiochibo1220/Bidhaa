import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  SharedLocationStore,
  UnconfiguredGeocodingAdapter,
} from '../src/location/index.ts';

function addBaseLocationData(store) {
  store.addArea({ areaId: 'kenya', name: 'Kenya', level: 'country', type: 'country' });
  store.addArea({ areaId: 'nairobi', name: 'Nairobi', level: 'city', type: 'city', parentAreaId: 'kenya' });
  store.addLandmark({
    landmarkId: 'kencom', name: 'Kencom', aliases: ['Kencom House'], type: 'transport',
    latitude: -1.2841, longitude: 36.8253, radiusMeters: 300, parentAreaId: 'nairobi',
    popularity: 90, verified: true,
  });
}

test('prompt 040 hierarchy, administrative areas, landmark types and entity landmarks are typed', () => {
  const store = new SharedLocationStore();
  addBaseLocationData(store);

  assert.equal(store.getArea('nairobi')?.parentAreaId, 'kenya');
  assert.equal(store.getLandmark('kencom')?.type, 'transport');

  store.setEntityLocation({
    entityId: 'clinic-040', ownerSubjectId: 'owner-040', administrativeAreaIds: ['kenya', 'nairobi'],
    latitude: -1.2842, longitude: 36.8254, plusCode: 'QH8X+XQ', what3words: 'index.home.raft',
    directions: 'Inside Kencom precinct', precision: 'exact',
  });
  store.addEntityLandmark({ entityId: 'clinic-040', landmarkId: 'kencom', relation: 'near' });

  assert.equal(store.listEntityLandmarks('clinic-040')[0]?.relation, 'near');
  assert.equal(store.findLandmarksByName('Kencom House')[0]?.landmarkId, 'kencom');
});

test('prompt 040 exact precision requires owner or authorized location role', () => {
  const store = new SharedLocationStore();
  addBaseLocationData(store);
  store.setEntityLocation({ entityId: 'clinic-exact', ownerSubjectId: 'owner-040', administrativeAreaIds: ['nairobi'], latitude: -1.2842, longitude: 36.8254, precision: 'exact' });

  assert.equal(store.viewEntityLocation('clinic-exact', { requesterSubjectId: 'owner-040' }).status, 'visible');
  assert.equal(store.viewEntityLocation('clinic-exact', { requesterSubjectId: 'admin', roles: ['location_admin'] }).status, 'visible');
  assert.equal(store.viewEntityLocation('clinic-exact', { requesterSubjectId: 'stranger', roles: ['location_viewer'] }).status, 'unauthorized');
});

test('prompt 040 approximate precision rounds coordinates and requires authentication', () => {
  const store = new SharedLocationStore();
  addBaseLocationData(store);
  store.setEntityLocation({ entityId: 'clinic-approx', ownerSubjectId: 'owner-040', administrativeAreaIds: ['nairobi'], latitude: -1.28423, longitude: 36.82546, precision: 'approximate' });

  const anonymous = store.viewEntityLocation('clinic-approx');
  assert.equal(anonymous.status, 'unauthorized');

  const viewer = store.viewEntityLocation('clinic-approx', { requesterSubjectId: 'viewer-040' });
  assert.equal(viewer.status, 'visible');
  if (viewer.status === 'visible') {
    assert.equal(viewer.location.latitude, -1.28);
    assert.equal(viewer.location.longitude, 36.83);
  }
});

test('prompt 040 landmark precision omits exact location fields', () => {
  const store = new SharedLocationStore();
  addBaseLocationData(store);
  store.setEntityLocation({ entityId: 'clinic-landmark', administrativeAreaIds: ['nairobi'], latitude: -1.2842, longitude: 36.8254, plusCode: 'QH8X+XQ', what3words: 'index.home.raft', directions: 'Near Kencom', precision: 'landmark' });

  const view = store.viewEntityLocation('clinic-landmark');
  assert.equal(view.status, 'visible');
  if (view.status === 'visible') {
    assert.equal('latitude' in view.location, false);
    assert.equal('longitude' in view.location, false);
    assert.equal('plusCode' in view.location, false);
    assert.equal('what3words' in view.location, false);
  }
});

test('prompt 040 hidden precision and missing records do not leak location', () => {
  const store = new SharedLocationStore();
  addBaseLocationData(store);
  store.setEntityLocation({ entityId: 'clinic-hidden', ownerSubjectId: 'owner-040', administrativeAreaIds: ['nairobi'], latitude: -1.2842, longitude: 36.8254, precision: 'hidden' });

  assert.equal(store.viewEntityLocation('clinic-hidden', { requesterSubjectId: 'stranger' }).status, 'unauthorized');
  assert.equal(store.viewEntityLocation('clinic-hidden', { requesterSubjectId: 'owner-040' }).status, 'visible');
  assert.equal(store.viewEntityLocation('missing-040').status, 'missing');
});

test('prompt 040 invalid and unauthorized entity operations are explicit', () => {
  const store = new SharedLocationStore();

  assert.throws(() => store.addArea({ areaId: 'bad', name: 'Bad', level: 'ward', type: 'city' }), /must match/);
  assert.throws(() => store.setEntityLocation({ entityId: 'bad-coordinates', administrativeAreaIds: [], latitude: -91, longitude: 36 }), /coordinates are invalid/i);
  assert.throws(() => store.setEntityLocation({ entityId: 'pair-required', administrativeAreaIds: [], latitude: -1.2 }), /provided together/);
  assert.throws(() => store.addEntityLandmark({ entityId: 'missing-location', landmarkId: 'missing-landmark', relation: 'near' }), /Unknown entity location/);
});

test('prompt 040 geocoding adapter boundary remains unconfigured', async () => {
  const adapter = new UnconfiguredGeocodingAdapter();

  assert.deepEqual(await adapter.geocode({ query: 'Nairobi' }), { status: 'unconfigured', locations: [] });
  assert.deepEqual(await adapter.reverseGeocode(-1.2842, 36.8254), { status: 'unconfigured' });
  await assert.rejects(() => adapter.geocode({ query: '  ' }), /Geocoding query is required/);
  await assert.rejects(() => adapter.reverseGeocode(-91, 36), /coordinates are invalid/i);
});

test('prompt 040 source makes no live geocoder success claim', async () => {
  const source = await readFile(new URL('../src/location/index.ts', import.meta.url), 'utf8');
  assert.match(source, /UnconfiguredGeocodingAdapter/);
  assert.match(source, /status: 'unconfigured'/);
  assert.doesNotMatch(source, /live geocoder|geocoding live|geocode provider connected/i);
});

import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

import { OneDirectory } from '../src/aggregation/index.ts';
import { buildSideBySideComparison } from '../src/comparison/index.ts';
import { parseDirectoryAggregationIntent } from '../src/aggregation/index.ts';
import { SharedSearchStore } from '../src/search/index.ts';
import { GET as getCategoryDirectory } from '../../../apps/web/app/api/aggregation/[category]/route.ts';
import { GET as getCategoryBestOf } from '../../../apps/web/app/api/aggregation/[category]/best-of/route.ts';
import { POST as postBestOf } from '../../../apps/web/app/api/aggregation/best-of/route.ts';
import { GET as getSearch } from '../../../apps/web/app/api/search/route.ts';

async function withDemoDirectory(operation) {
  const previous = process.env.BIDHAALINK_DIRECTORY_MODE;
  process.env.BIDHAALINK_DIRECTORY_MODE = 'demo';
  try {
    return await operation();
  } finally {
    if (previous === undefined) delete process.env.BIDHAALINK_DIRECTORY_MODE;
    else process.env.BIDHAALINK_DIRECTORY_MODE = previous;
  }
}

test('Prompt 077 category directory filters sorts and best-of lists', () => {
  const directory = new OneDirectory();
  directory.register({ id: 'bank-a', name: 'A Bank', category: 'bank', location: 'Nairobi', rating: 4.8, distanceKm: 2, specialties: ['Retail'], availability: 'available', verification: 'verified' });
  directory.register({ id: 'bank-b', name: 'B Bank', category: 'bank', location: 'Mombasa', rating: 4.5, distanceKm: 5, specialties: ['Business'], availability: 'limited', verification: 'verified' });
  assert.equal(directory.search({ category: 'bank', location: 'Nairobi' }).length, 1);
  assert.equal(directory.search({ category: 'bank', sort: 'name' })[0].name, 'A Bank');
  assert.equal(directory.bestOf('bank', 10).length, 2);
});

test('Prompt 077 comparison accepts 2-4 entities and rejects invalid counts', () => {
  const directory = new OneDirectory();
  directory.register({ id: 'a', name: 'A', category: 'hospital', location: 'Nairobi', rating: 4.5, specialties: ['Cardiology'], availability: 'available', verification: 'verified' });
  directory.register({ id: 'b', name: 'B', category: 'hospital', location: 'Nairobi', rating: 4.2, specialties: ['Cardiology'], availability: 'limited', verification: 'verified' });
  assert.equal(directory.compare(['a', 'b']).length, 2);
  assert.throws(() => directory.compare(['a']), /between 2 and 4/);
  assert.throws(() => directory.compare(['a', 'a']), /distinct/);
  const sideBySide = buildSideBySideComparison([
    { entityId: 'a', attributes: [{ name: 'Rating', value: 4.5 }] },
    { entityId: 'b', attributes: [{ name: 'Rating', value: 4.2 }] },
  ]);
  assert.deepEqual(sideBySide, [['Rating', [4.5, 4.2], true]]);
});

test('Prompt 077 category API applies all supported filters and labels fixture data', async () => {
  await withDemoDirectory(async () => {
    const response = await getCategoryDirectory(
      new Request('http://localhost/api/aggregation/bank?minRating=4.5&verification=verified&sort=alphabet&specialty=Retail&availability=available&country=Kenya&countryCode=KE&region=Nairobi&location=Nairobi'),
      { params: Promise.resolve({ category: 'bank' }) },
    );
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.deepEqual(body.entities.map((entity) => entity.id), ['equity']);
    assert.equal(body.dataSource, 'demo-fixtures');
    assert.equal(body.complete, false);
    assert.equal(body.event, 'aggregation.viewed');
    assert.equal(body.eventRecorded, false);
  });
});

test('Prompt 077 category API rejects invalid filters instead of silently ignoring them', async () => {
  await withDemoDirectory(async () => {
    for (const query of ['?minRating=high', '?availability=unknown', '?sort=unknown', '?minPrice=20&maxPrice=10', '?sort=price', '?sort=distance']) {
      const response = await getCategoryDirectory(
        new Request(`http://localhost/api/aggregation/bank${query}`),
        { params: Promise.resolve({ category: 'bank' }) },
      );

      assert.equal(response.status, 400, query);
      assert.equal((await response.json()).code, 'VALIDATION', query);
    }
  });
});

test('Prompt 077 aggregation search extracts supported category, location, landmark and specialty intents', () => {
  assert.deepEqual(parseDirectoryAggregationIntent('all banks in Kenya')?.filters, {
    category: 'bank',
    country: 'Kenya',
    sort: 'name',
  });
  assert.equal(parseDirectoryAggregationIntent('all banks in Kenya')?.searchQuery, 'kenya');
  assert.deepEqual(parseDirectoryAggregationIntent('all universities with PhD in AI')?.filters, {
    category: 'university',
    specialties: ['phd', 'ai'],
    sort: 'name',
  });
  assert.equal(parseDirectoryAggregationIntent('all universities with PhD in AI')?.searchQuery, 'phd ai');
  assert.deepEqual(parseDirectoryAggregationIntent('all hospitals with cardiology near Safaricom House')?.filters, {
    category: 'hospital',
    specialties: ['cardiology'],
    landmark: 'Safaricom House',
    sort: 'name',
  });
  assert.equal(parseDirectoryAggregationIntent('all hospitals with cardiology near Safaricom House')?.searchQuery, 'cardiology safaricom house');
  const bestOf = parseDirectoryAggregationIntent('top 10 banks in Kenya');
  assert.equal(bestOf?.bestOf, true);
  assert.equal(bestOf?.limit, 10);
  assert.equal(bestOf?.category, 'bank');
  assert.equal(bestOf?.filters.country, 'Kenya');
  assert.equal(parseDirectoryAggregationIntent('top 3 banks in Kenya')?.limit, 3);
  assert.equal(parseDirectoryAggregationIntent('top 0 banks in Kenya'), null);
  assert.equal(parseDirectoryAggregationIntent('best hospitals in Nairobi')?.filters.region, 'Nairobi');
});

test('Prompt 077 search kernel aggregation returns every match alphabetically beyond the ordinary result limit', () => {
  const search = new SharedSearchStore();
  for (let index = 0; index < 25; index++) {
    const title = `Bank ${String(25 - index).padStart(2, '0')}`;
    search.indexEntity({
      entityId: `bank-${index}`,
      type: 'business',
      title,
      description: 'Kenya financial services',
      category: 'bank',
      verified: true,
      publishedAt: new Date().toISOString(),
      visibility: 'public',
      searchableText: 'bank Kenya',
    });
  }

  const results = search.search({ query: 'Kenya', category: 'bank', aggregation: true, limit: 1 });
  assert.equal(results.length, 25);
  assert.equal(results[0].entity.title, 'Bank 01');
  assert.equal(results[24].entity.title, 'Bank 25');
});

test('Prompt 077 API routes aggregation searches through the shared search kernel', async () => {
  await withDemoDirectory(async () => {
    const banks = await getSearch(new Request('http://localhost/api/search?q=all%20banks%20in%20Kenya'));
    const bankPayload = await banks.json();
    assert.equal(banks.status, 200);
    assert.equal(bankPayload.aggregation, true);
    assert.deepEqual(bankPayload.entities.map((entity) => entity.title), ['Equity Bank', 'KCB']);
    assert.equal(bankPayload.dataSource, 'demo-fixtures');
    assert.equal(bankPayload.complete, false);

    const topBanks = await getSearch(new Request('http://localhost/api/search?q=top%2010%20banks%20in%20Kenya'));
    const topBankPayload = await topBanks.json();
    assert.equal(topBankPayload.bestOf, true);
    assert.deepEqual(topBankPayload.entities.map((entity) => entity.title), ['Equity Bank', 'KCB']);

    const bestHospitals = await getSearch(new Request('http://localhost/api/search?q=best%20hospitals%20in%20Nairobi'));
    const bestHospitalPayload = await bestHospitals.json();
    assert.equal(bestHospitalPayload.bestOf, true);
    assert.deepEqual(bestHospitalPayload.entities.map((entity) => entity.title), [
      'Aga Khan Hospital',
      'Demo Cardiology Hospital',
    ]);

    const universities = await getSearch(new Request('http://localhost/api/search?q=all%20universities%20with%20PhD%20in%20AI'));
    const universityPayload = await universities.json();
    assert.deepEqual(universityPayload.entities.map((entity) => entity.title), ['University of Nairobi']);

    const nearbyHospital = await getSearch(new Request('http://localhost/api/search?q=all%20hospitals%20with%20cardiology%20near%20Safaricom%20House'));
    const nearbyPayload = await nearbyHospital.json();
    assert.deepEqual(nearbyPayload.entities.map((entity) => entity.title), ['Demo Cardiology Hospital']);
  });
});

test('Prompt 077 migration persists directory fields and curated best-of entries', () => {
  const schema = readFileSync(new URL('../../../packages/database/prisma/schema.prisma', import.meta.url), 'utf8');
  const migration = readFileSync(new URL('../../../packages/database/prisma/migrations/20261216000100_prompt077_directory/migration.sql', import.meta.url), 'utf8');

  for (const field of ['countryName', 'latitude', 'longitude', 'rating', 'price', 'currency', 'specialties', 'attributes', 'availability', 'verification', 'isPublished']) {
    assert.match(schema, new RegExp(`\\b${field}\\b`), `missing model field ${field}`);
    assert.match(migration, new RegExp(`"${field}"`), `missing migrated column ${field}`);
  }
  assert.match(schema, /model DirectoryBestOfList/);
  assert.match(schema, /model DirectoryBestOfEntry/);
  assert.match(schema, /model DirectoryAnalyticsEvent/);
  assert.match(migration, /DirectoryBestOfEntry_listId_fkey/);
  assert.match(migration, /CREATE TABLE "DirectoryAnalyticsEvent"/);
});

test('Prompt 077 price filtering excludes directory entries without price data', () => {
  const directory = new OneDirectory();
  directory.register({ id: 'priced', name: 'Priced', category: 'bank', location: 'Nairobi', rating: 4.8, price: 250, currency: 'KES', specialties: [], availability: 'available', verification: 'verified' });
  directory.register({ id: 'unpriced', name: 'Unpriced', category: 'bank', location: 'Nairobi', rating: 4.8, specialties: [], availability: 'available', verification: 'verified' });
  directory.register({ id: 'priced-usd', name: 'Priced USD', category: 'bank', location: 'Nairobi', rating: 4.8, price: 25, currency: 'USD', specialties: [], availability: 'available', verification: 'verified' });

  assert.deepEqual(directory.search({ minimumPrice: 200, maximumPrice: 300, currency: 'KES' }).map((entity) => entity.id), ['priced']);
  assert.throws(() => directory.search({ sort: 'price' }), /currency filter/);
  assert.throws(() => directory.search({ minimumPrice: 400, maximumPrice: 300 }), /cannot exceed/);
});

test('Prompt 077 best-of API and directory UI disclose incomplete fixture data', async () => {
  await withDemoDirectory(async () => {
    const bestOfResponse = await getCategoryBestOf(
      new Request('http://localhost/api/aggregation/bank/best-of'),
      { params: Promise.resolve({ category: 'bank' }) },
    );
    const bestOf = await bestOfResponse.json();
    const page = readFileSync(new URL('../../../apps/web/app/directory/[category]/page.tsx', import.meta.url), 'utf8');

    assert.equal(bestOf.dataSource, 'demo-fixtures');
    assert.equal(bestOf.complete, false);
    assert.equal(bestOf.event, 'aggregation.best_of.viewed');
    assert.equal(bestOf.eventRecorded, false);
    assert.match(page, /not a complete or authoritative directory/);

    const limited = await getCategoryBestOf(
      new Request('http://localhost/api/aggregation/bank/best-of?limit=1&country=Kenya'),
      { params: Promise.resolve({ category: 'bank' }) },
    );
    assert.deepEqual((await limited.json()).entities.map((entity) => entity.id), ['equity']);

    const invalidLimit = await getCategoryBestOf(
      new Request('http://localhost/api/aggregation/bank/best-of?limit=0'),
      { params: Promise.resolve({ category: 'bank' }) },
    );
    assert.equal(invalidLimit.status, 400);
  });
});

test('Prompt 077 admin curation stays disabled until trusted authentication exists', async () => {
  const response = await postBestOf(new Request('http://localhost/api/aggregation/best-of', {
    method: 'POST',
    headers: { 'x-bidhaalink-role': 'admin' },
  }));
  const body = await response.json();

  assert.equal(response.status, 503);
  assert.equal(body.code, 'AUTH_UNCONFIGURED');
});

test('Prompt 077 directory APIs refuse implicit fixture fallback when no data source is configured', async () => {
  await withDemoDirectory(async () => {
    const mode = process.env.BIDHAALINK_DIRECTORY_MODE;
    delete process.env.BIDHAALINK_DIRECTORY_MODE;
    try {
      const response = await getCategoryDirectory(
        new Request('http://localhost/api/aggregation/bank'),
        { params: Promise.resolve({ category: 'bank' }) },
      );
      assert.equal(response.status, 503);
      assert.equal((await response.json()).code, 'DIRECTORY_UNAVAILABLE');
    } finally {
      process.env.BIDHAALINK_DIRECTORY_MODE = mode;
    }
  });
});

test('Prompt 077 published best-of lists exclude unpublished and wrong-category entities', async () => {
  const runtime = globalThis;
  const previousDatabase = runtime.bidhaalinkDirectoryDatabase;
  const previousDatabaseUrl = process.env.DATABASE_URL;
  const findFirstCalls = [];
  const entity = (id, category, isPublished) => ({
    id,
    name: id,
    category,
    location: 'Nairobi',
    countryName: 'Kenya',
    countryCode: 'KE',
    region: 'Nairobi',
    landmark: null,
    latitude: null,
    longitude: null,
    rating: 4.5,
    price: null,
    currency: null,
    specialties: [],
    availability: 'available',
    verification: 'verified',
    attributes: {},
    isPublished,
  });
  runtime.bidhaalinkDirectoryDatabase = {
    directoryBestOfList: {
      findFirst: async (input) => {
        findFirstCalls.push(input);
        return {
          entries: [
            { entity: entity('published-bank', 'bank', true) },
            { entity: entity('unpublished-bank', 'bank', false) },
            { entity: entity('published-hospital', 'hospital', true) },
          ],
        };
      },
    },
    directoryAnalyticsEvent: { create: async () => ({}) },
  };
  process.env.DATABASE_URL = 'postgresql://test:test@localhost:5432/test';
  delete process.env.BIDHAALINK_DIRECTORY_MODE;

  try {
    const response = await getCategoryBestOf(
      new Request('http://localhost/api/aggregation/bank/best-of'),
      { params: Promise.resolve({ category: 'bank' }) },
    );
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.deepEqual(body.entities.map((item) => item.id), ['published-bank']);
    assert.deepEqual(findFirstCalls[0].include.entries.where.entity, {
      isPublished: true,
      category: { equals: 'bank', mode: 'insensitive' },
    });
  } finally {
    if (previousDatabase === undefined) delete runtime.bidhaalinkDirectoryDatabase;
    else runtime.bidhaalinkDirectoryDatabase = previousDatabase;
    if (previousDatabaseUrl === undefined) delete process.env.DATABASE_URL;
    else process.env.DATABASE_URL = previousDatabaseUrl;
  }
});

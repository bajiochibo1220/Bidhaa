import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { SharedSearchStore, UnconfiguredSearchProviderAdapter } from '../src/search/index.ts';

const webRoot = new URL('../../../apps/web/app/', import.meta.url);

function indexPromptFixtures(search) {
  search.indexEntity({
    entityId: 'hospital-safaricom-039', type: 'service', title: 'Aga Khan Hospital',
    description: 'Hospital with emergency and cardiology care near Safaricom', category: 'health',
    keywords: ['hospital', 'cardiology', 'emergency'], synonyms: ['medical facility'],
    location: { country: 'Kenya', region: 'Nairobi', landmark: 'Safaricom' },
    locationText: 'Nairobi, Kenya', rating: 4.8, verified: true,
    publishedAt: '2026-12-01T00:00:00.000Z', visibility: 'public',
    searchableText: 'aga khan hospital cardiology emergency safaricom nairobi kenya',
  });
  search.indexEntity({
    entityId: 'lawyer-039', type: 'service', title: 'Jane Smith Legal Practice',
    description: 'Professional legal counsel', category: 'professional-services',
    keywords: ['lawyer', 'legal'], synonyms: ['attorney'],
    location: { country: 'Kenya', region: 'Nairobi' }, locationText: 'Nairobi, Kenya',
    rating: 4.9, verified: true, publishedAt: '2026-12-01T00:00:00.000Z',
    visibility: 'public', searchableText: 'lawyer attorney jane smith legal professional services kenya',
  });
  search.indexEntity({
    entityId: 'bank-039', type: 'business', title: 'Maua Bank Kenya',
    description: 'Retail and business banking', category: 'fintech',
    keywords: ['banks', 'bank'], synonyms: ['financial institution'],
    location: { country: 'Kenya', region: 'Nairobi' }, locationText: 'Nairobi, Kenya',
    rating: 4.7, verified: true, publishedAt: '2026-12-01T00:00:00.000Z',
    visibility: 'public', searchableText: 'all banks kenya maua bank financial institution nairobi',
  });
}

test('prompt 039 search boundary recognizes landmark, professional services and all banks', () => {
  const search = new SharedSearchStore();
  indexPromptFixtures(search);

  const landmark = search.search({ query: 'hospital near Safaricom', nearLandmark: 'Safaricom', country: 'Kenya' });
  assert.equal(landmark[0]?.entity.entityId, 'hospital-safaricom-039');

  const lawyer = search.search({ query: 'lawyer', category: 'professional-services' });
  assert.equal(lawyer[0]?.entity.category, 'professional-services');
  assert.equal(lawyer[0]?.explanation.some((line) => line.includes('synonym match') || line.includes('keyword match') || line.includes('title match')), true);

  const banks = search.discoverAcrossCategories({ query: 'all banks in Kenya', country: 'Kenya' });
  assert.equal(banks.some((result) => result.entity.entityId === 'bank-039'), true);
});

test('prompt 039 provider and live-index boundary remains unconfigured', async () => {
  const provider = new UnconfiguredSearchProviderAdapter();
  assert.deepEqual(await provider.search({ query: 'hospital' }), { status: 'unconfigured', results: [] });
  assert.equal((await provider.index({ entityId: 'none', type: 'post', title: 'Not indexed', description: '', category: 'social', publishedAt: '2026-12-14T00:00:00.000Z', visibility: 'public', verified: false, searchableText: 'not indexed' })).status, 'unconfigured');
});

test('prompt 039 web route provides accessible search layout and honest demo states', async () => {
  const page = await readFile(new URL('search/page.tsx', webRoot), 'utf8');
  const css = await readFile(new URL('globals.css', webRoot), 'utf8');

  assert.match(page, /<h1[^>]*>Search<\/h1>/);
  assert.match(page, /aria-label="Search query"/);
  assert.match(page, /Category/);
  assert.match(page, /Location/);
  assert.match(page, /role="status"/);
  assert.match(page, /No matching results/);
  assert.match(page, /Searching/);
  assert.match(page, /General search still uses local demonstration fixtures/);
  assert.match(page, /Category aggregation queries published directory records/);
  assert.doesNotMatch(page, /live (indexing|provider|search) results|indexed live/i);
  assert.match(css, /\.search-page/);
  assert.match(css, /\.search-layout/);
  assert.match(css, /@media \(max-width: 640px\)/);
});

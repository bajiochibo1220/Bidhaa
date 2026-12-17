import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

import { buildSideBySideComparison } from '../src/comparison/index.ts';
import { POST as postComparison } from '../../../apps/web/app/api/aggregation/compare/route.ts';
import { responseError } from '../../../apps/web/app/useAggregation.ts';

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

test('Prompt 078 side-by-side comparison highlights differences', () => {
  const comparison = buildSideBySideComparison([
    { entityId: 'equity', attributes: [{ name: 'Founded', value: 1984 }, { name: 'Branches', value: 180 }] },
    { entityId: 'kcb', attributes: [{ name: 'Founded', value: 1896 }, { name: 'Branches', value: 200 }] },
  ]);
  assert.equal(comparison[0][1][0], 1984);
  assert.equal(comparison[0][1][1], 1896);
  assert.equal(comparison[0][2], true);
  assert.equal(comparison[1][1][1], 200);
  assert.equal(comparison[1][2], true);
});

test('Prompt 078 comparison includes attributes unique to later entities and marks only differing rows', () => {
  const comparison = buildSideBySideComparison([
    { entityId: 'a', attributes: [{ name: 'Rating', value: 4.5 }] },
    { entityId: 'b', attributes: [{ name: 'Rating', value: 4.5 }, { name: 'Specialty', value: ['AI'] }] },
  ]);

  assert.deepEqual(comparison, [
    ['Rating', [4.5, 4.5], false],
    ['Specialty', [null, ['AI']], true],
  ]);
});

test('Prompt 078 client surfaces directory API errors and includes HTTP status for invalid error bodies', async () => {
  assert.equal(
    (await responseError(Response.json({ error: 'Configure DATABASE_URL', code: 'DIRECTORY_UNAVAILABLE' }, { status: 503 }), 'Fallback')).message,
    'Configure DATABASE_URL',
  );
  assert.equal(
    (await responseError(new Response('not-json', { status: 503 }), 'Could not load directory')).message,
    'Could not load directory (HTTP 503)',
  );
});

test('Prompt 078 directory UI exposes save share and compare flows', () => {
  const page = readFileSync(new URL('../../../apps/web/app/directory/page.tsx', import.meta.url), 'utf8');
  const categoryPage = readFileSync(new URL('../../../apps/web/app/directory/[category]/page.tsx', import.meta.url), 'utf8');
  assert.match(page, /redirect\('\/directory\/bank'\)/);
  assert.match(categoryPage, /Category directory/);
  assert.match(categoryPage, /Minimum rating/);
  assert.match(categoryPage, /Minimum price/);
  assert.match(categoryPage, /Availability/);
  assert.match(categoryPage, /Verification/);
  assert.match(categoryPage, /origin latitude/i);
  assert.match(categoryPage, /directory-view-\$\{view\}/);
  assert.match(categoryPage, /Map tiles are not configured/);
  assert.match(categoryPage, /<table>/);
  assert.match(categoryPage, /different/);
  assert.match(categoryPage, /localStorage/);
  assert.match(categoryPage, /clipboard/);
});

test('Prompt 078 comparison API returns real demo attributes and rejects missing entities', async () => {
  await withDemoDirectory(async () => {
    const response = await postComparison(new Request('http://localhost/api/aggregation/compare', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ids: ['equity', 'kcb'] }),
    }));
    const result = await response.json();

    assert.equal(response.status, 200);
    assert.deepEqual(result.entityIds, ['equity', 'kcb']);
    assert.equal(result.dataSource, 'demo-fixtures');
    assert.equal(result.complete, false);
    assert.equal(result.event, 'aggregation.compared');
    assert.equal(result.eventRecorded, false);
    assert.deepEqual(result.entityNames, ['Equity Bank', 'KCB']);
    assert.ok(result.comparison.some(([name]) => name === 'Location'));
    assert.ok(result.comparison.some(([name]) => name === 'Rating'));
    assert.ok(result.comparison.some(([name, values, differs]) =>
      name === 'Branches' && values[0] === 180 && values[1] === 200 && differs));
    assert.ok(result.comparison.some(([name, values, differs]) =>
      name === 'Monthly Fee' && values[0].amount === 200 && values[1].amount === 150 && differs));
    assert.ok(result.comparison.some(([, , differs]) => differs));

    const missing = await postComparison(new Request('http://localhost/api/aggregation/compare', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ids: ['equity', 'unknown'] }),
    }));
    assert.equal(missing.status, 404);
    assert.equal((await missing.json()).code, 'NOT_FOUND');
  });
});

test('Prompt 078 comparison API rejects null and duplicate id requests', async () => {
  await withDemoDirectory(async () => {
    for (const body of ['null', JSON.stringify({ ids: ['equity', 'equity'] })]) {
      const response = await postComparison(new Request('http://localhost/api/aggregation/compare', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body,
      }));
      assert.equal(response.status, 400);
    }
  });
});

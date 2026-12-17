'use client';

import { use, useEffect, useState, type FormEvent } from 'react';
import { useBestOfLists, useCategoryDirectory, useCompare } from '../../useAggregation';

type DirectoryView = 'list' | 'grid' | 'map';

interface SavedComparison {
  readonly category: string;
  readonly entityIds: readonly string[];
  readonly savedAt: string;
}

function displayValue(value: unknown): string {
  if (value === null) return 'Not provided';
  return typeof value === 'string' ? value : JSON.stringify(value) ?? 'Not provided';
}

function readSavedComparisons(): readonly SavedComparison[] {
  const raw = window.localStorage.getItem('bidhaalink-comparisons');
  if (!raw) return [];
  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed)) throw new TypeError('Saved comparison data is invalid');
  return parsed.filter((item): item is SavedComparison =>
    typeof item === 'object' &&
    item !== null &&
    'category' in item &&
    typeof item.category === 'string' &&
    'entityIds' in item &&
    Array.isArray(item.entityIds) &&
    item.entityIds.every((id: unknown) => typeof id === 'string') &&
    'savedAt' in item &&
    typeof item.savedAt === 'string');
}

export default function CategoryDirectoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = use(params);
  const [view, setView] = useState<DirectoryView>('list');
  const [selectedIds, setSelectedIds] = useState<readonly string[]>([]);
  const [filters, setFilters] = useState<Readonly<Record<string, string>>>({});
  const [draftFilters, setDraftFilters] = useState({
    location: '',
    country: '',
    specialty: '',
    minimumRating: '',
    minimumPrice: '',
    maximumPrice: '',
    currency: '',
    availability: '',
    verification: '',
    sort: 'name',
    originLatitude: '',
    originLongitude: '',
  });
  const [savedComparisons, setSavedComparisons] = useState<readonly SavedComparison[]>([]);
  const [actionStatus, setActionStatus] = useState('');
  const directory = useCategoryDirectory(category, filters);
  const bestOf = useBestOfLists(category);
  const compare = useCompare(selectedIds);

  useEffect(() => {
    try {
      setSavedComparisons(readSavedComparisons());
    } catch {
      setActionStatus('Saved comparisons could not be read from this browser.');
    }
  }, []);

  useEffect(() => {
    const sharedIds = new URLSearchParams(window.location.search).get('compare')?.split(',') ?? [];
    const distinctIds = [...new Set(sharedIds.filter(Boolean))];
    if (distinctIds.length >= 2 && distinctIds.length <= 4) setSelectedIds(distinctIds);
  }, [category]);

  const applyFilters = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextFilters: Record<string, string> = {};
    for (const [key, value] of Object.entries(draftFilters)) {
      if (typeof value === 'string' && value.trim()) nextFilters[key] = value.trim();
    }
    setFilters(nextFilters);
  };

  const toggleComparison = (entityId: string, selected: boolean) => {
    setSelectedIds((current) => selected
      ? current.length < 4 ? [...current, entityId] : current
      : current.filter((id) => id !== entityId));
    setActionStatus('');
  };

  const saveComparison = () => {
    const comparison: SavedComparison = {
      category,
      entityIds: selectedIds,
      savedAt: new Date().toISOString(),
    };
    const updated = [...savedComparisons, comparison];
    try {
      window.localStorage.setItem('bidhaalink-comparisons', JSON.stringify(updated));
      setSavedComparisons(updated);
      setActionStatus('Comparison saved in this browser.');
    } catch {
      setActionStatus('Could not save this comparison in the browser.');
    }
  };

  const shareComparison = async () => {
    const url = new URL(`/directory/${encodeURIComponent(category)}`, window.location.origin);
    url.searchParams.set('compare', selectedIds.join(','));
    try {
      if (!navigator.clipboard) throw new Error('Clipboard access is unavailable');
      await navigator.clipboard.writeText(url.toString());
      setActionStatus('Comparison link copied.');
    } catch {
      setActionStatus('Could not copy the comparison link. Check browser clipboard permissions.');
    }
  };

  return (
    <section className="directory-page" aria-labelledby="category-directory-title">
      <header>
        <p className="eyebrow">Category directory</p>
        <h1 id="category-directory-title">All {category}s</h1>
      </header>

      <form className="directory-filters" onSubmit={applyFilters}>
        <label>
          Location
          <input value={draftFilters.location} onChange={(event) => setDraftFilters({ ...draftFilters, location: event.target.value })} />
        </label>
        <label>
          Country
          <input value={draftFilters.country} onChange={(event) => setDraftFilters({ ...draftFilters, country: event.target.value })} />
        </label>
        <label>
          Specialty
          <input value={draftFilters.specialty} onChange={(event) => setDraftFilters({ ...draftFilters, specialty: event.target.value })} />
        </label>
        <label>
          Minimum rating
          <input type="number" min="0" max="5" step="0.1" value={draftFilters.minimumRating} onChange={(event) => setDraftFilters({ ...draftFilters, minimumRating: event.target.value })} />
        </label>
        <label>
          Minimum price
          <input type="number" min="0" step="0.01" value={draftFilters.minimumPrice} onChange={(event) => setDraftFilters({ ...draftFilters, minimumPrice: event.target.value })} />
        </label>
        <label>
          Maximum price
          <input type="number" min="0" step="0.01" value={draftFilters.maximumPrice} onChange={(event) => setDraftFilters({ ...draftFilters, maximumPrice: event.target.value })} />
        </label>
        <label>
          Currency (required for price filtering/sort)
          <input
            maxLength={3}
            placeholder="KES"
            required={draftFilters.sort === 'price' || draftFilters.minimumPrice.length > 0 || draftFilters.maximumPrice.length > 0}
            value={draftFilters.currency}
            onChange={(event) => setDraftFilters({ ...draftFilters, currency: event.target.value.toUpperCase() })}
          />
        </label>
        <label>
          Availability
          <select value={draftFilters.availability} onChange={(event) => setDraftFilters({ ...draftFilters, availability: event.target.value })}>
            <option value="">Any availability</option>
            <option value="available">Available</option>
            <option value="limited">Limited</option>
            <option value="unavailable">Unavailable</option>
          </select>
        </label>
        <label>
          Verification
          <select value={draftFilters.verification} onChange={(event) => setDraftFilters({ ...draftFilters, verification: event.target.value })}>
            <option value="">Any verification</option>
            <option value="verified">Verified</option>
            <option value="unverified">Unverified</option>
          </select>
        </label>
        <label>
          Sort
          <select value={draftFilters.sort} onChange={(event) => setDraftFilters({ ...draftFilters, sort: event.target.value })}>
            <option value="name">Alphabetical</option>
            <option value="relevance">Relevance</option>
            <option value="distance">Distance</option>
            <option value="rating">Rating</option>
            <option value="price">Price</option>
          </select>
        </label>
        {draftFilters.sort === 'distance' && (
          <>
            <label>
              Origin latitude
              <input type="number" min="-90" max="90" step="any" required value={draftFilters.originLatitude} onChange={(event) => setDraftFilters({ ...draftFilters, originLatitude: event.target.value })} />
            </label>
            <label>
              Origin longitude
              <input type="number" min="-180" max="180" step="any" required value={draftFilters.originLongitude} onChange={(event) => setDraftFilters({ ...draftFilters, originLongitude: event.target.value })} />
            </label>
          </>
        )}
        <button type="submit">Apply filters</button>
      </form>

      <div className="directory-view-controls" role="group" aria-label="Directory view">
        {(['list', 'grid', 'map'] as const).map((nextView) => (
          <button key={nextView} type="button" aria-pressed={view === nextView} onClick={() => setView(nextView)}>
            {nextView === 'map' ? 'Map' : `${nextView[0]?.toUpperCase()}${nextView.slice(1)}`}
          </button>
        ))}
      </div>

      {directory.loading && <p role="status">Loading directory…</p>}
      {directory.error && <p role="alert">{directory.error}</p>}
      {directory.complete === false && (
        <p role="status">
          {directory.dataSource === 'demo-fixtures'
            ? 'Demo fixture data; this is not a complete or authoritative directory.'
            : 'Directory coverage has not been independently verified; results may be incomplete.'}
        </p>
      )}

      {view === 'map' ? (
        <section className="directory-map-panel" aria-label="Directory map">
          <p role="note">Map tiles are not configured. Use the complete address and location details below.</p>
          <ul>
            {directory.entities.map((entity) => <li key={entity.id}>{entity.name}: {entity.location}</li>)}
          </ul>
        </section>
      ) : (
        <div className={`directory-list directory-view-${view}`}>
          {directory.entities.map((entity) => (
            <article key={entity.id}>
              <label>
                <input
                  type="checkbox"
                  checked={selectedIds.includes(entity.id)}
                  disabled={!selectedIds.includes(entity.id) && selectedIds.length >= 4}
                  onChange={(event) => toggleComparison(entity.id, event.target.checked)}
                />
                Compare {entity.name}
              </label>
              <h2>{entity.name}</h2>
              <p>{entity.location} · Rating {entity.rating}</p>
              <p>{entity.specialties.join(', ')}</p>
              <p>{entity.availability} · {entity.verification}</p>
            </article>
          ))}
        </div>
      )}

      {directory.entities.length === 0 && !directory.loading && !directory.error && (
        <p role="status">No matching entities.</p>
      )}
      <p>Selected for comparison: {selectedIds.length}/4</p>
      {selectedIds.length >= 2 && (
        <div className="directory-compare-actions">
          <button type="button" onClick={() => void compare.compare()} disabled={compare.loading}>Compare selected</button>
          <button type="button" onClick={saveComparison}>Save comparison</button>
          <button type="button" onClick={() => void shareComparison()}>Share comparison</button>
        </div>
      )}
      {compare.loading && <p role="status">Loading comparison…</p>}
      {compare.error && <p role="alert">{compare.error}</p>}
      {compare.comparison && (
        <table>
          <caption>Side-by-side comparison. Rows marked “Different” contain values that vary by entity.</caption>
          <thead>
            <tr>
              <th scope="col">Attribute</th>
              {compare.comparison.entityNames.map((name) => <th key={name} scope="col">{name}</th>)}
            </tr>
          </thead>
          <tbody>
            {compare.comparison.rows.map(([attribute, values, hasDifferences]) => (
              <tr key={attribute}>
                <th scope="row">{attribute}</th>
                {values.map((value, index) => (
                  <td key={`${attribute}-${index}`}>
                    {displayValue(value)}
                    {hasDifferences && <strong> (different)</strong>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <section aria-labelledby="best-of-title">
        <h2 id="best-of-title">Curated best-of list</h2>
        {bestOf.loading && <p role="status">Loading curated list…</p>}
        {bestOf.error && <p role="alert">{bestOf.error}</p>}
        {bestOf.dataSource === 'demo-fixtures' && <p role="note">Demo examples only; not a curated production list.</p>}
        {!bestOf.loading && !bestOf.error && bestOf.entities.length === 0 && <p>No published curated list is available.</p>}
        <ol>{bestOf.entities.map((entity) => <li key={entity.id}>{entity.name}</li>)}</ol>
      </section>

      <section aria-labelledby="directory-kpi-title">
        <h2 id="directory-kpi-title">Directory quality targets</h2>
        <dl>
          <div><dt>Directory completeness</dt><dd>100% target · not verified against an authoritative source</dd></div>
          <div><dt>All banks in Kenya search</dt><dd>Demo query exercised · authoritative coverage not verified</dd></div>
          <div><dt>Aggregation search accuracy</dt><dd>98% target · production benchmark not available</dd></div>
          <div><dt>Compare view usage</dt><dd>15% target · usage measurement not configured</dd></div>
          <div><dt>Curated best-of coverage</dt><dd>20 categories target · production curation not configured</dd></div>
        </dl>
      </section>

      <section aria-labelledby="saved-comparisons-title">
        <h2 id="saved-comparisons-title">Saved comparisons on this browser</h2>
        {savedComparisons.length === 0
          ? <p>No saved comparisons.</p>
          : <ul>{savedComparisons.map((saved, index) => (
            <li key={`${saved.savedAt}-${index}`}>
              {saved.category}: {saved.entityIds.join(', ')}
              <button type="button" onClick={() => setSelectedIds(saved.entityIds)}>Load comparison</button>
            </li>
          ))}</ul>}
      </section>
      {actionStatus && <p role="status">{actionStatus}</p>}
    </section>
  );
}

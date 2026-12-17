'use client';

import { useMemo, useState } from 'react';
import { useMatch, type MatchingResult } from '../useMatch';
import { parseDirectoryAggregationIntent } from '../../../../packages/shared-kernel/src/aggregation/index.ts';

interface SearchAggregationEntity {
  readonly entityId: string;
  readonly title: string;
  readonly description: string;
  readonly category: string;
  readonly locationText?: string;
  readonly rating?: number;
}

const demoResults = [
  {
    id: 'hospital-039', category: 'Facilities', location: 'Nairobi, Kenya', landmark: 'Safaricom',
    title: 'Aga Khan Hospital', meta: '2.3 km · 4.8 rating · Open', detail: 'Cardiology, Emergency',
    keywords: 'hospital chest pain safaricom emergency cardiology facility', actions: ['Book', 'Call', 'Message'],
  },
  {
    id: 'doctor-039', category: 'Doctors', location: 'Nairobi, Kenya', landmark: 'Safaricom',
    title: 'Dr. Jane Smith', meta: 'Cardiologist · 4.9 rating', detail: 'Next: Today 3 PM',
    keywords: 'doctor cardiologist lawyer jane smith professional services', actions: ['Book'],
  },
  {
    id: 'lawyer-039', category: 'Professional Services', location: 'Nairobi, Kenya', landmark: 'CBD',
    title: 'Jane Smith Legal Practice', meta: 'Lawyer · 4.8 rating', detail: 'Consultation: By appointment',
    keywords: 'lawyer attorney legal professional services', actions: ['View', 'Message'],
  },
  {
    id: 'bank-039', category: 'Facilities', location: 'Nairobi, Kenya', landmark: 'Kencom',
    title: 'Maua Bank Kenya', meta: 'Financial institution · Kenya', detail: 'Retail and business banking',
    keywords: 'all banks kenya bank financial institution maua', actions: ['View'],
  },
] as const;

const categoryTabs = ['All', 'Facilities', 'Doctors', 'Professional Services'] as const;

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof categoryTabs)[number]>('All');
  const [location, setLocation] = useState('All locations');
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const match = useMatch('business');
  const [matchingResults, setMatchingResults] = useState<readonly MatchingResult[]>([]);
  const [aggregationResults, setAggregationResults] = useState<readonly SearchAggregationEntity[] | null>(null);
  const [aggregationDataSource, setAggregationDataSource] = useState<string | null>(null);
  const [aggregationBestOf, setAggregationBestOf] = useState(false);

  const results = useMemo(() => {
    const needle = submittedQuery.trim().toLowerCase();
    return demoResults.filter((result) => {
      const categoryMatch = category === 'All' || result.category === category;
      const locationMatch = location === 'All locations' || result.location === location;
      const queryMatch = !needle || `${result.title} ${result.detail} ${result.keywords}`.toLowerCase().includes(needle) ||
        (needle.includes('hospital') && result.keywords.includes('hospital')) ||
        (needle.includes('lawyer') && result.keywords.includes('lawyer')) ||
        (needle.includes('bank') && result.keywords.includes('banks'));
      return categoryMatch && locationMatch && queryMatch;
    });
  }, [category, location, submittedQuery]);

  const runSearch = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('loading');
    setSubmittedQuery(query);
    setAggregationResults(null);
    setAggregationDataSource(null);
    setAggregationBestOf(false);
    try {
      if (parseDirectoryAggregationIntent(query)) {
        const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        if (!response.ok) throw new Error('Could not search the category directory');
        const payload = await response.json() as {
          aggregation: boolean;
          bestOf?: boolean;
          entities?: readonly SearchAggregationEntity[];
          dataSource?: string;
        };
        if (payload.aggregation) {
          setAggregationResults(payload.entities ?? []);
          setAggregationDataSource(payload.dataSource ?? null);
          setAggregationBestOf(payload.bestOf ?? false);
          setMatchingResults([]);
          setStatus('idle');
          return;
        }
      }
      setMatchingResults(await match.find(query));
      setStatus('idle');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="search-page" aria-labelledby="search-title">
      <header className="search-heading">
        <div>
          <p className="eyebrow">Demo search</p>
          <h1 id="search-title">Search</h1>
        </div>
        <span className="demo-badge">Demo</span>
      </header>

      <p className="provider-note" role="note">
        General search still uses local demonstration fixtures. Category aggregation queries published directory records
        through the shared search kernel and identifies whether its source is demo data or the configured directory.
      </p>

      <form className="search-box" onSubmit={runSearch} role="search">
        <label htmlFor="search-query">Search query</label>
        <div>
          <input
            id="search-query"
            aria-label="Search query"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try 4GB RAM Lenovo laptop, hospital near Safaricom, or lawyer"
          />
          <button type="submit">Search</button>
        </div>
      </form>

      <fieldset className="search-tabs" aria-label="Search category">
        {categoryTabs.map((tab) => (
          <button key={tab} type="button" aria-pressed={category === tab} onClick={() => setCategory(tab)}>{tab}</button>
        ))}
      </fieldset>

      <div className="search-layout">
        <aside className="search-filters" aria-labelledby="filters-title">
          <h2 id="filters-title">Filters</h2>
          <label>
            Category
            <select value={category} onChange={(event) => setCategory(event.target.value as typeof category)}>
              {categoryTabs.map((tab) => <option key={tab}>{tab}</option>)}
            </select>
          </label>
          <label>
            Location
            <select value={location} onChange={(event) => setLocation(event.target.value)}>
              <option>All locations</option>
              <option>Nairobi, Kenya</option>
            </select>
          </label>
        </aside>

        <section className="search-results" aria-labelledby="results-title">
          <h2 id="results-title">Results</h2>
          {status === 'loading' && <p className="search-state" role="status">Searching...</p>}
          {status === 'error' && <p className="search-state search-error" role="alert">Search demo encountered an error. Try again.</p>}
          {status === 'idle' && aggregationResults && (
            <div className="search-result-list" aria-label="All category aggregation results">
              <p className="provider-note" role="note">
                {aggregationDataSource === 'demo-fixtures'
                  ? `Showing ${aggregationBestOf ? 'demo best-of examples' : 'incomplete local demo fixtures'}, not a complete directory.`
                  : aggregationBestOf
                    ? 'Showing the curated best-of list. Directory coverage has not been independently verified.'
                    : 'Results are ordered alphabetically. Directory coverage has not been independently verified.'}
              </p>
              {aggregationResults.map((entity) => (
                <article className="search-result" key={entity.entityId}>
                  <p className="result-category">{entity.category}</p>
                  <h3>{entity.title}</h3>
                  <p>{entity.locationText ?? 'Location not provided'}{entity.rating !== undefined ? ` · Rating ${entity.rating}` : ''}</p>
                  <p>{entity.description}</p>
                </article>
              ))}
              {aggregationResults.length === 0 && <p className="search-state" role="status">No matching directory entries.</p>}
            </div>
          )}
          {aggregationResults === null && status === 'idle' && submittedQuery && matchingResults.length > 0 && (
            <div className="search-result-list" aria-label="Matching engine results">
              {matchingResults.map((result) => (
                <article className="search-result" key={result.candidate.candidateId}>
                  <div>
                    <p className="result-category">Matching Engine · {result.score}%</p>
                    <h3>{result.candidate.entityId}</h3>
                  </div>
                  <p>{result.reasons.join(' · ')}</p>
                  <div className="result-actions">
                    <button type="button">View</button>
                    <button type="button">Message</button>
                  </div>
                </article>
              ))}
            </div>
          )}
          {aggregationResults === null && status !== 'loading' && status !== 'error' && submittedQuery && results.length === 0 && (
            <p className="search-state" role="status">No matching results in the demo.</p>
          )}
          {aggregationResults === null && status !== 'loading' && status !== 'error' && (!submittedQuery || results.length > 0) && (
            <div className="search-result-list">
              {(!submittedQuery ? demoResults : results).map((result) => (
                <article className="search-result" key={result.id}>
                  <div>
                    <p className="result-category">{result.category}</p>
                    <h3>{result.title}</h3>
                  </div>
                  <p>{result.meta}</p>
                  <p>{result.detail}</p>
                  <div className="result-actions">
                    {result.actions.map((action) => <button type="button" key={action}>{action}</button>)}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <aside className="search-map" aria-labelledby="map-title">
          <h2 id="map-title">Map</h2>
          <div className="map-placeholder" role="img" aria-label="Demo map placeholder; no live map provider">
            <span>Map demo</span>
          </div>
        </aside>
      </div>

      <section className="search-kpis" aria-labelledby="search-kpis-title">
        <h2 id="search-kpis-title">Target KPIs</h2>
        <dl>
          <div><dt>Search response p95</dt><dd>≤ 300 ms target</dd></div>
          <div><dt>Zero-result rate</dt><dd>≤ 5% target</dd></div>
          <div><dt>Search-to-click</dt><dd>≥ 50% target</dd></div>
          <div><dt>Autocomplete latency</dt><dd>≤ 100 ms target</dd></div>
          <div><dt>Synonym accuracy</dt><dd>≥ 90% target</dd></div>
          <div><dt>Category aggregation</dt><dd>≥ 98% target</dd></div>
        </dl>
        <p>Live KPI measurements are unresolved because no configured search provider or index is available.</p>
      </section>
    </section>
  );
}

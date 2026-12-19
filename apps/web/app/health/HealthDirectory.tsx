'use client';

import { useEffect, useState } from 'react';

interface Facility {
  readonly id: string;
  readonly name: string;
  readonly type: string;
  readonly verified: boolean;
  readonly languages: readonly string[];
}

export default function HealthDirectory() {
  const [facilities, setFacilities] = useState<readonly Facility[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/health/facilities')
      .then(async (response) => {
        const payload: unknown = await response.json();
        if (!response.ok) throw new Error('Care providers are temporarily unavailable. Please try again later.');
        if (typeof payload !== 'object' || payload === null || !('facilities' in payload) || !Array.isArray(payload.facilities)) {
          throw new Error('Care providers are temporarily unavailable. Please try again later.');
        }
        return payload.facilities as Facility[];
      })
      .then((items) => { if (active) setFacilities(items); })
      .catch((cause: unknown) => { if (active) setError(cause instanceof Error ? cause.message : 'Care providers are temporarily unavailable.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const filtered = facilities.filter((facility) => facility.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <section className="health-directory-page" aria-labelledby="health-title">
      <header className="health-directory-heading">
        <p className="businesses-eyebrow">Businesses · Health</p>
        <h1 id="health-title">Find care near you</h1>
        <p>Browse verified care providers and their public services.</p>
        <label className="health-directory-search">
          <span className="sr-only">Search verified care providers</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search hospitals, clinics and services" />
        </label>
      </header>
      <section className="health-directory-results" aria-label="Verified care providers">
        {loading && <p role="status">Loading verified care providers…</p>}
        {!loading && error && <p role="alert">{error}</p>}
        {!loading && !error && filtered.length === 0 && (
          <div className="health-directory-empty" role="status">
            <h2>{query.trim() ? 'No providers match that search' : 'Verified providers are coming soon'}</h2>
            <p>{query.trim() ? 'Try another name or clear your search.' : 'We only show providers after their public profile is verified.'}</p>
            {query.trim() && <button type="button" onClick={() => setQuery('')}>Clear search</button>}
          </div>
        )}
        {!loading && !error && filtered.length > 0 && (
          <div className="health-facility-grid">
            {filtered.map((facility) => (
              <article className="health-facility-card" key={facility.id}>
                <p>{facility.type}</p><h2>{facility.name}</h2>
                {facility.languages.length > 0 && <small>Languages: {facility.languages.join(', ')}</small>}
                <a href={`/health/facility/${encodeURIComponent(facility.id)}`}>View provider</a>
              </article>
            ))}
          </div>
        )}
      </section>
      <p className="health-directory-note">BidhaaLink lists public provider information. It does not provide diagnosis or emergency response.</p>
    </section>
  );
}

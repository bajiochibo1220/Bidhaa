'use client';

import { useEffect, useState } from 'react';
import Picker, { type PickerOption } from '../Picker';
import { type BusinessCategoryConfig, getBusinessCategoryConfig } from '../../../../packages/shared-kernel/src/business-category-config/index.ts';

interface Facility {
  readonly id: string;
  readonly name: string;
  readonly type: string;
  readonly ownership: string;
  readonly location: string | null;
  readonly verified: boolean;
  readonly languages: readonly string[];
}

export default function HealthDirectory() {
  const [facilities, setFacilities] = useState<readonly Facility[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [facilityType, setFacilityType] = useState('all');
  const [ownership, setOwnership] = useState('all');
  const [location, setLocation] = useState('');
  const [retry, setRetry] = useState(0);
  const [config, setConfig] = useState<BusinessCategoryConfig>(() => getBusinessCategoryConfig('health')!);
  const typeOptions: readonly PickerOption[] = [{ value: 'all', label: 'All facility types' }, ...config.subTypes.map((item) => ({ value: item, label: item }))];
  const ownershipOptions: readonly PickerOption[] = [{ value: 'all', label: 'All ownership' }, ...config.ownershipOptions.map((item) => ({ value: item, label: item }))];

  useEffect(() => {
    let active = true;
    fetch('/api/registry/categories', { cache: 'no-store' }).then(async (response) => {
      const payload = await response.json() as { categories?: { slug?: string; config?: BusinessCategoryConfig }[] };
      const health = payload.categories?.find((item) => item.slug === 'health')?.config;
      if (response.ok && health && active) setConfig(health);
    }).catch(() => undefined);
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (facilityType !== 'all' && !config.subTypes.includes(facilityType)) setFacilityType('all');
    if (ownership !== 'all' && !config.ownershipOptions.includes(ownership)) setOwnership('all');
  }, [config, facilityType, ownership]);

  useEffect(() => {
    let active = true;
    setLoading(true); setError('');
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (facilityType !== 'all') params.set('type', facilityType);
    if (ownership !== 'all') params.set('ownership', ownership);
    if (location.trim()) params.set('location', location.trim());
    fetch(`/api/health/facilities${params.size ? `?${params.toString()}` : ''}`, { cache: 'no-store' })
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
  }, [facilityType, location, ownership, query, retry]);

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
        <div className="health-directory-filters"><label>Facility type<Picker label="Facility type" value={facilityType} options={typeOptions} onChange={setFacilityType}/></label><label>Ownership<Picker label="Ownership" value={ownership} options={ownershipOptions} onChange={setOwnership}/></label><label>Town or county<input value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Nairobi" maxLength={120}/></label></div>
      </header>
      <section className="health-directory-results" aria-label="Verified care providers">
        {loading && <p role="status">Loading verified care providers…</p>}
        {!loading && error && <div role="alert"><p>{error}</p><button type="button" onClick={() => setRetry((value) => value + 1)}>Retry</button></div>}
        {!loading && !error && facilities.length === 0 && (
          <div className="health-directory-empty" role="status">
            <h2>{query.trim() ? 'No providers match that search' : 'Verified providers are coming soon'}</h2>
            <p>{query.trim() ? 'Try another name or clear your search.' : 'We only show providers after their public profile is verified.'}</p>
            {query.trim() && <button type="button" onClick={() => setQuery('')}>Clear search</button>}
          </div>
        )}
        {!loading && !error && facilities.length > 0 && (
          <div className="health-facility-grid">
            {facilities.map((facility) => (
              <article className="health-facility-card" key={facility.id}>
                <p>{facility.type} · {facility.ownership}</p><h2>{facility.name}</h2>{facility.location && <p>{facility.location}</p>}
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

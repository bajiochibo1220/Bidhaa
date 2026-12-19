'use client';

import { use, useEffect, useState } from 'react';

interface PublicFacility {
  readonly id: string;
  readonly name: string;
  readonly type: string;
  readonly verified: boolean;
  readonly about?: string | null;
  readonly mission?: string | null;
  readonly vision?: string | null;
  readonly coverUrl?: string | null;
  readonly locationId?: string | null;
  readonly website?: string | null;
  readonly languages: readonly string[];
  readonly departments: readonly { readonly id: string; readonly name: string; readonly description?: string | null }[];
  readonly services: readonly { readonly id: string; readonly name: string; readonly description?: string | null }[];
  readonly providers: readonly { readonly id: string; readonly name: string; readonly title: string; readonly specialty: string; readonly qualifications?: string | null; readonly photoUrl?: string | null }[];
}

export default function HealthFacilityPage({ params }: { readonly params: Promise<{ readonly id: string }> }) {
  const { id } = use(params);
  const [facility, setFacility] = useState<PublicFacility | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    fetch(`/api/health/facilities/${encodeURIComponent(id)}`)
      .then(async (response) => {
        const payload: unknown = await response.json();
        if (!response.ok || typeof payload !== 'object' || payload === null || !('facility' in payload)) {
          if (response.status === 404) throw new Error('This verified care provider could not be found.');
          throw new Error('This profile is temporarily unavailable.');
        }
        return payload.facility as PublicFacility;
      })
      .then((item) => { if (active) setFacility(item); })
      .catch((cause: unknown) => { if (active) setError(cause instanceof Error ? cause.message : 'This profile is temporarily unavailable.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  if (loading) return <section className="health-profile-page"><p role="status">Loading verified care profile…</p></section>;
  if (error || !facility) return <section className="health-profile-page"><h1>Care provider unavailable</h1><p role="alert">{error || 'This profile is temporarily unavailable.'}</p><a href="/businesses/health">Back to Health</a></section>;

  const coverUrl = (() => {
    if (!facility.coverUrl) return undefined;
    if (facility.coverUrl.startsWith('/') && !facility.coverUrl.startsWith('//')) return facility.coverUrl;
    try {
      const url = new URL(facility.coverUrl);
      return url.protocol === 'https:' ? facility.coverUrl : undefined;
    } catch { return undefined; }
  })();

  return (
    <article className="health-profile-page">
      <a className="health-profile-back" href="/businesses/health">Health providers</a>
      <header className="health-profile-hero">
        {coverUrl ? <img src={coverUrl} alt="" fetchPriority="high"/> : <div className="health-profile-mark" aria-hidden="true">{facility.name.slice(0, 1).toUpperCase()}</div>}
        <div>
          {facility.verified && <span className="health-profile-badge">Verified provider</span>}
          <h1>{facility.name}</h1><p>{facility.type}</p>
          {facility.locationId && <p>{facility.locationId.replaceAll('-', ', ')}</p>}
          {facility.languages.length > 0 && <p>Languages: {facility.languages.join(', ')}</p>}
          {facility.website && <a href={facility.website} rel="noreferrer" target="_blank">Visit provider website</a>}
        </div>
      </header>
      {(facility.about || facility.mission || facility.vision) && <section className="health-profile-section"><h2>About</h2><p>{facility.about ?? facility.mission ?? facility.vision}</p></section>}
      {facility.departments.length > 0 && <section className="health-profile-section"><h2>Departments</h2><div className="health-profile-grid">{facility.departments.map((department) => <article key={department.id}><h3>{department.name}</h3>{department.description && <p>{department.description}</p>}</article>)}</div></section>}
      {facility.services.length > 0 && <section className="health-profile-section"><h2>Services</h2><div className="health-profile-grid">{facility.services.map((service) => <article key={service.id}><h3>{service.name}</h3>{service.description && <p>{service.description}</p>}</article>)}</div></section>}
      {facility.providers.length > 0 && <section className="health-profile-section"><h2>Care team</h2><div className="health-profile-grid">{facility.providers.map((provider) => <article key={provider.id}><h3>{provider.name}</h3><p>{provider.title} · {provider.specialty}</p>{provider.qualifications && <p>{provider.qualifications}</p>}</article>)}</div></section>}
      <p className="health-profile-disclosure">Public provider information only. BidhaaLink does not provide a diagnosis or a guarantee of service availability.</p>
    </article>
  );
}

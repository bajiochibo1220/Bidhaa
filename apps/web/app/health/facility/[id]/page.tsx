'use client';

import { use, useEffect, useState } from 'react';

type HealthFacility = {
  readonly id: string; readonly name: string; readonly type: string; readonly publicPrivate: string; readonly verified: boolean;
  readonly about?: string | null; readonly mission?: string | null; readonly vision?: string | null; readonly coverUrl?: string | null;
  readonly logoUrl?: string | null; readonly locationId?: string | null; readonly website?: string | null;
  readonly contactPhone?: string | null; readonly contactEmail?: string | null; readonly contactWhatsApp?: string | null;
  readonly languages: readonly string[]; readonly insuranceAccepted: readonly string[]; readonly paymentMethods: readonly string[];
  readonly referralPolicy?: string | null; readonly referralContact?: string | null; readonly referralRequirements: readonly string[];
  readonly emergencyPhone?: string | null; readonly emergencyServices: readonly string[]; readonly open24Hours: boolean; readonly ambulanceAvailable: boolean;
  readonly facilityFeatures: readonly string[]; readonly hours?: unknown; readonly gallery: readonly string[];
  readonly departments: readonly { readonly id: string; readonly name: string; readonly description?: string | null }[];
  readonly services: readonly { readonly id: string; readonly name: string; readonly description?: string | null; readonly price?: number | null; readonly currency?: string }[];
  readonly providers: readonly { readonly id: string; readonly name: string; readonly title: string; readonly specialty: string; readonly qualifications?: string | null; readonly photoUrl?: string | null; readonly languages?: readonly string[]; readonly priceRange?: string | null }[];
  readonly warnings: readonly { readonly id: string; readonly title: string; readonly description: string; readonly severity: string }[];
  readonly camps: readonly { readonly id: string; readonly name: string; readonly description: string; readonly date: string; readonly free: boolean }[];
  readonly reviews: readonly { readonly id: string; readonly rating: number; readonly title?: string | null; readonly text: string; readonly response?: string | null }[];
  readonly jobs: readonly { readonly id: string; readonly title: string; readonly type: string; readonly description: string; readonly location?: string | null; readonly deadline?: string | null; readonly applyMethod?: string | null }[];
  readonly handoffs: readonly { readonly id: string; readonly title: string; readonly description?: string | null; readonly url: string; readonly category: string; readonly disclaimerRequired: boolean }[];
};

function safeImage(value: string | null | undefined): string | undefined {
  if (!value) return undefined;
  if (value.startsWith('/') && !value.startsWith('//')) return value;
  try { const url = new URL(value); return url.protocol === 'https:' ? value : undefined; } catch { return undefined; }
}

function safeExternal(value: string): string | undefined {
  try { const url = new URL(value); return url.protocol === 'https:' ? url.toString() : undefined; } catch { return undefined; }
}

function displayHours(value: unknown): string {
  if (typeof value === 'string') return value;
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return '';
  return Object.entries(value).map(([day, hours]) => `${day}: ${typeof hours === 'string' ? hours : 'Contact facility'}`).join(' · ');
}

export default function HealthFacilityPage({ params }: { readonly params: Promise<{ readonly id: string }> }) {
  const { id } = use(params);
  const [facility, setFacility] = useState<HealthFacility | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    fetch(`/api/health/facilities/${encodeURIComponent(id)}`, { cache: 'no-store' }).then(async (response) => {
      const payload: unknown = await response.json();
      if (!response.ok || typeof payload !== 'object' || payload === null || !('facility' in payload)) throw new Error(response.status === 404 ? 'This verified care provider could not be found.' : 'This profile is temporarily unavailable.');
      return payload.facility as HealthFacility;
    }).then((item) => { if (active) setFacility(item); }).catch((cause: unknown) => { if (active) setError(cause instanceof Error ? cause.message : 'This profile is temporarily unavailable.'); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  if (loading) return <section className="health-profile-page"><p role="status">Loading verified care profile…</p></section>;
  if (error || !facility) return <section className="health-profile-page"><h1>Care provider unavailable</h1><p role="alert">{error || 'This profile is temporarily unavailable.'}</p><a href="/businesses/health">Back to Health</a></section>;
  const cover = safeImage(facility.coverUrl);
  const logo = safeImage(facility.logoUrl);
  return <article className="health-profile-page">
    <a className="health-profile-back" href="/businesses/health">Businesses / Health</a>
    <header className="health-profile-hero">
      {cover ? <img src={cover} alt="" fetchPriority="high" decoding="async" /> : <div className="health-profile-mark" aria-hidden="true">{facility.name.trim().slice(0, 1).toUpperCase()}</div>}
      <div className="health-profile-identity">
        {logo && <img className="health-profile-logo" src={logo} alt="" decoding="async" />}
        {facility.verified && <span className="health-profile-badge">Verified provider</span>}
        <h1>{facility.name}</h1><p>{facility.type} · {facility.publicPrivate}</p>
        {facility.locationId && <p>{facility.locationId.replaceAll('-', ', ')}</p>}
        {facility.languages.length > 0 && <p>Languages: {facility.languages.join(', ')}</p>}
        {facility.departments.length > 0 && <a className="auth-primary health-profile-book" href={`/health/book/${encodeURIComponent(facility.id)}`}>Request an appointment</a>}
      </div>
    </header>
    {(facility.about || facility.mission || facility.vision) && <section className="health-profile-section"><h2>About</h2>{facility.about && <p>{facility.about}</p>}{facility.mission && <article><h3>Mission</h3><p>{facility.mission}</p></article>}{facility.vision && <article><h3>Vision</h3><p>{facility.vision}</p></article>}</section>}
    {facility.departments.length > 0 && <section className="health-profile-section"><h2>Departments</h2><div className="health-profile-grid">{facility.departments.map((item) => <article key={item.id}><h3>{item.name}</h3>{item.description && <p>{item.description}</p>}</article>)}</div></section>}
    {facility.providers.length > 0 && <section className="health-profile-section"><h2>Doctors and staff</h2><div className="health-profile-grid">{facility.providers.map((item) => <article key={item.id}>{safeImage(item.photoUrl) && <img src={safeImage(item.photoUrl)} alt="" loading="lazy" decoding="async" />}<h3>{item.name}</h3><p>{item.title} · {item.specialty}</p>{item.qualifications && <p>{item.qualifications}</p>}{item.languages?.length ? <p>Languages: {item.languages.join(', ')}</p> : null}{item.priceRange && <p>Consultation: {item.priceRange}</p>}<a href={`/health/book/${encodeURIComponent(facility.id)}`}>Request appointment</a></article>)}</div></section>}
    {facility.services.length > 0 && <section className="health-profile-section"><h2>Services and prices</h2><div className="health-profile-grid">{facility.services.map((item) => <article key={item.id}><h3>{item.name}</h3>{item.description && <p>{item.description}</p>}{item.price !== null && item.price !== undefined && item.currency === 'KES' && <p>KSh {new Intl.NumberFormat('en-KE').format(item.price)}</p>}{item.price == null && <p>Contact the facility for pricing</p>}</article>)}</div></section>}
    {(facility.referralPolicy || facility.referralRequirements.length > 0 || facility.handoffs.some((item) => item.category === 'referral_partner' && safeExternal(item.url))) && <section className="health-profile-section"><h2>Referrals</h2>{facility.referralPolicy && <p>{facility.referralPolicy}</p>}{facility.referralRequirements.length > 0 && <ul>{facility.referralRequirements.map((item) => <li key={item}>{item}</li>)}</ul>}{facility.referralContact && <p>Referral contact: {facility.referralContact}</p>}<a className="auth-primary" href={`/health/book/${encodeURIComponent(facility.id)}?type=referral`}>Request referral support</a></section>}
    {facility.handoffs.filter((item) => item.category === 'referral_partner' && safeExternal(item.url)).length > 0 && <section className="health-profile-section"><h2>Referral partners</h2>{facility.handoffs.filter((item) => item.category === 'referral_partner' && safeExternal(item.url)).map((item) => <article key={item.id}><h3>{item.title}</h3>{item.description && <p>{item.description}</p>}{item.disclaimerRequired && <p>You will continue to the partner’s website.</p>}<a href={safeExternal(item.url)} target="_blank" rel="noreferrer">Continue to referral partner</a></article>)}</section>}
    {(facility.insuranceAccepted.length > 0 || facility.paymentMethods.length > 0) && <section className="health-profile-section"><h2>Insurance and payment</h2>{facility.insuranceAccepted.length > 0 && <p>Accepted cover: {facility.insuranceAccepted.join(', ')}</p>}{facility.paymentMethods.length > 0 && <p>Payment methods: {facility.paymentMethods.join(', ')}</p>}</section>}
    {(facility.open24Hours || facility.ambulanceAvailable || facility.emergencyServices.length > 0 || facility.emergencyPhone) && <section className="health-profile-section"><h2>Emergency services</h2>{facility.open24Hours && <p>Open 24 hours</p>}{facility.ambulanceAvailable && <p>Ambulance available</p>}{facility.emergencyPhone && <p>Emergency contact: <a href={`tel:${facility.emergencyPhone}`}>{facility.emergencyPhone}</a></p>}{facility.emergencyServices.length > 0 && <p>{facility.emergencyServices.join(', ')}</p>}</section>}
    {facility.facilityFeatures.length > 0 && <section className="health-profile-section"><h2>Facilities and access</h2><ul>{facility.facilityFeatures.map((item) => <li key={item}>{item}</li>)}</ul></section>}
    {displayHours(facility.hours) && <section className="health-profile-section"><h2>Opening hours</h2><p>{displayHours(facility.hours)}</p></section>}
    {(facility.contactPhone || facility.contactEmail || facility.contactWhatsApp || facility.website) && <section className="health-profile-section"><h2>Contact</h2>{facility.contactPhone && <p><a href={`tel:${facility.contactPhone}`}>{facility.contactPhone}</a></p>}{facility.contactEmail && <p><a href={`mailto:${facility.contactEmail}`}>{facility.contactEmail}</a></p>}{facility.contactWhatsApp && <p><a href={`https://wa.me/${facility.contactWhatsApp.replace(/\D/gu, '')}`} rel="noreferrer">WhatsApp</a></p>}{facility.website && <a href={safeImage(facility.website)} rel="noreferrer" target="_blank">Website</a>}</section>}
    {facility.gallery.filter((item) => safeImage(item)).length > 0 && <section className="health-profile-section"><h2>Gallery</h2><div className="health-profile-grid">{facility.gallery.filter((item) => safeImage(item)).map((item, index) => <img key={`${item}-${index}`} src={safeImage(item)} alt={`${facility.name} facility`} loading="lazy" decoding="async" />)}</div></section>}
    {facility.warnings.length > 0 && <section className="health-profile-section"><h2>Health notices</h2>{facility.warnings.map((item) => <article key={item.id}><h3>{item.title}</h3><p>{item.description}</p></article>)}</section>}
    {facility.camps.length > 0 && <section className="health-profile-section"><h2>Upcoming health camps</h2>{facility.camps.map((item) => <article key={item.id}><h3>{item.name}</h3><p>{item.description}</p><p>{new Intl.DateTimeFormat('en-KE', { dateStyle: 'medium' }).format(new Date(item.date))} · {item.free ? 'No fee' : 'Contact facility for fees'}</p></article>)}</section>}
    {facility.jobs.length > 0 && <section className="health-profile-section"><h2>Jobs</h2>{facility.jobs.map((item) => <article key={item.id}><h3>{item.title}</h3><p>{item.type}{item.location ? ` · ${item.location}` : ''}</p><p>{item.description}</p>{item.deadline && <p>Apply by {new Intl.DateTimeFormat('en-KE', { dateStyle: 'medium' }).format(new Date(item.deadline))}</p>}{item.applyMethod && <p>How to apply: {item.applyMethod}</p>}</article>)}</section>}
    {facility.reviews.length > 0 && <section className="health-profile-section"><h2>Reviews</h2>{facility.reviews.map((item) => <article key={item.id}><h3>{item.title ?? `${item.rating} out of 5`}</h3><p>{item.text}</p>{item.response && <p>Facility response: {item.response}</p>}</article>)}</section>}
    <p className="health-profile-disclosure">Public provider information only. BidhaaLink does not provide a diagnosis or a guarantee of service availability.</p>
  </article>;
}

'use client';

import { use } from 'react';
import { DEFAULT_CATEGORIES } from '../../../../../../packages/shared-kernel/src/category-registry/index.ts';
import { useCategoryDirectory } from '../../../useAggregation';

function attribute(attributes: Readonly<Record<string, unknown>> | undefined, keys: readonly string[]): string | undefined {
  for (const key of keys) {
    const value = attributes?.[key];
    if (typeof value === 'string' && value.trim()) return value.trim();
  }
  return undefined;
}

function safeImage(value: string | undefined): string | undefined {
  if (!value) return undefined;
  if (value.startsWith('/') && !value.startsWith('//')) return value;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? value : undefined;
  } catch { return undefined; }
}

export default function BusinessProfilePage({ params }: { params: Promise<{ category: string; businessId: string }> }) {
  const { category, businessId } = use(params);
  const normalizedCategory = DEFAULT_CATEGORIES.find((item) => item.slug === category)?.slug;
  const directory = useCategoryDirectory(normalizedCategory ?? category);
  const business = directory.entities.find((item) => item.id === businessId);

  if (directory.loading) return <section className="business-profile-page"><p role="status">Loading business profile…</p></section>;
  if (directory.error) return <section className="business-profile-page"><p role="alert">This business profile is temporarily unavailable.</p><a href={`/businesses/${category}`}>Back to businesses</a></section>;
  if (!business) return <section className="business-profile-page"><h1>Business not found</h1><p>This listing may no longer be available.</p><a href="/businesses">Browse businesses</a></section>;

  const about = attribute(business.attributes, ['about', 'description', 'mission']);
  const tagline = attribute(business.attributes, ['tagline', 'shortDescription']);
  const image = safeImage(attribute(business.attributes, ['coverUrl', 'imageUrl', 'logoUrl']));
  const price = business.price !== undefined && business.currency === 'KES'
    ? `KSh ${new Intl.NumberFormat('en-KE').format(business.price)}`
    : undefined;

  return (
    <article className="business-profile-page">
      <nav className="business-profile-breadcrumb" aria-label="Breadcrumb"><a href="/businesses">Businesses</a><span aria-hidden="true">/</span><a href={`/businesses/${category}`}>{business.category}</a></nav>
      <header className="business-profile-hero">
        {image ? <img src={image} alt="" fetchPriority="high"/> : <div className="business-profile-placeholder" aria-hidden="true">{business.name.slice(0, 1).toUpperCase()}</div>}
        <div className="business-profile-identity">
          {business.verification === 'verified' && <span className="business-profile-verified">Verified business</span>}
          <h1>{business.name}</h1>
          {tagline && <p>{tagline}</p>}
          <p className="business-profile-location">{business.location}{business.region ? ` · ${business.region}` : ''}</p>
          <div className="business-profile-facts">
            {business.rating > 0 && <span>Rating {business.rating.toFixed(1)}</span>}
            {price && <span>{price}</span>}
            {business.availability === 'available' && <span>Open to enquiries</span>}
          </div>
        </div>
      </header>
      <section className="business-profile-about"><h2>About this business</h2><p>{about ?? 'This business has not added a public description yet.'}</p></section>
      {business.specialties.length > 0 && <section className="business-profile-about"><h2>Services and specialties</h2><ul>{business.specialties.map((specialty) => <li key={specialty}>{specialty}</li>)}</ul></section>}
      <a className="business-profile-back" href={`/businesses/${category}`}>Browse more in {business.category}</a>
    </article>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { DEFAULT_CATEGORIES } from '../../../../packages/shared-kernel/src/category-registry/index.ts';
import type { DirectoryEntity } from '../useAggregation';

const categories = [...DEFAULT_CATEGORIES].sort((a, b) => {
  if (a.slug === 'education-training') return -1;
  if (b.slug === 'education-training') return 1;
  if (a.slug === 'health') return 1;
  if (b.slug === 'health') return -1;
  return a.order - b.order;
});

function textAttribute(entity: DirectoryEntity, key: string): string | undefined {
  const value = entity.attributes?.[key];
  return typeof value === 'string' && value.trim() ? value.trim() : undefined;
}

function safeImageUrl(value: string | undefined): string | undefined {
  if (!value) return undefined;
  if (value.startsWith('/') && !value.startsWith('//')) return value;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? value : undefined;
  } catch {
    return undefined;
  }
}

function CategorySection({ category }: { readonly category: (typeof categories)[number] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const started = useRef(false);
  const [entities, setEntities] = useState<readonly DirectoryEntity[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;
    const load = () => {
      if (started.current) return;
      started.current = true;
      setLoading(true);
      const isHealth = category.slug === 'health';
      fetch(isHealth ? '/api/health/facilities' : `/api/aggregation/${encodeURIComponent(category.slug)}?sort=relevance`)
        .then(async (response) => {
          const payload: unknown = await response.json();
          if (!response.ok) throw new Error('This category is temporarily unavailable.');
          if (typeof payload !== 'object' || payload === null) {
            throw new Error('This category is temporarily unavailable.');
          }
          if (isHealth) {
            if (!('facilities' in payload) || !Array.isArray(payload.facilities)) throw new Error('This category is temporarily unavailable.');
            return (payload.facilities as readonly { id: string; name: string; type: string; verified: boolean }[])
              .filter((facility) => facility.verified)
              .slice(0, 8)
              .map((facility): DirectoryEntity => ({
                id: facility.id,
                name: facility.name,
                category: 'Health',
                location: 'Kenya',
                rating: 0,
                specialties: [facility.type],
                availability: 'available',
                verification: 'verified',
              }));
          }
          if (!('entities' in payload) || !Array.isArray(payload.entities)) throw new Error('This category is temporarily unavailable.');
          const dataSource = 'dataSource' in payload ? payload.dataSource : undefined;
          const items = payload.entities as DirectoryEntity[];
          return dataSource === 'demo-fixtures' ? [] : items.slice(0, 8);
        })
        .then(setEntities)
        .catch((cause: unknown) => setError(cause instanceof Error ? cause.message : 'This category is temporarily unavailable.'))
        .finally(() => setLoading(false));
    };

    if (!('IntersectionObserver' in window)) {
      load();
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        load();
        observer.disconnect();
      }
    }, { rootMargin: '320px 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, [category.slug]);

  return (
    <section className="business-category-section" ref={sectionRef} aria-labelledby={`category-${category.id}`}>
      <header>
        <div><p>Explore category</p><h2 id={`category-${category.id}`}>{category.name}</h2></div>
        <a href={`/businesses/${category.slug}`}>View all <span className="sr-only">in {category.name}</span></a>
      </header>
      {loading && <div className="business-section-state" role="status">Finding businesses…</div>}
      {!loading && error && <div className="business-section-state" role="alert">{error}</div>}
      {!loading && !error && entities.length === 0 && <div className="business-section-state">No verified businesses listed here yet.</div>}
      {!loading && !error && entities.length > 0 && (
        <div className="business-carousel" aria-label={`${category.name} businesses`}>
          {entities.map((entity) => {
            const image = safeImageUrl(textAttribute(entity, 'coverUrl') ?? textAttribute(entity, 'imageUrl') ?? textAttribute(entity, 'logoUrl'));
            const label = textAttribute(entity, 'tagline') ?? entity.specialties[0];
            return (
              <article className="business-card" key={entity.id}>
                {image ? <img src={image} alt="" loading="lazy" decoding="async" /> : <div className="business-card-placeholder" aria-hidden="true">{entity.name.trim().slice(0, 1).toUpperCase()}</div>}
                <div className="business-card-content">
                  <div className="business-card-badges">
                    {entity.verification === 'verified' && <span>Verified</span>}
                    {entity.availability === 'available' && <span>Open to enquiries</span>}
                  </div>
                  <h3>{entity.name}</h3>
                  <p className="business-card-location">{entity.location}{entity.region ? ` · ${entity.region}` : ''}</p>
                  {label && <p className="business-card-label">{label}</p>}
                  <div className="business-card-meta">
                    {entity.rating > 0 && <span>Rating {entity.rating.toFixed(1)}</span>}
                    {entity.price !== undefined && entity.currency === 'KES' && <span>KSh {new Intl.NumberFormat('en-KE').format(entity.price)}</span>}
                    {entity.rating <= 0 && entity.price === undefined && <span>New listing</span>}
                  </div>
                  <a href={category.slug === 'health' ? `/health/facility/${encodeURIComponent(entity.id)}` : `/businesses/${category.slug}/${encodeURIComponent(entity.id)}`}>View business</a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default function BusinessExplorer() {
  return (
    <>
      <header className="businesses-heading">
        <p className="businesses-eyebrow">BidhaaLink marketplace</p>
        <h1>Find a business for what you need</h1>
        <p>Explore trusted local services and shops by category.</p>
      </header>
      <div className="business-category-sections">
        {categories.map((category) => <CategorySection key={category.id} category={category} />)}
      </div>
    </>
  );
}

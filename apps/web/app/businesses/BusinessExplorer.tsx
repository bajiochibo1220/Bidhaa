'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { DEFAULT_CATEGORIES } from '../../../../packages/shared-kernel/src/category-registry/index.ts';
import FeedIcon from '../FeedIcon';
import Picker from '../Picker';
import type { DirectoryEntity } from '../useAggregation';

const categories = [...DEFAULT_CATEGORIES].sort((a, b) => a.order - b.order);
const categoryOptions = [{ value: '', label: 'All categories' }, ...categories.map(({ slug, name }) => ({ value: slug, label: name }))];

interface BusinessSearchResult {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly location: string;
  readonly specialties: readonly string[];
  readonly verified: boolean;
  readonly href: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function parseBusinessSearchResults(payload: unknown): readonly BusinessSearchResult[] {
  if (!isRecord(payload) || !isRecord(payload.results) || !Array.isArray(payload.results.businesses)) {
    throw new Error('Business search is temporarily unavailable. Please try again.');
  }
  return payload.results.businesses.map((item): BusinessSearchResult => {
    if (
      !isRecord(item) ||
      typeof item.id !== 'string' ||
      typeof item.name !== 'string' ||
      typeof item.category !== 'string' ||
      typeof item.location !== 'string' ||
      typeof item.verified !== 'boolean' ||
      typeof item.href !== 'string' ||
      !Array.isArray(item.specialties) ||
      !item.specialties.every((specialty) => typeof specialty === 'string')
    ) {
      throw new Error('Business search is temporarily unavailable. Please try again.');
    }
    return {
      id: item.id,
      name: item.name,
      category: item.category,
      location: item.location,
      specialties: item.specialties,
      verified: item.verified,
      href: item.href,
    };
  });
}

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
          let payload: unknown;
          try {
            payload = await response.json();
          } catch {
            throw new Error('This category is temporarily unavailable.');
          }
          if (!response.ok) throw new Error('This category is temporarily unavailable.');
          if (typeof payload !== 'object' || payload === null) {
            throw new Error('This category is temporarily unavailable.');
          }
          if (isHealth) {
            if (!('facilities' in payload) || !Array.isArray(payload.facilities)) throw new Error('This category is temporarily unavailable.');
            return (payload.facilities as readonly { id: string; name: string; type: string; verified: boolean }[])
              .filter((facility) => facility.verified)
              .map((facility): DirectoryEntity => ({
                id: facility.id,
                name: facility.name,
                category: 'Health',
                location: 'location' in facility && typeof facility.location === 'string' ? facility.location : 'Kenya',
                rating: 0,
                specialties: [facility.type],
                availability: 'available',
                verification: 'verified',
              }))
              .slice(0, 8);
          }
          if (!('entities' in payload) || !Array.isArray(payload.entities)) throw new Error('This category is temporarily unavailable.');
          const dataSource = 'dataSource' in payload ? payload.dataSource : undefined;
          const items = payload.entities as DirectoryEntity[];
          return dataSource === 'demo-fixtures' ? [] : items.slice(0, 8);
        })
        .then((items) => {
          setEntities(items);
          setError('');
        })
        .catch(() => setError('This category is temporarily unavailable.'))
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
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState({ query: '', requestId: 0 });
  const [searchResults, setSearchResults] = useState<readonly BusinessSearchResult[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState('');
  const appliedSearch = submittedSearch.query;
  const visibleSearchResults = categoryFilter
    ? searchResults.filter((business) => business.category === categoryFilter)
    : searchResults;

  useEffect(() => {
    if (!appliedSearch) return;
    const controller = new AbortController();
    let timedOut = false;
    const timeout = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 15_000);
    setSearchLoading(true);
    setSearchError('');
    fetch(`/api/search?scope=businesses&q=${encodeURIComponent(appliedSearch)}`, { cache: 'no-store', signal: controller.signal })
      .then(async (response) => {
        let payload: unknown;
        try {
          payload = await response.json();
        } catch {
          throw new Error('Business search is temporarily unavailable. Please try again.');
        }
        if (!response.ok) throw new Error('Business search is temporarily unavailable. Please try again.');
        return parseBusinessSearchResults(payload);
      })
      .then(setSearchResults)
      .catch(() => {
        if (!controller.signal.aborted || timedOut) {
          setSearchError(timedOut ? 'Business search is taking too long. Please try again.' : 'Business search is temporarily unavailable. Please try again.');
        }
      })
      .finally(() => {
        window.clearTimeout(timeout);
        if (!controller.signal.aborted || timedOut) setSearchLoading(false);
      });
    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [appliedSearch, submittedSearch.requestId]);

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = searchTerm.trim();
    setSubmittedSearch((current) => ({ query, requestId: current.requestId + 1 }));
    if (!query) {
      setSearchResults([]);
      setSearchError('');
      setSearchLoading(false);
    }
  };

  return (
    <>
      <div className="business-marquee" role="heading" aria-level={1}>
        <div className="business-marquee-track">
          <span>Find a business for what you need</span>
          <span aria-hidden="true">Find a business for what you need</span>
        </div>
      </div>
      <section className="business-controls-card" aria-label="Business search and filters">
        <div className="business-controls-row">
          <form className="business-search-form" role="search" onSubmit={submitSearch}>
            <label className="business-search-label">
              <span className="sr-only">Search businesses</span>
              <input type="search" value={searchTerm} maxLength={120} onChange={(event) => {
                setSearchTerm(event.target.value);
                if (!event.target.value.trim()) {
                  setSubmittedSearch((current) => ({ query: '', requestId: current.requestId }));
                  setSearchResults([]);
                  setSearchError('');
                  setSearchLoading(false);
                }
              }} placeholder="Search businesses" />
            </label>
            <button className="business-search-submit" type="submit" aria-label="Search businesses"><FeedIcon name="search"/></button>
          </form>
          <div className="business-category-picker">
            <Picker label="Business category" value={categoryFilter} options={categoryOptions} onChange={(value) => {
              setCategoryFilter(value);
            }}/>
          </div>
          <button className="community-assistant-button" type="button" aria-label="Ask BidhaaLink" onClick={() => window.dispatchEvent(new Event('bidhaalink:open-assistant'))}><FeedIcon name="wand"/></button>
        </div>
      </section>
      {appliedSearch ? (
        <div className="business-category-sections" aria-live="polite">
          {searchLoading && <div className="business-section-state" role="status">Searching businesses…</div>}
          {!searchLoading && searchError && <div className="business-section-state" role="alert">{searchError}</div>}
          {!searchLoading && !searchError && visibleSearchResults.length === 0 && <div className="business-section-state" role="status">No businesses match “{appliedSearch}”. Try a different search.</div>}
          {!searchLoading && !searchError && visibleSearchResults.length > 0 && (
            <section className="business-category-section" aria-labelledby="business-search-results-title">
              <header><div><p>Search results</p><h2 id="business-search-results-title">{visibleSearchResults.length} businesses</h2></div></header>
              <div className="business-carousel" aria-label="Business search results">
                {visibleSearchResults.map((business) => {
                  const categoryName = categories.find((category) => category.slug === business.category)?.name ?? 'Business';
                  return (
                    <article className="business-card" key={`${business.category}:${business.id}`}>
                      <div className="business-card-placeholder" aria-hidden="true">{business.name.trim().slice(0, 1).toUpperCase()}</div>
                      <div className="business-card-content">
                        <div className="business-card-badges">
                          <span>{categoryName}</span>
                          {business.verified && <span>Verified</span>}
                        </div>
                        <h3>{business.name}</h3>
                        <p className="business-card-location">{business.location}</p>
                        {business.specialties.length > 0 && <p className="business-card-label">{business.specialties.join(' · ')}</p>}
                        <a href={business.href}>View business</a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      ) : (
        <div className="business-category-sections">
          {(categoryFilter ? categories.filter((category) => category.slug === categoryFilter) : categories)
            .map((category) => <CategorySection key={category.id} category={category} />)}
        </div>
      )}
    </>
  );
}

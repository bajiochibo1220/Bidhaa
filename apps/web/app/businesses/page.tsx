import { DEFAULT_CATEGORIES } from '../../../../packages/shared-kernel/src/category-registry/index.ts';

const categories = [...DEFAULT_CATEGORIES].sort((a, b) => {
  if (a.slug === 'education-training') return -1;
  if (b.slug === 'education-training') return 1;
  if (a.slug === 'health') return 1;
  if (b.slug === 'health') return -1;
  return a.order - b.order;
});

export default function BusinessesPage() {
  return (
    <section className="businesses-page">
      <header className="businesses-heading">
        <p className="businesses-eyebrow">BidhaaLink marketplace</p>
        <h1>Find a business for what you need</h1>
        <p>Explore trusted local services and shops by category.</p>
      </header>
      <nav className="business-category-list" aria-label="Business categories">
        {categories.map((category) => (
          <a className="business-category-card" href={`/businesses/${category.slug}`} key={category.id}>
            <span className="business-category-card-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 10h18l-1.2-6H4.2z"/><path d="M5 10v10h14V10M9 20v-6h6v6"/>
              </svg>
            </span>
            <span className="business-category-card-copy"><strong>{category.name}</strong><small>Browse businesses</small></span>
            <svg className="business-category-card-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
          </a>
        ))}
      </nav>
    </section>
  );
}

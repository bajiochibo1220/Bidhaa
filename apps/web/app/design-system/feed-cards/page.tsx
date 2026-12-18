const cardTypes = [
  'User post',
  'Product',
  'Service',
  'Job',
  'Event',
  'Property',
  'Article',
  'Scholarship',
  'Course',
  'Produce',
  'Equipment',
  'Reel',
  'Live',
  'Story',
] as const;

export default function FeedCardsShowcasePage() {
  return (
    <section className="feed-card-showcase" aria-labelledby="feed-card-showcase-title">
      <header>
        <p className="eyebrow">Social Feed design system</p>
        <h1 id="feed-card-showcase-title">All 14 feed card types</h1>
        <p>Demonstration-only cards. No regulated commerce or live provider actions are enabled.</p>
      </header>
      <div className="feed-card-showcase-grid">
        {cardTypes.map((cardType) => (
          <article className="feed-card" key={cardType} aria-label={`${cardType} card`}>
            <header className="feed-card-author">
              <strong>{cardType} sample</strong>
              <span>Verified</span>
            </header>
            <div className="feed-card-skeleton" role="img" aria-label={`${cardType} media placeholder`} />
            <h2>{cardType} title</h2>
            <p>Calm, accessible preview content with clear source and status information.</p>
            <div className="feed-card-actions" aria-label={`${cardType} actions`}>
              <button type="button" disabled>Like</button>
              <button type="button" disabled>Comment</button>
              <button type="button" disabled>Save</button>
              <button type="button" disabled>More</button>
            </div>
          </article>
        ))}
      </div>
      <section className="feed-card-states" aria-labelledby="feed-card-states-title">
        <h2 id="feed-card-states-title">Card states</h2>
        <div>
          <article className="feed-card"><strong>Loading</strong><div className="feed-card-skeleton" /></article>
          <article className="feed-card"><strong>Error</strong><p role="alert">Content unavailable</p></article>
          <article className="feed-card"><strong>Empty</strong><p>No matching content</p></article>
        </div>
      </section>
    </section>
  );
}

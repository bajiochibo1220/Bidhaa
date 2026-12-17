'use client';

import { useRecommendations } from '../useRecommendations';

export default function RecommendationsPage() {
  const recommendations = useRecommendations('feed');

  return (
    <section className="recommendations-page" aria-labelledby="recommendations-title">
      <header>
        <p className="eyebrow">Calm recommendations</p>
        <h1 id="recommendations-title">For You</h1>
      </header>
      <p className="provider-note">Recommendations use disclosed local fixtures and calm ranking. No dark-pattern urgency or live tracking.</p>
      {recommendations.loading && <p role="status">Loading recommendations…</p>}
      {recommendations.error && <p role="alert">{recommendations.error}</p>}
      <p>{recommendations.personalized ? 'Personalized after consent.' : 'General recommendations only. Personalization is not enabled.'}</p>
      <div className="recommendation-controls">
        <button type="button" onClick={() => void recommendations.consent(!recommendations.personalized)}>
          {recommendations.personalized ? 'Opt out of personalization' : 'Enable personalization'}
        </button>
        <button type="button" onClick={() => void recommendations.tune('more', 'health')}>More health</button>
        <button type="button" onClick={() => void recommendations.tune('less', 'retail')}>Less retail</button>
        <button type="button" onClick={recommendations.reset}>Reset history</button>
      </div>
      <div className="recommendation-grid">
        {recommendations.results.map((result) => (
          <article className="recommendation-card" key={result.candidate.entityId}>
            <p className="recommendation-category">{result.candidate.category}</p>
            <h2>{result.candidate.entityId}</h2>
            {result.candidate.location && <p>{result.candidate.location}</p>}
            <p>Score: {result.score.toFixed(1)}</p>
            <ul>{result.reasons.map((reason) => <li key={reason}>{reason}</li>)}</ul>
            <button type="button">View</button>
          </article>
        ))}
      </div>
      {!recommendations.loading && recommendations.results.length === 0 && !recommendations.error && <p role="status">No recommendations available.</p>}
    </section>
  );
}

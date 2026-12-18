'use client';

import { useState } from 'react';

export default function HealthSearchPage() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<unknown>(null);
  const [status, setStatus] = useState('');

  const search = async () => {
    setStatus('');
    try {
      const response = await fetch(`/api/health/search?q=${encodeURIComponent(query)}`);
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? 'Health search unavailable');
      setResult(payload);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Health search unavailable');
    }
  };

  return (
    <section className="health-search-page" aria-labelledby="health-search-title">
      <h1 id="health-search-title">Search Health</h1>
      <form className="health-search-form" onSubmit={(event) => { event.preventDefault(); void search(); }}>
        <label htmlFor="health-query">Search symptoms, doctors, hospitals, services or specialties</label>
        <div><input id="health-query" value={query} onChange={(event) => setQuery(event.target.value)} /><button type="submit">Search</button></div>
      </form>
      {status && <p role="alert">{status}</p>}
      {result !== null && <pre className="health-search-result">{JSON.stringify(result, null, 2)}</pre>}
    </section>
  );
}

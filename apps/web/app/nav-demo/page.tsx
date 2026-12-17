'use client';

import { useEffect, useState } from 'react';

export default function NavDemoPage() {
  const [loading, setLoading] = useState(true);
  const [pathOpen, setPathOpen] = useState(false);
  const [returnStatus, setReturnStatus] = useState('Context will be preserved locally.');

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 700);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section className="nav-demo-page" aria-labelledby="nav-demo-title">
      <div className="nav-progress" aria-label="Page loading progress" />
      <header className="nav-demo-heading"><div><p className="eyebrow">Navigation demo</p><h1 id="nav-demo-title">Navigation return context</h1></div><span className="demo-badge">375 / 1440</span></header>
      <p className="provider-note" role="note">External login/payment return endpoints and native haptics are unconfigured. Deep links and local state work without provider success.</p>

      <div className="mobile-breadcrumb" aria-label="Mobile breadcrumb"><button type="button" aria-haspopup="dialog" onClick={() => setPathOpen(true)}>...</button><span>/</span><a href="/health">Health</a><span>/</span><span aria-current="page">Facility</span></div>
      {pathOpen && <div className="path-sheet" role="dialog" aria-modal="true" aria-labelledby="path-title"><h2 id="path-title">Full path</h2><nav aria-label="Full navigation path"><a href="/">Home</a><a href="/health">Health</a><a href="/health/facility">Facility</a></nav><button type="button" onClick={() => setPathOpen(false)}>Close</button></div>}

      {loading ? <div className="nav-skeleton" role="status" aria-label="Loading navigation demo"><span /><span /><span /></div> : (
        <div className="nav-demo-layout">
          <main className="nav-feed" aria-label="Demo feed">
            <article><span className="eyebrow">Health</span><h2>Community health feed</h2><p>Cross-category position is preserved in session storage.</p></article>
            <article><h2>#exams</h2><p>Education context remains when switching categories.</p></article>
            <article><h2>#tech</h2><p>Deep-link state can identify the selected tab and grid view.</p></article>
          </main>
          <aside className="nav-trending" aria-labelledby="trending-title"><h2 id="trending-title">Trending</h2><a href="/search?q=UoN">UoN</a><a href="/search?q=Aga%20Khan">Aga Khan</a><h2>Nearby</h2><a href="/search?q=Nairobi">Nairobi</a></aside>
        </div>
      )}

      <div className="nav-demo-actions">
        <button type="button" className="sticky-primary" onClick={() => setReturnStatus('Local return context staged: /nav-demo, 375px, saved scroll and filter.')}>Return to context</button>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Scroll to top</button>
      </div>
      <p className="nav-demo-status" role="status">{returnStatus}</p>

      <section className="nav-kpis" aria-labelledby="nav-kpis-title"><h2 id="nav-kpis-title">Navigation KPIs</h2><dl><div><dt>Nav depth</dt><dd>≤ 3 taps target</dd></div><div><dt>State preservation</dt><dd>100% target</dd></div><div><dt>Dead-end pages</dt><dd>0 target</dd></div><div><dt>Command palette</dt><dd>≥ 20% usage target</dd></div><div><dt>Breadcrumb visibility</dt><dd>100% target</dd></div></dl><p>Live navigation telemetry is unresolved; these values are targets, not measured results.</p></section>

      <div className="pull-haptic" aria-label="Phone interaction demos"><button type="button" onClick={() => setReturnStatus('Pull-to-refresh demo staged locally; no network request sent.')}>Pull to refresh</button><button type="button" onClick={() => { if ('vibrate' in navigator) navigator.vibrate(20); setReturnStatus('Haptic requested on a supported phone; unsupported devices remain silent.'); }}>Haptic sample</button></div>
    </section>
  );
}

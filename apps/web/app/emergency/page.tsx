'use client';

import { useState } from 'react';

const demoErCandidates = [
  {
    id: 'aga-khan',
    name: 'Aga Khan University Hospital',
    distance: '2.3 km',
    drive: '5 min demo estimate',
    wait: '12 min demo estimate',
  },
  {
    id: 'nairobi-hospital',
    name: 'The Nairobi Hospital',
    distance: '3.1 km',
    drive: '8 min demo estimate',
    wait: '25 min demo estimate',
  },
] as const;

export default function EmergencyPage() {
  const [locationStatus, setLocationStatus] = useState<'missing' | 'picked' | 'saved'>('missing');
  const [locationText, setLocationText] = useState('');
  const [confirmationOpen, setConfirmationOpen] = useState(false);
  const [sosStatus, setSosStatus] = useState<'ready' | 'confirmed' | 'cancelled'>('ready');

  const setDemoLocation = (text: string) => {
    setLocationText(text);
    setLocationStatus('picked');
  };

  const cancelSos = () => {
    setConfirmationOpen(false);
    setSosStatus('cancelled');
  };

  const confirmSos = () => {
    setConfirmationOpen(false);
    setSosStatus('confirmed');
  };

  return (
    <section className="emergency-page" aria-labelledby="emergency-title">
      <header className="emergency-heading">
        <div>
          <p className="eyebrow">Emergency demo</p>
          <h1 id="emergency-title">Emergency</h1>
        </div>
        <span className="demo-badge">Demo</span>
      </header>

      <p className="provider-note" role="note">
        Emergency, GPS, map, ER-directory, and notification providers are unconfigured. This page stages a local demo only and does not contact emergency services.
      </p>

      <div className="emergency-layout">
        <div className="emergency-main">
          <section className="location-panel" aria-labelledby="location-title">
            <h2 id="location-title">Location</h2>
            {locationStatus === 'missing' ? (
              <p className="location-alert" role="alert">
                <strong>Missing location.</strong> Add a demo location before viewing nearest-ER fixtures.
              </p>
            ) : (
              <p className="location-saved" role="status">
                {locationStatus === 'saved' ? 'Location saved:' : 'Location selected:'} {locationText}
              </p>
            )}

            <div className="location-actions">
              <button type="button" onClick={() => setDemoLocation('Demo GPS: Westlands, Nairobi')}>Use my location</button>
              <button type="button" onClick={() => setDemoLocation('Demo pin: Aga Khan area, Nairobi')}>Pick on map</button>
              <button
                type="button"
                className="location-save"
                disabled={!locationText}
                onClick={() => setLocationStatus('saved')}
              >Save</button>
            </div>

            <div className="emergency-map" role="img" aria-label="Demo map with no live map provider">
              <span>{locationText || 'Map location not set'}</span>
            </div>
          </section>

          <section className="sos-panel" aria-labelledby="sos-title">
            <h2 id="sos-title">SOS</h2>
            <button
              type="button"
              className="emergency-sos"
              aria-haspopup="dialog"
              onClick={() => {
                setSosStatus('ready');
                setConfirmationOpen(true);
              }}
            >SOS</button>
            <p>Tap to prepare nearest-ER demo.</p>

            {confirmationOpen && (
              <div className="sos-confirmation" role="dialog" aria-modal="true" aria-labelledby="sos-confirm-title">
                <h3 id="sos-confirm-title">Confirm SOS</h3>
                <p>This is a local confirmation demo. No emergency service or notification provider is being contacted.</p>
                <div className="confirmation-actions">
                  <button type="button" className="confirm-sos" onClick={confirmSos}>Confirm SOS</button>
                  <button type="button" onClick={cancelSos}>Cancel</button>
                </div>
              </div>
            )}

            {sosStatus === 'confirmed' && (
              <p className="sos-state" role="status">SOS confirmation staged locally. No live emergency action was sent.</p>
            )}
            {sosStatus === 'cancelled' && (
              <p className="sos-state" role="status">SOS cancelled. No emergency action was sent.</p>
            )}
          </section>

          <section className="nearest-er" aria-labelledby="nearest-er-title">
            <h2 id="nearest-er-title">Nearest ER</h2>
            {locationStatus === 'missing' ? (
              <p role="status">Nearest ER fixtures are unavailable until a demo location is saved.</p>
            ) : (
              <div className="er-result-list">
                {demoErCandidates.map((candidate) => (
                  <article className="er-result" key={candidate.id}>
                    <h3>{candidate.name}</h3>
                    <p>{candidate.distance} · {candidate.drive}</p>
                    <p>ER wait: {candidate.wait}</p>
                    <p>24/7 · Trauma Center demo label</p>
                    <div className="er-actions">
                      <button type="button" disabled>Call</button>
                      <button type="button" disabled>Directions</button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>

        <aside className="emergency-kpis" aria-labelledby="emergency-kpis-title">
          <h2 id="emergency-kpis-title">Target KPIs</h2>
          <dl>
            <div><dt>Landmark recognition</dt><dd>≥ 80%</dd></div>
            <div><dt>Search-by-landmark</dt><dd>≥ 75%</dd></div>
            <div><dt>GPS accuracy</dt><dd>≤ 20m</dd></div>
            <div><dt>Map load</dt><dd>≤ 1.5s</dd></div>
            <div><dt>Directions accuracy</dt><dd>≥ 95%</dd></div>
          </dl>
          <p>Live emergency/KPI/provider measurements are unresolved until authorized live services and telemetry are configured.</p>
        </aside>
      </div>
    </section>
  );
}

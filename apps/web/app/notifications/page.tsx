'use client';

import { useState } from 'react';

const categories = [
  'System', 'Social', 'Message', 'Health', 'Education',
  'Commerce', 'Jobs', 'Events', 'Matching', 'Marketing',
] as const;

const channels = ['In-app', 'Push', 'SMS', 'Email', 'WhatsApp'] as const;

const demoMatrix: Record<(typeof categories)[number], Record<(typeof channels)[number], boolean>> = {
  System: { 'In-app': true, Push: true, SMS: false, Email: true, WhatsApp: false },
  Social: { 'In-app': true, Push: true, SMS: false, Email: false, WhatsApp: false },
  Message: { 'In-app': true, Push: true, SMS: false, Email: true, WhatsApp: true },
  Health: { 'In-app': true, Push: true, SMS: true, Email: true, WhatsApp: true },
  Education: { 'In-app': true, Push: true, SMS: false, Email: true, WhatsApp: false },
  Commerce: { 'In-app': true, Push: true, SMS: false, Email: true, WhatsApp: false },
  Jobs: { 'In-app': true, Push: true, SMS: false, Email: true, WhatsApp: false },
  Events: { 'In-app': true, Push: true, SMS: false, Email: false, WhatsApp: false },
  Matching: { 'In-app': true, Push: true, SMS: false, Email: true, WhatsApp: false },
  Marketing: { 'In-app': false, Push: false, SMS: false, Email: false, WhatsApp: false },
};

export default function NotificationsPage() {
  const [matrix, setMatrix] = useState(demoMatrix);
  const [quietStart, setQuietStart] = useState('22:00');
  const [quietEnd, setQuietEnd] = useState('07:00');
  const [digest, setDigest] = useState('Daily');
  const [language, setLanguage] = useState('English');
  const [updateStatus, setUpdateStatus] = useState('No changes saved');

  const togglePreference = (category: (typeof categories)[number], channel: (typeof channels)[number]) => {
    setMatrix((current) => ({
      ...current,
      [category]: { ...current[category], [channel]: !current[category][channel] },
    }));
    setUpdateStatus('Unsaved demo changes');
  };

  const saveDemoPreferences = () => {
    setUpdateStatus('Demo preferences staged locally; no live provider update');
  };

  return (
    <section className="notifications-page" aria-labelledby="notifications-title">
      <header className="notifications-heading">
        <div>
          <p className="eyebrow">Demo notification center</p>
          <h1 id="notifications-title">Notification preferences</h1>
        </div>
        <span className="demo-badge" aria-label="Static demonstration data">Demo</span>
      </header>

      <p className="provider-note" role="note">
        External providers are unconfigured. This view does not measure or report live delivery performance.
      </p>

      <div className="notifications-layout">
        <section className="preferences-panel" aria-labelledby="preferences-title">
          <h2 id="preferences-title">Channels by category</h2>
          <div className="preferences-table-wrap">
            <table className="preferences-table">
              <thead>
                <tr>
                  <th scope="col">Type</th>
                  {channels.map((channel) => <th scope="col" key={channel}>{channel}</th>)}
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category}>
                    <th scope="row">{category}</th>
                    {channels.map((channel) => (
                      <td key={channel}>
                        <label className="preference-toggle">
                          <input
                            type="checkbox"
                            checked={matrix[category][channel]}
                            onChange={() => togglePreference(category, channel)}
                            aria-label={`${channel} notifications for ${category}`}
                          />
                          <span aria-hidden="true" />
                          <span className="sr-only">{matrix[category][channel] ? 'Enabled' : 'Disabled'}</span>
                        </label>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <aside className="preferences-settings" aria-labelledby="settings-title">
          <h2 id="settings-title">Delivery settings</h2>
          <div className="settings-field">
            <label>Quiet hours</label>
            <div className="quiet-hours">
              <input type="time" value={quietStart} onChange={(event) => { setQuietStart(event.target.value); setUpdateStatus('Unsaved demo changes'); }} aria-label="Quiet hours start" />
              <span>to</span>
              <input type="time" value={quietEnd} onChange={(event) => { setQuietEnd(event.target.value); setUpdateStatus('Unsaved demo changes'); }} aria-label="Quiet hours end" />
            </div>
          </div>
          <label className="settings-field">
            <span>Digest</span>
            <select value={digest} onChange={(event) => { setDigest(event.target.value); setUpdateStatus('Unsaved demo changes'); }}>
              <option>None</option>
              <option>Daily</option>
              <option>Weekly</option>
            </select>
          </label>
          <label className="settings-field">
            <span>Language</span>
            <select value={language} onChange={(event) => { setLanguage(event.target.value); setUpdateStatus('Unsaved demo changes'); }}>
              <option>English</option>
              <option>Swahili</option>
            </select>
          </label>
          <button type="button" className="save-preferences" onClick={saveDemoPreferences}>Save demo preferences</button>
          <p className="update-status" role="status" aria-live="polite">{updateStatus}</p>
        </aside>
      </div>

      <section className="demo-kpis" aria-labelledby="kpis-title">
        <h2 id="kpis-title">Target KPIs</h2>
        <dl>
          <div><dt>Delivery</dt><dd>≥ 99.5% target</dd></div>
          <div><dt>Critical delivery</dt><dd>100% target</dd></div>
          <div><dt>Notification click-through</dt><dd>≥ 20% target</dd></div>
          <div><dt>Opt-out rate</dt><dd>≤ 2% target</dd></div>
          <div><dt>Push latency</dt><dd>≤ 5s target</dd></div>
        </dl>
        <p>Live KPI values are unresolved; no baseline or provider measurement is claimed.</p>
      </section>
    </section>
  );
}

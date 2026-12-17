'use client';

import { useState } from 'react';

const views = ['Day', 'Week', 'Month', 'Agenda'] as const;
const categories = ['Health', 'Education', 'Jobs'] as const;

type Category = (typeof categories)[number];

const demoEvents = [
  { time: '9:00', title: 'Dr. Smith', detail: 'Cardiology · Aga Khan', category: 'Health' as Category },
  { time: '11:00', title: 'CS101 Lecture', detail: 'UoN · Hall B', category: 'Education' as Category },
  { time: '14:00', title: 'Job Interview', detail: 'TechHub Ltd', category: 'Jobs' as Category },
] as const;

export default function CalendarPage() {
  const [view, setView] = useState<(typeof views)[number]>('Week');
  const [activeCategories, setActiveCategories] = useState<readonly Category[]>(categories);
  const [syncStatus, setSyncStatus] = useState('Google, Outlook, and Apple sync are unconfigured.');

  const visibleEvents = demoEvents.filter((event) => activeCategories.includes(event.category));

  const toggleCategory = (category: Category) => {
    setActiveCategories((current) => current.includes(category)
      ? current.filter((item) => item !== category)
      : [...current, category]);
  };

  const requestSync = (provider: 'Google' | 'Outlook' | 'Apple') => {
    setSyncStatus(`${provider} sync is unconfigured; no account was connected and no live sync was started.`);
  };

  return (
    <section className="calendar-page" aria-labelledby="calendar-title">
      <header className="calendar-heading">
        <div>
          <p className="eyebrow">Demo calendar</p>
          <h1 id="calendar-title">Calendar</h1>
        </div>
        <span className="demo-badge" aria-label="Static demonstration data">Demo</span>
      </header>

      <p className="provider-note" role="note">
        External providers are unconfigured. Events below are static demo data; live KPI measurements are unresolved.
      </p>

      <div className="calendar-toolbar">
        <div className="calendar-view-controls" role="group" aria-label="Calendar view">
          {views.map((option) => (
            <button
              type="button"
              key={option}
              aria-pressed={view === option}
              onClick={() => setView(option)}
            >
              {option}
            </button>
          ))}
        </div>

        <fieldset className="calendar-filters" aria-label="Category filters">
          <legend>Category filters</legend>
          {categories.map((category) => (
            <label key={category}>
              <input
                type="checkbox"
                checked={activeCategories.includes(category)}
                onChange={() => toggleCategory(category)}
              />
              {category}
            </label>
          ))}
        </fieldset>
      </div>

      <div className="calendar-layout">
        <section className="calendar-grid-panel" aria-label={`${view} calendar`}>
          <div className="calendar-week-heading" aria-label="Week of Monday 15">
            {['Mon 15', 'Tue 16', 'Wed 17', 'Thu 18'].map((day) => <div key={day}>{day}</div>)}
          </div>

          <div className="calendar-event-grid">
            {['9:00', '11:00', '14:00'].map((time) => (
              <div className="calendar-time-row" key={time}>
                <time>{time}</time>
                <div className="calendar-time-events">
                  {visibleEvents.filter((event) => event.time === time).map((event) => (
                    <article className="calendar-event" key={event.title} aria-label={`${event.time}: ${event.title}, ${event.detail}`}>
                      <strong>{event.title}</strong>
                      <span>{event.detail}</span>
                      <small>{event.category}</small>
                    </article>
                  ))}
                </div>
              </div>
            ))}
            {visibleEvents.length === 0 && (
              <p className="calendar-empty" role="status">No static demo events match the selected categories.</p>
            )}
          </div>

          <div className="mobile-event-list" aria-label="Agenda event rows">
            {visibleEvents.map((event) => (
              <article className="mobile-event-row" key={event.title}>
                <time>{event.time}</time>
                <div>
                  <strong>{event.title}</strong>
                  <span>{event.detail}</span>
                  <small>{event.category}</small>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="calendar-sync-panel" aria-labelledby="sync-title">
          <h2 id="sync-title">Calendar sync</h2>
          <div className="calendar-sync-controls" role="group" aria-label="External calendar providers">
            {(['Google', 'Outlook', 'Apple'] as const).map((provider) => (
              <button type="button" key={provider} onClick={() => requestSync(provider)}>{provider}</button>
            ))}
          </div>
          <p className="sync-status" role="status" aria-live="polite">{syncStatus}</p>
        </aside>
      </div>

      <section className="demo-kpis calendar-kpis" aria-labelledby="calendar-kpis-title">
        <h2 id="calendar-kpis-title">Target KPIs</h2>
        <dl>
          <div><dt>Event creation</dt><dd>≤ 5s target</dd></div>
          <div><dt>Calendar load</dt><dd>≤ 500ms target</dd></div>
          <div><dt>Sync latency</dt><dd>≤ 30s target</dd></div>
          <div><dt>ICS export</dt><dd>≤ 1s target</dd></div>
          <div><dt>Reminder delivery</dt><dd>≥ 99% target</dd></div>
        </dl>
        <p>Live KPI measurements are unresolved; no live Google, Outlook, or Apple sync is claimed.</p>
      </section>
    </section>
  );
}

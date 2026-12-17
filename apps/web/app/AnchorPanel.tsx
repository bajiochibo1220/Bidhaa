'use client';

import { useEffect, useState } from 'react';
import { useAnchor } from './useAnchor';

export default function AnchorPanel() {
  const [open, setOpen] = useState(false);
  const [seedAttempted, setSeedAttempted] = useState(false);
  const anchor = useAnchor();

  useEffect(() => {
    if (!seedAttempted && !anchor.loading && !anchor.error && !anchor.anchor) {
      setSeedAttempted(true);
      void anchor.set({
        anchorId: 'course-bsc-cs',
        sourceType: 'course',
        sourceId: 'bsc-cs',
        sourceTitle: 'BSc Computer Science',
        context: { institution: 'University of Nairobi', requirements: 5 },
        requirements: [
          { requirementId: 'laptop', label: '4GB RAM Lenovo laptop', completed: false, category: 'Technology', businessCount: 14 },
          { requirementId: 'flash', label: '8GB flash drive', completed: false, category: 'Technology', businessCount: 22 },
          { requirementId: 'calculator', label: 'Scientific calculator', completed: false, category: 'Stationery', businessCount: 18 },
          { requirementId: 'lab-coat', label: 'Laboratory coat', completed: false, category: 'Health', businessCount: 12 },
          { requirementId: 'textbook', label: 'BSc CS textbook', completed: false, category: 'Education', businessCount: 9 },
        ],
      });
    }
  }, [anchor, seedAttempted]);

  const count = anchor.anchor?.requirements.length ?? 0;
  const title = anchor.anchor?.sourceTitle ?? 'Current context';

  return (
    <>
      <button className="anchor-launcher" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="anchor-panel">
        Anchor: {title} · {count} requirement{count === 1 ? '' : 's'}
      </button>
      {open && (
        <aside id="anchor-panel" className="anchor-panel" aria-label="Persistent context">
          <div className="anchor-panel-heading">
            <h2>{title}</h2>
            <button type="button" aria-label="Close anchor" onClick={() => void anchor.clear()}>×</button>
          </div>
          {anchor.loading && <p role="status">Loading anchor…</p>}
          {anchor.error && <p role="alert">{anchor.error}</p>}
          {!anchor.anchor && <p>No active anchor. Explore a course or business to create one.</p>}
          {anchor.anchor && (
            <>
              <ol>
                {anchor.anchor.requirements.map((requirement) => (
                  <li key={requirement.requirementId}>
                    <a href="/search">
                      {requirement.category ?? 'Requirement'} ({requirement.businessCount ?? 0} businesses) — {requirement.label}
                    </a>
                  </li>
                ))}
              </ol>
              <nav className="anchor-actions" aria-label="Anchor actions">
                <a href="/search">Back to requirements</a>
                <a href="/quotes">Get full quote</a>
              </nav>
              <p className="draft-label">Quote status: draft. No payment or binding offer.</p>
            </>
          )}
        </aside>
      )}
    </>
  );
}

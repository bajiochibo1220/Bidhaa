'use client';

import { useMemo, useState } from 'react';
import { useAuditLog } from '../useAuditLog';

const entries = [
  { id: 'audit-1', at: '2026-12-15 09:12', actor: 'User', action: 'login', category: 'auth', entity: 'session-1' },
  { id: 'audit-2', at: '2026-12-15 09:18', actor: 'Admin', action: 'permission_change', category: 'admin', entity: 'sub-admin-1' },
  { id: 'audit-3', at: '2026-12-15 09:24', actor: 'System', action: 'expire', category: 'consent', entity: 'consent-1' },
];

export default function AuditLogPage() {
  const [scope, setScope] = useState<'admin' | 'compliance'>('admin');
  const [category, setCategory] = useState('all');
  const [action, setAction] = useState('');
  const audit = useAuditLog({ scope: 'compliance', ...(category !== 'all' ? { category } : {}) });

  const filtered = useMemo(() => entries.filter((entry) =>
    (category === 'all' || entry.category === category)
    && (!action || entry.action.toLowerCase().includes(action.toLowerCase()))
  ), [category, action]);

  return (
    <section className="surface-page" aria-labelledby="audit-log-title">
      <header className="page-heading">
        <div>
          <p className="eyebrow">Shared Kernel</p>
          <h1 id="audit-log-title">Audit log</h1>
        </div>
        <span className="status-chip">Append-only demo</span>
      </header>

      <p className="source-disclosure">Read-only source-bounded viewer. Live authorization, compliance routing, and database persistence are not configured.</p>

      <div className="filter-row" role="search" aria-label="Audit log filters">
        <label>Scope<select value={scope} onChange={(event) => setScope(event.target.value as 'admin' | 'compliance')}><option value="admin">Admin</option><option value="compliance">Compliance officer</option></select></label>
        <label>Category<select value={category} onChange={(event) => setCategory(event.target.value)}><option value="all">All</option><option value="auth">Auth</option><option value="consent">Consent</option><option value="admin">Admin</option><option value="transactions">Transactions</option><option value="moderation">Moderation</option><option value="handoffs">Handoffs</option></select></label>
        <label>Action<input value={action} onChange={(event) => setAction(event.target.value)} placeholder="Filter action" /></label>
      </div>

      <div className="audit-export-actions" aria-label="Audit exports">
        <button type="button" onClick={() => void audit.exportAudit('csv')}>Export CSV</button>
        <button type="button" onClick={() => void audit.exportAudit('pdf')}>Export PDF</button>
      </div>

      {scope === 'compliance' && <p className="status-note" role="status">Full-scope fixture view is shown only as a local UI contract; no compliance role is asserted.</p>}

      <div className="table-shell" role="region" aria-label="Audit entries" tabIndex={0}>
        <table>
          <thead><tr><th scope="col">Time</th><th scope="col">Actor</th><th scope="col">Action</th><th scope="col">Category</th><th scope="col">Entity</th></tr></thead>
          <tbody>{filtered.map((entry) => <tr key={entry.id}><td>{entry.at}</td><td>{entry.actor}</td><td>{entry.action}</td><td>{entry.category}</td><td>{entry.entity}</td></tr>)}</tbody>
        </table>
        {filtered.length === 0 && <p role="status">No audit entries match this filter.</p>}
      </div>
    </section>
  );
}

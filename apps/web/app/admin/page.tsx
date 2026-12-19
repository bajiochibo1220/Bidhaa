'use client';

import { useEffect, useState, type FormEvent } from 'react';

type AdminUser = { readonly id: string; readonly fullName: string; readonly role: string };
type Application = { readonly id: string; readonly category: string; readonly subType: string | null; readonly ownership: string | null; readonly status: string; readonly createdAt: string; readonly documentRefs: readonly string[]; readonly owner: { readonly fullName: string; readonly email: string | null; readonly phoneE164: string | null } };
type ApplicationDocumentLink = { readonly id: string; readonly format: string; readonly byteSize: number; readonly downloadUrl: string };
type ModerationReport = { readonly id: string; readonly reporterId: string; readonly postId: string | null; readonly userId: string | null; readonly reason: string; readonly notes: string | null; readonly anonymous: boolean; readonly createdAt: string; readonly post: { readonly title: string | null; readonly body: string; readonly status: string; readonly authorId: string | null; readonly authorBusinessId: string | null } | null };

export default function AdminPage() {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [applications, setApplications] = useState<readonly Application[]>([]);
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [code, setCode] = useState('');
  const [message, setMessage] = useState(''); const [busy, setBusy] = useState(false);
  const [documentLinks, setDocumentLinks] = useState<Readonly<Record<string, readonly ApplicationDocumentLink[]>>>({});
  const [reports, setReports] = useState<readonly ModerationReport[]>([]);

  async function loadSession() {
    const response = await fetch('/api/auth/session', { cache: 'no-store' });
    if (!response.ok) return;
    const result = await response.json() as { user?: AdminUser | null };
    if (result.user?.role === 'admin') setUser(result.user);
  }
  async function loadQueue() {
    const response = await fetch('/api/admin/applications', { cache: 'no-store' });
    const result = await response.json() as { applications?: Application[]; error?: string };
    if (response.ok) setApplications(result.applications ?? []); else setMessage(result.error ?? 'Review queue could not be loaded.');
  }
  async function loadReports() {
    const response = await fetch('/api/admin/reports', { cache: 'no-store' });
    const result = await response.json() as { reports?: ModerationReport[]; error?: string };
    if (response.ok) setReports(result.reports ?? []); else setMessage(result.error ?? 'Moderation queue could not be loaded.');
  }
  useEffect(() => { void loadSession(); }, []);
  useEffect(() => { if (user) { void loadQueue(); void loadReports(); } }, [user]);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage('');
    try {
      const response = await fetch('/api/admin/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email, password, code }) });
      const result = await response.json() as { user?: AdminUser; error?: string };
      if (!response.ok) throw new Error(result.error ?? 'Sign-in failed.');
      setUser(result.user ?? null); setPassword(''); setCode('');
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Admin sign-in failed.'); }
    finally { setBusy(false); }
  }
  async function decide(application: Application, decision: 'approved' | 'rejected' | 'more_information') {
    const reason = window.prompt(decision === 'approved' ? 'Add a review note' : 'Explain this decision to the business owner');
    if (!reason?.trim()) return;
    const response = await fetch('/api/admin/applications', { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: application.id, decision, reason }) });
    const result = await response.json() as { error?: string };
    if (!response.ok) { setMessage(result.error ?? 'Application review failed.'); return; }
    setApplications((current) => current.filter((item) => item.id !== application.id)); setMessage('Review decision saved and recorded.');
  }
  async function loadDocuments(application: Application) {
    const response = await fetch(`/api/admin/applications/${encodeURIComponent(application.id)}/documents`, { cache: 'no-store' });
    const result = await response.json() as { documents?: ApplicationDocumentLink[]; error?: string };
    if (!response.ok) { setMessage(result.error ?? 'Documents could not be loaded.'); return; }
    setDocumentLinks((current) => ({ ...current, [application.id]: result.documents ?? [] }));
  }
  async function reviewReport(report: ModerationReport, decision: 'dismissed' | 'content_removed' | 'account_actioned') {
    setBusy(true); setMessage('');
    try {
      const response = await fetch('/api/admin/reports', { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: report.id, decision }) });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error ?? 'Report review failed.');
      setReports((current) => current.filter((item) => item.id !== report.id));
      setMessage('Moderation decision saved to the audit trail.');
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Report review failed.'); }
    finally { setBusy(false); }
  }

  if (!user) return <div className="auth-page"><section className="auth-card" aria-labelledby="admin-title"><a className="auth-back" href="/">← Back to BidhaaLink</a><span className="auth-eyebrow">Restricted access</span><h1 id="admin-title">Administrator sign in</h1><p>Use your provisioned administrator account and authenticator code.</p><form onSubmit={(event) => void signIn(event)}><label>Email<input type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} /></label><label>Password<input type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} /></label><label>Authenticator code<input inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required value={code} onChange={(event) => setCode(event.target.value)} /></label>{message && <p className="auth-message" role="alert">{message}</p>}<button className="auth-primary" disabled={busy}>{busy ? 'Checking…' : 'Sign in securely'}</button></form></section></div>;

  return <section className="admin-console"><header><div><span className="auth-eyebrow">Platform operations</span><h1>Administrator console</h1></div><button type="button" onClick={async () => { await fetch('/api/auth/logout', { method: 'POST' }); setUser(null); }}>Sign out</button></header><nav aria-label="Admin tools"><a href="#verification">Verification queue</a><a href="#moderation">Reports</a><a href="#categories">Categories</a><a href="#audit">Audit log</a></nav>{message && <p role="status">{message}</p>}<section id="verification"><h2>Business verification</h2>{applications.length === 0 ? <p>No applications are waiting for review.</p> : applications.map((application) => <article key={application.id}><div><h3>{application.owner.fullName}</h3><p>{application.category}{application.subType ? ` · ${application.subType}` : ''}{application.ownership ? ` · ${application.ownership}` : ''}</p><p>{application.owner.email ?? application.owner.phoneE164} · Submitted {new Date(application.createdAt).toLocaleDateString()}</p>{application.documentRefs.length > 0 && <><button type="button" onClick={() => void loadDocuments(application)}>View verification documents</button>{documentLinks[application.id]?.map((document) => <a key={document.id} className="admin-document-link" href={document.downloadUrl} target="_blank" rel="noreferrer">Open {document.format.toUpperCase()} · {(document.byteSize / 1024).toFixed(0)} KB</a>)}</>}</div><div className="admin-review-actions"><button onClick={() => void decide(application, 'approved')}>Approve</button><button onClick={() => void decide(application, 'more_information')}>Request information</button><button onClick={() => void decide(application, 'rejected')}>Reject</button></div></article>)}</section><section id="moderation"><h2>Reports</h2>{reports.length === 0 ? <p>No reports are waiting for review.</p> : reports.map((report) => <article key={report.id}><div><h3>{report.reason.replaceAll('_', ' ')}</h3><p>Submitted {new Date(report.createdAt).toLocaleString()} · {report.anonymous ? 'Anonymous report' : 'Reporter reference recorded'}</p>{report.postId && <p>Post {report.postId}{report.post ? ` · ${report.post.title ?? report.post.body.slice(0, 180)}` : ' · Post no longer available'}</p>}{report.userId && <p>Reported account: {report.userId}</p>}{report.notes && <p>{report.notes}</p>}</div><div className="admin-review-actions"><button disabled={busy} onClick={() => void reviewReport(report, 'dismissed')}>Dismiss</button>{report.postId && <button disabled={busy} onClick={() => void reviewReport(report, 'content_removed')}>Remove post</button>}{report.userId && <button disabled={busy} onClick={() => void reviewReport(report, 'account_actioned')}>Record account action</button>}</div></article>)}</section><section id="categories"><h2>Business categories</h2><p>Category configuration is maintained in the shared category registry and database seed command.</p></section><section id="audit"><h2>Audit trail</h2><p>Verification and moderation decisions are recorded in the audit log.</p></section></section>;
}

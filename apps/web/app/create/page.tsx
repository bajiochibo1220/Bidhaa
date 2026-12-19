'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Picker, { type PickerOption } from '../Picker';
import { DEFAULT_CATEGORIES } from '../../../../packages/shared-kernel/src/category-registry/index.ts';

const categories = [...DEFAULT_CATEGORIES].sort((a, b) => a.name.localeCompare(b.name));
const categoryOptions: readonly PickerOption[] = categories.map(({ slug, name }) => ({ value: slug, label: name }));
const formatOptions: readonly PickerOption[] = [{ value: 'text', label: 'Text post' }, { value: 'photo', label: 'Photo' }, { value: 'video', label: 'Video' }, { value: 'article', label: 'Article' }];

export default function CreatePostPage() {
  const [body, setBody] = useState('');
  const [category, setCategory] = useState('health');
  const [format, setFormat] = useState('text');
  const [title, setTitle] = useState('');
  const [mediaUrl, setMediaUrl] = useState('');
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem('bidhaalink-post-draft');
    if (!saved) return;
    try {
      const draft = JSON.parse(saved) as { body?: string; category?: string; format?: string; title?: string; mediaUrl?: string };
      setBody(draft.body ?? ''); setCategory(draft.category ?? 'health'); setFormat(draft.format ?? 'text'); setTitle(draft.title ?? ''); setMediaUrl(draft.mediaUrl ?? '');
    } catch { window.localStorage.removeItem('bidhaalink-post-draft'); }
  }, []);

  useEffect(() => {
    if (body || title || mediaUrl) window.localStorage.setItem('bidhaalink-post-draft', JSON.stringify({ body, category, format, title, mediaUrl }));
  }, [body, category, format, title, mediaUrl]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setStatus('');
    try {
      const response = await fetch('/api/feed/posts', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ body, title, category, format, mediaUrl: mediaUrl || undefined, publish: 'publish' }) });
      const payload = await response.json() as { error?: string };
      if (response.status === 401) { window.location.assign('/login?next=%2Fcreate'); return; }
      if (!response.ok) throw new Error(payload.error ?? 'Post could not be published.');
      window.localStorage.removeItem('bidhaalink-post-draft'); window.location.assign('/');
    } catch (error) { setStatus(error instanceof Error ? error.message : 'Post could not be published.'); }
    finally { setBusy(false); }
  }

  return <section className="composer-page" aria-labelledby="composer-title">
    <header><p className="eyebrow">Share with your community</p><h1 id="composer-title">Create a post</h1></header>
    <form className="composer-form" onSubmit={(event) => void submit(event)}>
      <label>What would you like to share?<textarea value={body} onChange={(event) => setBody(event.target.value)} maxLength={5000} required placeholder="Share something useful with your community" /></label>
      <label>Title <span className="auth-optional">optional</span><input value={title} onChange={(event) => setTitle(event.target.value)} maxLength={180} /></label>
      <div className="composer-picker-row"><label>Category<Picker label="Category" value={category} options={categoryOptions} onChange={setCategory}/></label><label>Post type<Picker label="Post type" value={format} options={formatOptions} onChange={setFormat}/></label></div>
      {format !== 'text' && <label>Media link<input type="url" inputMode="url" value={mediaUrl} onChange={(event) => setMediaUrl(event.target.value)} placeholder="https://…" /><small>Use a secure HTTPS media link.</small></label>}
      {status && <p role="alert" className="auth-message">{status}</p>}
      <div className="composer-actions"><button type="submit" disabled={busy}>{busy ? 'Publishing…' : 'Publish to the feed'}</button><a href="/">Cancel</a></div>
    </form>
  </section>;
}

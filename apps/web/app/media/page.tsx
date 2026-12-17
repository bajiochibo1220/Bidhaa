'use client';

import { useState, type ChangeEvent } from 'react';

const chunkSizeBytes = 1024 * 1024;

export default function MediaPage() {
  const [fileName, setFileName] = useState('');
  const [altText, setAltText] = useState('');
  const [caption, setCaption] = useState('');
  const [privacy, setPrivacy] = useState<'private' | 'authorized' | 'public'>('private');
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('Choose a file to stage a resumable demo upload.');
  const [libraryFilter, setLibraryFilter] = useState<'All' | 'Images' | 'Videos' | 'Docs'>('All');

  const selectFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setProgress(0);
    setStatus(`${file.name} selected · ${(file.size / 1024).toFixed(1)} KB · ${Math.ceil(file.size / chunkSizeBytes)} demo chunks`);
  };

  const uploadDemo = () => {
    if (!fileName) {
      setStatus('Choose an image, video, audio, or document before uploading.');
      return;
    }
    if (privacy === 'public' && !altText.trim()) {
      setStatus('Public media requires alternative text.');
      return;
    }
    setProgress(100);
    setStatus('Demo chunks staged locally. No file was sent and no live provider processed it.');
  };

  return (
    <section className="media-page" aria-labelledby="media-title">
      <header className="media-heading">
        <div><p className="eyebrow">Shared media demo</p><h1 id="media-title">Media</h1></div>
        <span className="demo-badge">Demo</span>
      </header>

      <p className="provider-note" role="note">
        Storage, CDN, transformation, transcoding, and streaming providers are unconfigured. This journey stages local metadata and chunk progress only.
      </p>

      <div className="media-layout">
        <div>
          <section className="media-uploader" aria-labelledby="uploader-title">
            <h2 id="uploader-title">Media uploader</h2>
            <label className="media-drop">
              <input type="file" accept="image/*,video/*,audio/*,.pdf,.doc,.docx" onChange={selectFile} />
              <span><strong>{fileName || 'Drop or tap to choose'}</strong><br />Desktop drag-drop or phone tap · 1 MB demo chunks</span>
            </label>

            <div className="media-fields">
              <label className="media-alt">Alt text<input value={altText} onChange={(event) => setAltText(event.target.value)} placeholder="Describe the visual or leave blank for private media" /></label>
              <label>Caption<textarea value={caption} onChange={(event) => setCaption(event.target.value)} placeholder="Optional captions or description" /></label>
              <label>Privacy<select value={privacy} onChange={(event) => setPrivacy(event.target.value as typeof privacy)}><option value="private">Private</option><option value="authorized">Authorized</option><option value="public">Public</option></select></label>
            </div>

            <div className="media-progress" role="progressbar" aria-label="Upload progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><span style={{ width: `${progress}%` }} /></div>
            <p className="media-status" role="status">{status}</p>

            <div className="media-actions">
              <button type="button" className="media-upload" onClick={uploadDemo} disabled={!fileName}>Stage upload</button>
              <button type="button" disabled>Pause</button>
              <button type="button" disabled>Retry</button>
            </div>
          </section>

          <section className="media-library" aria-labelledby="library-title">
            <header className="media-library-heading">
              <h2 id="library-title">Media Library</h2>
              <button type="button" disabled aria-label="Add media">+ Add</button>
            </header>
            <div className="media-library-tabs" role="group" aria-label="Media library filters">
              {(['All', 'Images', 'Videos', 'Docs'] as const).map((filter) => (
                <button type="button" key={filter} aria-pressed={libraryFilter === filter} onClick={() => setLibraryFilter(filter)}>{filter}</button>
              ))}
            </div>
            <div className="media-grid">
              {[
                { id: 'image-1', kind: 'image' as const, label: 'Image · alt text required' },
                { id: 'video-1', kind: 'video' as const, label: 'Video · captions/transcript' },
                { id: 'image-2', kind: 'image' as const, label: 'Image · public privacy' },
                { id: 'document-1', kind: 'document' as const, label: 'Document · preview unavailable' },
              ].filter((item) => libraryFilter === 'All' || (libraryFilter === 'Images' && item.kind === 'image') || (libraryFilter === 'Videos' && item.kind === 'video') || (libraryFilter === 'Docs' && item.kind === 'document')).map((item) => (
                <article className="media-frame" key={item.id} aria-label={item.label}>
                  <span>{item.kind === 'image' ? 'IMG' : item.kind === 'video' ? 'VID' : 'DOC'}<small>{item.label}</small></span>
                </article>
              ))}
            </div>

            <section className="media-video-player" aria-label="Full-screen video player demo">
              <div className="video-player-frame">
                <span>Full-screen video</span>
                <div className="video-player-actions" aria-label="Video actions">
                  <button type="button" disabled aria-label="Like">234</button>
                  <button type="button" disabled aria-label="Comments">18</button>
                  <button type="button" disabled aria-label="Share">45</button>
                  <button type="button" disabled aria-label="Save">Save 12</button>
                </div>
              </div>
              <p><strong>@facility</strong> · 3 · Caption text... · Caption unavailable without a live VTT track.</p>
            </section>
          </section>
        </div>

        <aside className="media-kpis" aria-labelledby="media-kpis-title">
          <h2 id="media-kpis-title">Target KPIs</h2>
          <dl>
            <div><dt>Upload start</dt><dd>Target measured live</dd></div>
            <div><dt>Chunk retry</dt><dd>Target measured live</dd></div>
            <div><dt>Image lazy load</dt><dd>Target measured live</dd></div>
            <div><dt>Video stream start</dt><dd>≤ 1 s target</dd></div>
            <div><dt>CDN delivery</dt><dd>Worldwide target</dd></div>
          </dl>
          <p>Live media throughput, thumbnail, CDN, and streaming measurements remain unresolved.</p>
        </aside>
      </div>
    </section>
  );
}

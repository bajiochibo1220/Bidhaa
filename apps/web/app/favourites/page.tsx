'use client';

import { useEffect, useMemo, useState } from 'react';

type FavouriteDemo = {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly action: string;
  readonly folder?: string;
  readonly notes: string;
};

const initialFavourites: FavouriteDemo[] = [
  { id: 'bank-equity', name: 'Equity Bank', category: 'Banks', action: 'Online Banking', notes: '' },
  { id: 'bank-kcb', name: 'KCB', category: 'Banks', action: 'Mobile Banking', notes: '' },
  { id: 'bank-family', name: 'Family Bank', category: 'Banks', action: 'Register', notes: '' },
  { id: 'university-nairobi', name: 'University of Nairobi', category: 'Universities', action: 'Student Portal · E-Learning · Fees', notes: '' },
  { id: 'university-strathmore', name: 'Strathmore University', category: 'Universities', action: 'Student Portal · Fees', notes: '' },
  { id: 'hospital-agakhan', name: 'Aga Khan Hospital', category: 'Hospitals', action: 'Patient Portal', notes: '' },
  { id: 'hospital-nairobi', name: 'Nairobi Hospital', category: 'Hospitals', action: 'Book Now', notes: '' },
  { id: 'salon-glow', name: 'Glow Salon', category: 'Salons', action: 'Book', notes: '' },
  { id: 'provider-jane-smith', name: 'Dr. Jane Smith', category: 'Providers', action: 'Book', notes: '' },
  { id: 'course-bsc-cs', name: 'BSc Computer Science · UoN', category: 'Courses', action: 'Student Portal', notes: '' },
  { id: 'job-cardiologist', name: 'Cardiologist · Aga Khan', category: 'Jobs', action: 'View Profile', notes: '' },
];

const storageKey = 'bidhaalink-favourites-demo-v1';

export default function FavouritesPage() {
  const [favourites, setFavourites] = useState(initialFavourites);
  const [folders, setFolders] = useState<string[]>([]);
  const [query, setQuery] = useState('');
  const [selectedFolder, setSelectedFolder] = useState('');
  const [newFolder, setNewFolder] = useState('');
  const [draggedId, setDraggedId] = useState<string | undefined>();
  const [status, setStatus] = useState('Demo favourites are stored in this browser.');
  const [storageLoaded, setStorageLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as { favourites?: FavouriteDemo[]; folders?: string[] };
        if (Array.isArray(parsed.favourites) && Array.isArray(parsed.folders)) {
          setFavourites(parsed.favourites);
          setFolders(parsed.folders);
        }
      }
    } catch {
      setStatus('Saved demo data could not be read; current examples are shown.');
    } finally {
      setStorageLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!storageLoaded) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({ favourites, folders }));
    } catch {
      setStatus('Browser storage is unavailable; changes will not persist after closing this tab.');
    }
  }, [favourites, folders, storageLoaded]);

  const visible = useMemo(() => favourites.filter((item) => {
    const matchesText = `${item.name} ${item.category} ${item.notes}`.toLowerCase().includes(query.trim().toLowerCase());
    return matchesText && (!selectedFolder || item.folder === selectedFolder);
  }), [favourites, query, selectedFolder]);

  const grouped = useMemo(() => visible.reduce<Record<string, FavouriteDemo[]>>((groups, item) => {
    (groups[item.category] ??= []).push(item);
    return groups;
  }, {}), [visible]);

  const persistOrder = (fromId: string, toId: string) => {
    setFavourites((current) => {
      const next = [...current];
      const fromIndex = next.findIndex((item) => item.id === fromId);
      const toIndex = next.findIndex((item) => item.id === toId);
      if (fromIndex < 0 || toIndex < 0) return current;
      const [moved] = next.splice(fromIndex, 1);
      if (moved) next.splice(toIndex, 0, moved);
      return next;
    });
    setStatus('Favourite order updated in this browser.');
  };

  const moveBy = (id: string, offset: number) => {
    const index = favourites.findIndex((item) => item.id === id);
    const target = favourites[index + offset];
    if (target) persistOrder(id, target.id);
  };

  const createFolder = () => {
    const name = newFolder.trim();
    if (!name || folders.includes(name)) {
      setStatus('Enter a unique folder name.');
      return;
    }
    setFolders((current) => [...current, name]);
    setNewFolder('');
    setStatus(`Folder ${name} created in this browser.`);
  };

  const assignFolder = (id: string, folder: string) => {
    setFavourites((current) => current.map((item) => {
      if (item.id !== id) return item;
      const { folder: _currentFolder, ...withoutFolder } = item;
      return folder ? { ...withoutFolder, folder } : withoutFolder;
    }));
  };

  return (
    <section className="favourites-page" aria-labelledby="favourites-title">
      <header className="favourites-heading">
        <div>
          <p className="eyebrow">Personal collection · Demo</p>
          <h1 id="favourites-title">My Favourites</h1>
        </div>
        <span className="favourites-count">{visible.length} saved</span>
      </header>

      <div className="favourites-toolbar">
        <label className="favourites-search">
          <span>Search favourites</span>
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search names, categories, notes" />
        </label>
        <label className="favourites-folder-filter">
          <span>Folder</span>
          <select value={selectedFolder} onChange={(event) => setSelectedFolder(event.target.value)}>
            <option value="">All favourites</option>
            {folders.map((folder) => <option key={folder}>{folder}</option>)}
          </select>
        </label>
      </div>

      <form className="favourites-create-folder" onSubmit={(event) => { event.preventDefault(); createFolder(); }}>
        <label htmlFor="new-favourite-folder">Create folder</label>
        <input id="new-favourite-folder" value={newFolder} onChange={(event) => setNewFolder(event.target.value)} placeholder="Folder name" />
        <button type="submit">Add folder</button>
      </form>

      <p className="favourites-demo-note">Demo favourites are stored in this browser. API sync, account sync and handoff destinations are not configured.</p>

      {Object.keys(grouped).length ? Object.entries(grouped).map(([category, items]) => (
        <section className="favourite-category" key={category} aria-labelledby={`category-${category}`}>
          <header><h2 id={`category-${category}`}>{category}</h2><span>{items.length}</span></header>
          <ul>
            {items.map((item) => (
              <li
                key={item.id}
                className="favourite-row"
                draggable
                onDragStart={() => setDraggedId(item.id)}
                onDragOver={(event) => event.preventDefault()}
                onDrop={() => { if (draggedId && draggedId !== item.id) persistOrder(draggedId, item.id); setDraggedId(undefined); }}
                onDragEnd={() => setDraggedId(undefined)}
              >
                <span className="favourite-mark" aria-hidden="true">{item.name.slice(0, 1)}</span>
                <div className="favourite-details">
                  <strong>{item.name}</strong>
                  <label className="favourite-notes"><span>Notes</span><textarea value={item.notes} rows={1} placeholder="Add a private note" onChange={(event) => setFavourites((current) => current.map((entry) => entry.id === item.id ? { ...entry, notes: event.target.value } : entry))} /></label>
                </div>
                <label className="favourite-row-folder"><span>Folder</span><select value={item.folder ?? ''} onChange={(event) => assignFolder(item.id, event.target.value)} aria-label={`Folder for ${item.name}`}><option value="">None</option>{folders.map((folder) => <option key={folder}>{folder}</option>)}</select></label>
                <div className="favourite-actions">
                  <button type="button" className="favourite-quick-action" onClick={() => setStatus('Handoff destination is not configured for this demo.')}>{item.action}</button>
                  <button type="button" aria-label={`Move ${item.name} up`} title="Move up" onClick={() => moveBy(item.id, -1)}>↑</button>
                  <button type="button" aria-label={`Move ${item.name} down`} title="Move down" onClick={() => moveBy(item.id, 1)}>↓</button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )) : <p className="favourites-empty" role="status">No favourites match this search.</p>}

      <p className="favourites-status" role="status" aria-live="polite">{status}</p>

      <section className="favourites-kpis" aria-labelledby="favourites-kpis-title">
        <h2 id="favourites-kpis-title">Target KPIs</h2>
        <dl>
          <div><dt>Favourites adoption</dt><dd>60% target</dd></div>
          <div><dt>Average favourites per user</dt><dd>5 target</dd></div>
          <div><dt>Handoff from favourite</dt><dd>30% target</dd></div>
          <div><dt>Load time</dt><dd>300ms target</dd></div>
          <div><dt>Reorder accuracy</dt><dd>100% target</dd></div>
        </dl>
        <p>Live measurements unresolved; this local demo does not report production adoption or handoff data.</p>
      </section>
    </section>
  );
}

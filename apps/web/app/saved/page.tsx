'use client';

import { useEffect, useState } from 'react';
import FeedIcon from '../FeedIcon';

type SaveCollection = { readonly id: string; readonly name: string; readonly isDefault: boolean };
type SavedItem = {
  readonly id: string;
  readonly savedAt: string;
  readonly post: {
    readonly id: string;
    readonly authorName: string;
    readonly authorVerified: boolean;
    readonly categoryName: string;
    readonly title: string | null;
    readonly body: string;
    readonly price: number | null;
    readonly currency: string;
  };
};

export default function SavedPage() {
  const [collections, setCollections] = useState<readonly SaveCollection[]>([]);
  const [selectedCollectionId, setSelectedCollectionId] = useState('');
  const [items, setItems] = useState<readonly SavedItem[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [loadingCollections, setLoadingCollections] = useState(true);
  const [loadingItems, setLoadingItems] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState('');
  const [needsLogin, setNeedsLogin] = useState(false);
  const [status, setStatus] = useState('');
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [retryToken, setRetryToken] = useState(0);

  useEffect(() => {
    let active = true;
    setLoadingCollections(true);
    setError('');
    setNeedsLogin(false);
    fetch('/api/feed/save-collections', { cache: 'no-store' })
      .then(async (response) => {
        if (response.status === 401) {
          if (active) setNeedsLogin(true);
          return;
        }
        const payload = await response.json() as { collections?: SaveCollection[]; error?: string };
        if (!response.ok || !Array.isArray(payload.collections)) throw new Error(payload.error ?? 'Saved collections could not be loaded.');
        const allCollection = payload.collections.find((collection) => collection.isDefault && collection.name === 'All');
        if (!allCollection) throw new Error('Your saved collections could not be loaded.');
        if (active) {
          setCollections(payload.collections);
          setSelectedCollectionId((current) => current || allCollection.id);
        }
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : 'Saved collections could not be loaded.');
      })
      .finally(() => {
        if (active) setLoadingCollections(false);
      });
    return () => { active = false; };
  }, [retryToken]);

  useEffect(() => {
    if (!selectedCollectionId || needsLogin) return;
    let active = true;
    setLoadingItems(true);
    setItems([]);
    setNextCursor(null);
    setError('');
    const query = new URLSearchParams({ collectionId: selectedCollectionId });
    fetch(`/api/feed/saved?${query}`, { cache: 'no-store' })
      .then(async (response) => {
        if (response.status === 401) {
          if (active) setNeedsLogin(true);
          return;
        }
        const payload = await response.json() as { items?: SavedItem[]; nextCursor?: string | null; error?: string };
        if (!response.ok || !Array.isArray(payload.items)) throw new Error(payload.error ?? 'Saved posts could not be loaded.');
        if (active) {
          setItems(payload.items);
          setNextCursor(payload.nextCursor ?? null);
        }
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : 'Saved posts could not be loaded.');
      })
      .finally(() => {
        if (active) setLoadingItems(false);
      });
    return () => { active = false; };
  }, [selectedCollectionId, retryToken, needsLogin]);

  const loadMore = async () => {
    if (!nextCursor || loadingMore) return;
    setLoadingMore(true);
    setError('');
    try {
      const query = new URLSearchParams({ collectionId: selectedCollectionId, cursor: nextCursor });
      const response = await fetch(`/api/feed/saved?${query}`, { cache: 'no-store' });
      if (response.status === 401) {
        setNeedsLogin(true);
        return;
      }
      const payload = await response.json() as { items?: SavedItem[]; nextCursor?: string | null; error?: string };
      if (!response.ok || !Array.isArray(payload.items)) throw new Error(payload.error ?? 'More saved posts could not be loaded.');
      setItems((current) => [...current, ...(payload.items ?? [])]);
      setNextCursor(payload.nextCursor ?? null);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'More saved posts could not be loaded. Please retry.');
    } finally {
      setLoadingMore(false);
    }
  };

  const removeSaved = async (item: SavedItem) => {
    setRemovingId(item.id);
    setStatus('');
    try {
      const response = await fetch(`/api/feed/posts/${encodeURIComponent(item.post.id)}/save`, { method: 'DELETE' });
      if (response.status === 401) {
        setNeedsLogin(true);
        return;
      }
      const result = await response.json() as { saved?: boolean; error?: string };
      if (!response.ok || result.saved !== false) throw new Error(result.error ?? 'This post could not be removed from saved posts.');
      setItems((current) => current.filter((savedItem) => savedItem.id !== item.id));
      setStatus('Post removed from saved posts.');
    } catch (cause) {
      setStatus(cause instanceof Error ? cause.message : 'This post could not be removed. Please retry.');
    } finally {
      setRemovingId(null);
    }
  };

  return (
    <section className="favourites-page saved-page" aria-labelledby="saved-title">
      <header className="favourites-heading">
        <div>
          <p className="eyebrow">Social feed</p>
          <h1 id="saved-title">Saved posts</h1>
        </div>
        <a className="saved-feed-link" href="/"><FeedIcon name="arrow"/>Explore feed</a>
      </header>

      {loadingCollections ? <p className="favourites-empty" role="status">Loading your collections…</p> : needsLogin ? (
        <div className="favourites-empty">
          <p>Sign in to see your saved posts.</p>
          <a href="/login?next=%2Fsaved">Sign in</a>
        </div>
      ) : error && collections.length === 0 ? (
        <div className="favourites-empty" role="alert"><p>{error}</p><button type="button" onClick={() => setRetryToken((current) => current + 1)}>Retry</button></div>
      ) : <>
        <nav className="saved-collection-tabs" aria-label="Saved collections">
          {collections.map((collection) => <button
            type="button"
            key={collection.id}
            aria-pressed={selectedCollectionId === collection.id}
            onClick={() => { setSelectedCollectionId(collection.id); setStatus(''); }}
          >{collection.name}</button>)}
        </nav>
        {error && <div className="favourites-empty" role="alert"><p>{error}</p><button type="button" onClick={() => setRetryToken((current) => current + 1)}>Retry</button></div>}
        {loadingItems && <p className="favourites-empty" role="status">Loading saved posts…</p>}
        {!loadingItems && !error && items.length === 0 && <div className="favourites-empty" role="status"><p>This collection is empty.</p><a href="/">Find posts to save</a></div>}
        {!loadingItems && items.length > 0 && <ul className="favourite-feed-list" aria-label="Saved feed posts">
          {items.map((item) => {
            const post = item.post;
            const title = post.title?.trim() || `${post.categoryName} post`;
            return <li className="favourite-feed-card" key={item.id}>
              <span className="favourite-mark" aria-hidden="true">{post.authorName.trim().slice(0, 1).toUpperCase() || 'B'}</span>
              <div className="favourite-feed-details">
                <p>{post.authorName}{post.authorVerified ? ' · Verified' : ''} · {post.categoryName}</p>
                <a href={`/feed/${encodeURIComponent(post.id)}`}>{title}</a>
                <p>{post.body}</p>
                {post.price !== null && post.currency === 'KES' && <strong>KSh {new Intl.NumberFormat('en-KE').format(post.price)}</strong>}
                <time dateTime={item.savedAt}>Saved {new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(item.savedAt))}</time>
              </div>
              <button type="button" className="favourite-remove-button" aria-label={`Remove ${title} from saved posts`} disabled={removingId === item.id} onClick={() => void removeSaved(item)}>
                {removingId === item.id ? 'Removing…' : 'Remove'}
              </button>
            </li>;
          })}
        </ul>}
        {nextCursor && !loadingItems && <button className="saved-load-more" type="button" onClick={() => void loadMore()} disabled={loadingMore}>{loadingMore ? 'Loading…' : 'Load more'}</button>}
      </>}
      {status && <p className="favourites-status" role="status" aria-live="polite">{status}</p>}
    </section>
  );
}

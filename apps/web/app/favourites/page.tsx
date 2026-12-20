'use client';

import { useEffect, useState } from 'react';

type FeedFavourite = {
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

export default function FavouritesPage() {
  const [favourites, setFavourites] = useState<readonly FeedFavourite[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [needsLogin, setNeedsLogin] = useState(false);
  const [status, setStatus] = useState('');
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [retryToken, setRetryToken] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    setNeedsLogin(false);
    fetch('/api/feed/favourites', { cache: 'no-store' })
      .then(async (response) => {
        if (response.status === 401) {
          if (active) setNeedsLogin(true);
          return;
        }
        const payload = await response.json() as { favourites?: FeedFavourite[]; error?: string };
        if (!response.ok) throw new Error(payload.error ?? 'Your favourites could not be loaded.');
        if (!Array.isArray(payload.favourites)) throw new Error('Your favourites could not be loaded.');
        if (active) setFavourites(payload.favourites);
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : 'Your favourites could not be loaded.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [retryToken]);

  const removeFavourite = async (favourite: FeedFavourite) => {
    setRemovingId(favourite.id);
    setStatus('');
    try {
      const response = await fetch(`/api/feed/posts/${encodeURIComponent(favourite.post.id)}/favourite`, { method: 'DELETE' });
      if (response.status === 401) {
        setNeedsLogin(true);
        return;
      }
      const result = await response.json() as { favourited?: boolean; error?: string };
      if (!response.ok || result.favourited !== false) {
        throw new Error(result.error ?? 'This post could not be removed from your favourites.');
      }
      setFavourites((current) => current.filter((item) => item.id !== favourite.id));
      setStatus('Post removed from your favourites.');
    } catch (cause) {
      setStatus(cause instanceof Error ? cause.message : 'This post could not be removed. Please try again.');
    } finally {
      setRemovingId(null);
    }
  };

  return (
    <section className="favourites-page" aria-labelledby="favourites-title">
      <header className="favourites-heading">
        <div>
          <p className="eyebrow">Social feed</p>
          <h1 id="favourites-title">My Favourites</h1>
        </div>
        {!needsLogin && !loading && !error && <span className="favourites-count">{favourites.length} saved</span>}
      </header>

      {loading && <p className="favourites-empty" role="status">Loading your favourites…</p>}
      {!loading && needsLogin && (
        <div className="favourites-empty">
          <p>Sign in to see the posts you have saved.</p>
          <a href="/login?next=%2Ffavourites">Sign in</a>
        </div>
      )}
      {!loading && error && (
        <div className="favourites-empty" role="alert">
          <p>{error}</p>
          <button type="button" onClick={() => setRetryToken((current) => current + 1)}>Retry</button>
        </div>
      )}
      {!loading && !needsLogin && !error && favourites.length === 0 && (
        <div className="favourites-empty" role="status">
          <p>You have not saved any feed posts yet.</p>
          <a href="/">Explore the feed</a>
        </div>
      )}
      {!loading && !needsLogin && !error && favourites.length > 0 && (
        <ul className="favourite-feed-list" aria-label="Saved feed posts">
          {favourites.map((favourite) => {
            const post = favourite.post;
            const title = post.title?.trim() || `${post.categoryName} post`;
            return (
              <li className="favourite-feed-card" key={favourite.id}>
                <span className="favourite-mark" aria-hidden="true">{post.authorName.trim().slice(0, 1).toUpperCase() || 'B'}</span>
                <div className="favourite-feed-details">
                  <p>{post.authorName}{post.authorVerified ? ' · Verified' : ''} · {post.categoryName}</p>
                  <a href={`/feed/${encodeURIComponent(post.id)}`}>{title}</a>
                  <p>{post.body}</p>
                  {post.price !== null && post.currency === 'KES' && <strong>KSh {new Intl.NumberFormat('en-KE').format(post.price)}</strong>}
                  <time dateTime={favourite.savedAt}>Saved {new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(favourite.savedAt))}</time>
                </div>
                <button
                  type="button"
                  className="favourite-remove-button"
                  aria-label={`Remove ${title} from favourites`}
                  disabled={removingId === favourite.id}
                  onClick={() => void removeFavourite(favourite)}
                >
                  {removingId === favourite.id ? 'Removing…' : 'Remove'}
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {status && <p className="favourites-status" role="status" aria-live="polite">{status}</p>}
    </section>
  );
}

'use client';

import { useEffect, useState } from 'react';
import {
  getSocialCardActions,
  isSupportedSocialCardType,
  type SocialCardType,
} from '../../../domains/social-platform/src/feed/index.ts';

type FeedPost = {
  id: string;
  authorId: string;
  cardType?: string;
  authorName: string;
  authorKind: 'user' | 'business' | 'institution';
  authorVerified: boolean;
  format: 'text' | 'photo' | 'video' | 'article';
  category: string;
  title?: string;
  body: string;
  mediaUrl?: string;
  mediaAlt?: string;
  locationLabel?: string;
  landmark?: string;
  createdAt: string;
};

type FeedCategory = {
  id: string;
  name: string;
  slug: string;
  icon: string;
};

export default function HomePage() {
  const [posts, setPosts] = useState<readonly FeedPost[]>([]);
  const [categories, setCategories] = useState<readonly FeedCategory[]>([]);
  const [category, setCategory] = useState('all');
  const [view, setView] = useState<'for_you' | 'following' | 'nearby' | 'trending'>('for_you');
  const [query, setQuery] = useState('');
  const [type, setType] = useState('all');
  const [source, setSource] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const saveAndNavigate = (href: string) => {
    window.sessionStorage.setItem('bidhaalink-feed-return', JSON.stringify({
      href: '/',
      scrollY: window.scrollY,
    }));
    window.location.href = href;
  };

  const savePost = async (post: FeedPost) => {
    await fetch('/api/favourites', {
      method: 'POST',
      headers: {
        'x-bidhaalink-user-id': 'demo-public-user',
        'x-bidhaalink-role': 'public',
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        entityType: 'social-post',
        entityId: post.id,
        category: post.category,
        customLabel: post.title ?? post.body.slice(0, 80),
      }),
    });
  };

  const likePost = async (post: FeedPost) => {
    await fetch(`/api/feed/posts/${encodeURIComponent(post.id)}/like`, {
      method: 'POST',
      headers: { 'x-bidhaalink-user-id': 'demo-public-user', 'x-bidhaalink-role': 'public' },
    });
  };

  const sharePost = async (post: FeedPost) => {
    await fetch(`/api/feed/posts/${encodeURIComponent(post.id)}/share`, {
      method: 'POST',
      headers: { 'x-bidhaalink-user-id': 'demo-public-user', 'x-bidhaalink-role': 'public', 'content-type': 'application/json' },
      body: JSON.stringify({ channel: 'copy_link' }),
    });
  };

  const cardActions = (post: FeedPost): readonly string[] => {
    const normalized = post.cardType?.replaceAll('_', '-') ?? 'user-post';
    return isSupportedSocialCardType(normalized)
      ? getSocialCardActions(normalized as SocialCardType)
      : getSocialCardActions('user-post');
  };

  const formatPostTime = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return 'Recently';
    return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(date);
  };

  useEffect(() => {
    let active = true;
    fetch('/api/registry/categories')
      .then(async (response) => {
        if (!response.ok) throw new Error('Unable to load feed categories');
        return response.json();
      })
      .then((payload) => {
        if (active) setCategories(payload.categories ?? []);
      })
      .catch(() => {
        if (active) setCategories([]);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    const params = new URLSearchParams({ limit: '20' });
    params.set('view', view);
    if (category !== 'all') params.set('category', category);
    if (query.trim()) params.set('query', query.trim());
    if (type !== 'all') params.set('type', type);
    if (source !== 'all') params.set('source', source);
    fetch(`/api/feed?${params.toString()}`)
      .then(async (response) => {
        if (!response.ok) throw new Error((await response.json()).error ?? 'Unable to load the feed');
        return response.json();
      })
      .then((payload) => {
        if (active) setPosts(payload.posts ?? []);
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : 'Unable to load the feed');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [category, view, query, type, source]);

  return (
    <section className="feed-page" aria-labelledby="feed-title">
      <header className="feed-heading">
        <div className="feed-heading-copy">
          <p className="eyebrow"><span className="feed-live-dot" aria-hidden="true" /> BIDHAALINK COMMUNITY</p>
          <h1 id="feed-title">Community</h1>
        </div>
        <button className="feed-create-button" type="button" disabled aria-label="Create a post; author authentication is not configured" title="Posting will be available when sign-in is enabled"><span aria-hidden="true">＋</span><span className="feed-create-label">Create</span></button>
      </header>

      <div className="feed-layout">
        <div className="feed-main-column">
          <div className="feed-controls-card">
            <nav className="feed-tabs" aria-label="Feed view">
              {(['for_you', 'following', 'nearby', 'trending'] as const).map((item) => (
                <button type="button" key={item} aria-pressed={view === item} onClick={() => setView(item)}>
                  {item === 'for_you' ? 'For you' : item === 'nearby' ? 'Nearby' : item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}
            </nav>
            <div className="feed-toolbar">
              <label className="feed-search-label"><span className="sr-only">Search the feed</span><span className="feed-search-icon" aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the community" /></label>
              <details className="feed-filter-details">
                <summary aria-label="Feed filters"><span aria-hidden="true">☷</span><span className="feed-filter-label">Filters</span></summary>
                <div className="feed-filter-popover">
                  <label>Category<select value={category} onChange={(event) => setCategory(event.target.value)}><option value="all">All categories</option>{categories.map((item) => <option key={item.id} value={item.slug}>{item.name}</option>)}</select></label>
                  <label>Content type<select value={type} onChange={(event) => setType(event.target.value)}><option value="all">All types</option><option value="user-post">Posts</option><option value="product">Products</option><option value="service">Services</option><option value="job">Jobs</option><option value="event">Events</option><option value="article">Articles</option></select></label>
                  <label>Posted by<select value={source} onChange={(event) => setSource(event.target.value)}><option value="all">Everyone</option><option value="users">People</option><option value="businesses">Businesses</option><option value="verified">Verified</option></select></label>
                </div>
              </details>
            </div>
          </div>

          {loading && <div className="feed-state feed-loading" role="status"><span className="feed-spinner" aria-hidden="true" />Finding your community…</div>}
          {!loading && error && <div className="feed-state feed-error" role="alert"><strong>We couldn’t load the feed.</strong><span>{error}</span></div>}
          {!loading && !error && posts.length === 0 && (
            <div className="feed-empty" role="status">
              <div className="feed-empty-art" aria-hidden="true"><span>✦</span></div>
              <h2>Your community starts here</h2>
              <p>There are no public posts yet. Explore BidhaaLink and check back soon.</p>
              <a href="/search" className="feed-empty-action">Explore <span aria-hidden="true">→</span></a>
            </div>
          )}
          {!loading && !error && posts.length > 0 && (
            <div className="feed-stream" aria-label="Public social feed">
              {posts.map((post) => (
                <article className="feed-card" key={post.id}>
              <div className="feed-card-content">
              <header className="feed-card-author">
                <span className="feed-avatar" aria-hidden="true">{post.authorName.trim().slice(0, 1).toUpperCase() || 'B'}</span>
                <div className="feed-author-meta">
                  <button
                    className="feed-author-link"
                    type="button"
                    onClick={() => saveAndNavigate(`/profile/${encodeURIComponent(post.authorId)}`)}
                  >
                    <strong>{post.authorName}</strong>
                  </button>
                  {post.authorVerified && <span className="feed-verified" aria-label="Verified organization">Verified</span>}
                  <span className="feed-post-time">{formatPostTime(post.createdAt)}{(post.locationLabel || post.landmark) ? ` · ${post.landmark ?? post.locationLabel}` : ''}</span>
                </div>
              </header>
              {post.title && <h2>{post.title}</h2>}
              {post.format === 'photo' && post.mediaUrl && (
                <img src={post.mediaUrl} alt={post.mediaAlt ?? ''} />
              )}
              {post.format === 'video' && post.mediaUrl && (
                <video controls preload="metadata" aria-label={post.mediaAlt ?? 'Feed video'}>
                  <source src={post.mediaUrl} />
                </video>
              )}
              <p className="feed-post-body">{post.body}</p>
              <footer>
                <span className="feed-category-chip">{post.category}</span>
                <span>{post.authorKind === 'business' ? 'Business' : post.authorKind === 'institution' ? 'Organization' : 'Community'}</span>
              </footer>
              </div>
              <div className="feed-card-actions" aria-label="Card actions">
                {cardActions(post).filter((action) => ['like', 'comment', 'save', 'share'].includes(action)).map((action) => (
                  <button
                    type="button"
                    key={action}
                    disabled={!['like','save','share','comment','open'].includes(action)}
                    aria-label={action === 'like' ? 'Like post' : action === 'save' ? 'Save post' : action === 'share' ? 'Share post' : action === 'comment' ? 'Comment on post' : action}
                    onClick={action === 'open'
                      ? () => saveAndNavigate(`/feed/${encodeURIComponent(post.id)}`)
                      : action === 'save'
                      ? () => void savePost(post)
                      : action === 'like'
                        ? () => void likePost(post)
                        : action === 'share'
                          ? () => void sharePost(post)
                          : action === 'comment'
                            ? () => saveAndNavigate(`/feed/${encodeURIComponent(post.id)}#comments`)
                            : undefined}
                  >
                    <span aria-hidden="true">{action === 'like' ? '♡' : action === 'comment' ? '◯' : action === 'share' ? '↗' : action === 'save' ? '♧' : action === 'open' ? '↗' : '•'}</span>
                    <span className="feed-action-label">{action === 'save' ? 'Save' : action.charAt(0).toUpperCase() + action.slice(1)}</span>
                  </button>
                ))}
              </div>
                </article>
              ))}
            </div>
          )}
        </div>

      </div>
      <footer className="community-footer">
        <a href="/terms">Terms</a><span aria-hidden="true">·</span>
        <a href="/safety-privacy">Privacy &amp; safety</a><span aria-hidden="true">·</span>
        <a href="/safety-privacy">Help &amp; safety</a><span aria-hidden="true">·</span>
        <span>© {new Date().getFullYear()} BidhaaLink</span>
      </footer>
    </section>
  );
}

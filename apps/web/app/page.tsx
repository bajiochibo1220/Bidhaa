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
          <p className="eyebrow"><span className="feed-live-dot" aria-hidden="true" /> YOUR COMMUNITY, IN ONE PLACE</p>
          <h1 id="feed-title">A little closer to <span>what matters.</span></h1>
          <p>Discover people, ideas and opportunities from across your community.</p>
        </div>
        <div className="feed-create-wrap">
          <button className="feed-create-button" type="button" disabled aria-label="Create a post; author authentication is not configured"><span aria-hidden="true">＋</span> Create post</button>
          <small>Posting is coming soon</small>
        </div>
      </header>

      <div className="feed-layout">
        <div className="feed-main-column">
          <div className="feed-controls-card">
            <nav className="feed-tabs" aria-label="Feed view">
              {(['for_you', 'following', 'nearby', 'trending'] as const).map((item) => (
                <button type="button" key={item} aria-pressed={view === item} onClick={() => setView(item)}>
                  {item === 'for_you' ? 'For you' : item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}
            </nav>
            <form className="feed-search-controls" role="search" onSubmit={(event) => event.preventDefault()}>
              <label className="feed-search-label"><span className="sr-only">Search the feed</span><span className="feed-search-icon" aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search people, places and ideas" /></label>
              <details className="feed-filter-details">
                <summary><span aria-hidden="true">☷</span> Filters</summary>
                <div className="feed-filter-popover">
                  <label>Content type<select value={type} onChange={(event) => setType(event.target.value)}><option value="all">All types</option><option value="user-post">Posts</option><option value="product">Products</option><option value="service">Services</option><option value="job">Jobs</option><option value="event">Events</option><option value="article">Articles</option></select></label>
                  <label>Posted by<select value={source} onChange={(event) => setSource(event.target.value)}><option value="all">Everyone</option><option value="users">People</option><option value="businesses">Businesses</option><option value="verified">Verified</option></select></label>
                </div>
              </details>
            </form>
            <nav className="feed-categories" aria-label="Filter feed by category">
              <button type="button" aria-pressed={category === 'all'} onClick={() => setCategory('all')}>All</button>
              {categories.map((item) => (
                <button type="button" key={item.id} aria-pressed={category === item.slug} onClick={() => setCategory(item.slug)}>{item.name}</button>
              ))}
            </nav>
          </div>

          {loading && <div className="feed-state feed-loading" role="status"><span className="feed-spinner" aria-hidden="true" />Finding your community…</div>}
          {!loading && error && <div className="feed-state feed-error" role="alert"><strong>We couldn’t load the feed.</strong><span>{error}</span></div>}
          {!loading && !error && posts.length === 0 && (
            <div className="feed-empty" role="status">
              <div className="feed-empty-art" aria-hidden="true"><span>✦</span><i>•</i><b>◦</b></div>
              <p className="feed-empty-kicker">A FRESH START</p>
              <h2>Your feed is ready to grow.</h2>
              <p>There aren’t any public posts here yet. Explore a category to find useful places and people while your community gets started.</p>
              <a href="/directory" className="feed-empty-action">Explore the directory <span aria-hidden="true">→</span></a>
            </div>
          )}
          {!loading && !error && posts.length > 0 && (
            <div className="feed-stream" aria-label="Public social feed">
              {posts.map((post) => (
                <article className="feed-card" key={post.id}>
              <header className="feed-card-author">
                <div>
                  <button
                    className="feed-author-link"
                    type="button"
                    onClick={() => saveAndNavigate(`/profile/${encodeURIComponent(post.authorId)}`)}
                  >
                    <strong>{post.authorName}</strong>
                  </button>
                  {post.authorVerified && <span className="feed-verified" aria-label="Verified organization">Verified</span>}
                </div>
                <span>{post.authorKind}</span>
              </header>
              <span className="feed-card-type">{post.cardType?.replaceAll('_', '-') ?? 'user-post'}</span>
              {post.title && <h2>{post.title}</h2>}
              {post.format === 'photo' && post.mediaUrl && (
                <img src={post.mediaUrl} alt={post.mediaAlt ?? ''} />
              )}
              {post.format === 'video' && post.mediaUrl && (
                <video controls preload="metadata" aria-label={post.mediaAlt ?? 'Feed video'}>
                  <source src={post.mediaUrl} />
                </video>
              )}
              <p>{post.body}</p>
              <footer>
                <span>{post.category}</span>
                {(post.locationLabel || post.landmark) && (
                  <span>{post.landmark ? `Near ${post.landmark}` : post.locationLabel}</span>
                )}
              </footer>
              <div className="feed-card-actions" aria-label="Card actions">
                {cardActions(post).map((action) => (
                  <button
                    type="button"
                    key={action}
                    disabled={!['like','save','share','comment','open'].includes(action)}
                    onClick={action === 'save'
                      ? () => void savePost(post)
                      : action === 'like'
                        ? () => void likePost(post)
                        : action === 'share'
                          ? () => void sharePost(post)
                          : action === 'comment'
                            ? () => saveAndNavigate(`/feed/${encodeURIComponent(post.id)}#comments`)
                            : undefined}
                  >
                    {action === 'cart' ? 'Add to cart'
                      : action === 'talk' ? "Let's talk"
                      : action === 'buy' ? 'Buy ticket'
                      : action === 'rsvp' ? 'RSVP'
                      : action === 'view' ? 'View'
                      : action === 'read' ? 'Read'
                      : action === 'save' ? 'Save to Favourites'
                      : action.charAt(0).toUpperCase() + action.slice(1)}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => saveAndNavigate(`/feed/${encodeURIComponent(post.id)}`)}
                >
                  Open post
                </button>
              </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <aside className="feed-side-column" aria-label="Explore BidhaaLink">
          <section className="feed-welcome-card">
            <span className="feed-side-icon" aria-hidden="true">✦</span>
            <p className="feed-side-kicker">WELCOME TO BIDHAALINK</p>
            <h2>Good things happen when we connect.</h2>
            <p>One place to discover what’s happening and find the people, services and opportunities around you.</p>
          </section>
          <section className="feed-explore-card">
            <div className="feed-side-card-heading"><h2>Explore</h2><a href="/directory">See all</a></div>
            <a href="/directory?category=health"><span className="explore-icon explore-health">✚</span><span><strong>Health</strong><small>Care and wellness</small></span><b aria-hidden="true">→</b></a>
            <a href="/directory?category=education"><span className="explore-icon explore-learn">⌂</span><span><strong>Learn</strong><small>Education and skills</small></span><b aria-hidden="true">→</b></a>
            <a href="/directory?category=agriculture"><span className="explore-icon explore-grow">✿</span><span><strong>Grow</strong><small>Farming and food</small></span><b aria-hidden="true">→</b></a>
          </section>
          <p className="feed-side-note">Public information may be incomplete. Check details with the provider before making decisions.</p>
        </aside>
      </div>
    </section>
  );
}

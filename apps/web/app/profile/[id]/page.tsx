'use client';

import { useEffect, useState } from 'react';
import FeedIcon from '../../FeedIcon';

type ProfilePost = {
  readonly id: string;
  readonly format: 'text' | 'photo' | 'video' | 'audio' | 'file' | 'article';
  readonly title: string | null;
  readonly body: string;
  readonly mediaUrl: string | null;
  readonly mediaUrls: readonly string[];
  readonly mediaAlt: string | null;
  readonly visibility: 'public' | 'authorized' | 'private';
  readonly createdAt: string;
};

type PublicProfile = {
  readonly id: string;
  readonly username: string;
  readonly fullName: string;
  readonly avatarUrl: string | null;
  readonly bio: string;
  readonly email: string | null;
  readonly phone: string | null;
  readonly location: string | null;
  readonly viewerOwns: boolean;
  readonly viewerAuthenticated: boolean;
  readonly viewerFollowing: boolean;
  readonly postCount: number;
  readonly followerCount: number;
  readonly followingCount: number;
};

type Connection = { readonly id: string; readonly name: string; readonly username: string; readonly avatarUrl: string | null };

type ProfileResult = { readonly profile: PublicProfile; readonly posts: readonly ProfilePost[]; readonly nextPostCursor?: string | null };

export default function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const [id, setId] = useState('');
  const [profile, setProfile] = useState<ProfileResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  const [postCursor, setPostCursor] = useState<string | null>(null);
  const [postLoading, setPostLoading] = useState(false);
  const [postError, setPostError] = useState('');
  const [connectionType, setConnectionType] = useState<'followers' | 'following' | 'mutual' | null>(null);
  const [connections, setConnections] = useState<readonly Connection[]>([]);
  const [connectionCursor, setConnectionCursor] = useState<string | null>(null);
  const [connectionLoading, setConnectionLoading] = useState(false);
  const [connectionError, setConnectionError] = useState('');
  const [following, setFollowing] = useState(false);
  const [followPending, setFollowPending] = useState(false);
  const [followError, setFollowError] = useState('');
  const [visibilityBusyId, setVisibilityBusyId] = useState<string | null>(null);
  const [visibilityError, setVisibilityError] = useState('');

  useEffect(() => {
    void params.then((value) => setId(value.id));
  }, [params]);

  useEffect(() => {
    if (!id) return;
    let active = true;
    setLoading(true);
    setError('');
    setPostCursor(null);
    setPostError('');
    void fetch(`/api/profiles/user/${encodeURIComponent(id)}`, { cache: 'no-store' }).then(async (response) => {
      const result = await response.json() as ProfileResult & { error?: string };
      if (!response.ok || !result.profile || !Array.isArray(result.posts)) throw new Error(result.error ?? 'Profile could not be loaded.');
      if (active) { setProfile(result); setFollowing(result.profile.viewerFollowing); setPostCursor(result.nextPostCursor ?? null); }
    }).catch((cause: unknown) => {
      if (active) setError(cause instanceof Error ? cause.message : 'Profile could not be loaded.');
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [id, retry]);

  useEffect(() => {
    if (!id || !connectionType) return;
    let active = true;
    setConnectionLoading(true);
    setConnectionError('');
    const params = new URLSearchParams({ type: connectionType });
    void fetch(`/api/profiles/user/${encodeURIComponent(id)}/connections?${params}`, { cache: 'no-store' }).then(async (response) => {
      const result = await response.json() as { people?: Connection[]; nextCursor?: string | null; error?: string };
      if (!response.ok || !Array.isArray(result.people)) throw new Error(result.error ?? 'Connections could not be loaded.');
      if (active) { setConnections(result.people); setConnectionCursor(result.nextCursor ?? null); }
    }).catch((cause: unknown) => { if (active) setConnectionError(cause instanceof Error ? cause.message : 'Connections could not be loaded.'); }).finally(() => { if (active) setConnectionLoading(false); });
    return () => { active = false; };
  }, [connectionType, id]);

  async function loadMoreConnections() {
    if (!connectionType || !connectionCursor || connectionLoading) return;
    setConnectionLoading(true);
    try {
      const params = new URLSearchParams({ type: connectionType, cursor: connectionCursor });
      const response = await fetch(`/api/profiles/user/${encodeURIComponent(id)}/connections?${params}`, { cache: 'no-store' });
      const result = await response.json() as { people?: Connection[]; nextCursor?: string | null; error?: string };
      if (!response.ok || !Array.isArray(result.people)) throw new Error(result.error ?? 'Connections could not be loaded.');
      setConnections((current) => [...current, ...result.people!]);
      setConnectionCursor(result.nextCursor ?? null);
    } catch (cause) { setConnectionError(cause instanceof Error ? cause.message : 'Connections could not be loaded.'); }
    finally { setConnectionLoading(false); }
  }

  async function loadMorePosts() {
    if (!postCursor || postLoading) return;
    setPostLoading(true);
    setPostError('');
    try {
      const query = new URLSearchParams({ cursor: postCursor });
      const response = await fetch(`/api/profiles/user/${encodeURIComponent(id)}?${query}`, { cache: 'no-store' });
      const result = await response.json() as { posts?: ProfilePost[]; nextPostCursor?: string | null; error?: string };
      if (!response.ok || !Array.isArray(result.posts)) throw new Error(result.error ?? 'More posts could not be loaded.');
      setProfile((current) => current ? { ...current, posts: [...current.posts, ...result.posts!] } : current);
      setPostCursor(result.nextPostCursor ?? null);
    } catch (cause) {
      setPostError(cause instanceof Error ? cause.message : 'More posts could not be loaded.');
    } finally {
      setPostLoading(false);
    }
  }

  async function toggleFollowing() {
    if (!profile || profile.profile.viewerOwns || followPending) return;
    setFollowPending(true);
    setFollowError('');
    try {
      const response = await fetch(`/api/feed/follow${following ? `?followingId=${encodeURIComponent(profile.profile.id)}` : ''}`, {
        method: following ? 'DELETE' : 'POST',
        ...(!following ? { headers: { 'content-type': 'application/json' }, body: JSON.stringify({ followingId: profile.profile.id }) } : {}),
      });
      if (response.status === 401) {
        window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`);
        return;
      }
      const result = await response.json() as { following?: boolean; error?: string };
      if (!response.ok || typeof result.following !== 'boolean') throw new Error(result.error ?? 'Follow status could not be updated.');
      setFollowing(result.following);
      setProfile((current) => current ? { ...current, profile: { ...current.profile, viewerFollowing: result.following!, followerCount: Math.max(0, current.profile.followerCount + (result.following ? 1 : -1)) } } : current);
    } catch (cause) {
      setFollowError(cause instanceof Error ? cause.message : 'Follow status could not be updated.');
    } finally {
      setFollowPending(false);
    }
  }

  async function togglePostVisibility(post: ProfilePost) {
    if (!profile?.profile.viewerOwns || visibilityBusyId) return;
    const visibility = post.visibility === 'private' ? 'public' : 'private';
    setVisibilityBusyId(post.id);
    setVisibilityError('');
    try {
      const response = await fetch(`/api/feed/posts/${encodeURIComponent(post.id)}`, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ visibility }),
      });
      const result = await response.json() as { error?: string };
      if (response.status === 401) {
        window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`);
        return;
      }
      if (!response.ok) throw new Error(result.error ?? 'Post visibility could not be updated.');
      setProfile((current) => current ? { ...current, posts: current.posts.map((item) => item.id === post.id ? { ...item, visibility } : item) } : current);
    } catch (cause) {
      setVisibilityError(cause instanceof Error ? cause.message : 'Post visibility could not be updated.');
    } finally {
      setVisibilityBusyId(null);
    }
  }

  if (loading) return <section className="customer-profile-page"><p role="status">Loading profile…</p></section>;
  if (error) return <section className="customer-profile-page"><p role="alert" className="auth-message">{error}</p><button className="feed-return" type="button" onClick={() => setRetry((value) => value + 1)}>Try again</button></section>;
  if (!profile) return <section className="customer-profile-page"><p role="status">This profile is not available.</p></section>;

  return <section className="customer-profile-page" aria-labelledby="customer-profile-title">
    <a className="feed-return" href="/">Back to Social</a>
    <header className="customer-profile-heading">
      <span className="customer-profile-avatar" aria-hidden="true">{profile.profile.avatarUrl ? <img src={profile.profile.avatarUrl} alt=""/> : profile.profile.fullName.slice(0, 1).toUpperCase()}</span>
      <div className="customer-profile-identity"><p className="eyebrow">Customer profile</p><h1 id="customer-profile-title">{profile.profile.fullName}</h1><p>@{profile.profile.username}</p>{profile.profile.bio && <p>{profile.profile.bio}</p>}{profile.profile.location && <p className="customer-profile-location">{profile.profile.location}</p>}</div>
      {profile.profile.viewerOwns && <nav className="customer-profile-owner-actions" aria-label="Your account"><a href="/settings">Edit profile and settings</a><a href="/saved">Saved</a><a href="/favourites">Favourites</a><a href="/cart">Cart</a><button type="button" onClick={async () => { await fetch('/api/auth/logout', { method: 'POST' }); window.location.assign('/'); }}>Sign out</button></nav>}
      {!profile.profile.viewerOwns && <div className="customer-profile-follow-area"><button className="customer-profile-follow" type="button" aria-pressed={following} disabled={followPending} onClick={() => void toggleFollowing()}><FeedIcon name={following ? 'following' : 'follow'}/>{followPending ? 'Updating…' : following ? 'Following' : 'Follow'}</button>{followError && <p role="alert">{followError}</p>}</div>}
      {(profile.profile.email || profile.profile.phone) && <div className="customer-profile-contact">
        {profile.profile.email && <a href={`mailto:${profile.profile.email}`}>Email</a>}
        {profile.profile.phone && <a href={`tel:${profile.profile.phone}`}>Phone</a>}
      </div>}
    </header>
    <nav className="customer-profile-connections" aria-label="Profile connections"><button type="button" aria-pressed={connectionType === 'followers'} onClick={() => setConnectionType((current) => current === 'followers' ? null : 'followers')}><FeedIcon name="followers"/><strong>{profile.profile.followerCount || 'New'}</strong> Followers</button><button type="button" aria-pressed={connectionType === 'following'} onClick={() => setConnectionType((current) => current === 'following' ? null : 'following')}><FeedIcon name="following"/><strong>{profile.profile.followingCount || 'New'}</strong> Following</button>{profile.profile.viewerAuthenticated && !profile.profile.viewerOwns && <button type="button" aria-pressed={connectionType === 'mutual'} onClick={() => setConnectionType((current) => current === 'mutual' ? null : 'mutual')}><FeedIcon name="mutual"/>Mutual</button>}</nav>
    {connectionType && <section className="customer-profile-connection-list" aria-label={connectionType}><h2>{connectionType === 'followers' ? 'Followers' : connectionType === 'following' ? 'Following' : 'Shared followers'}</h2>{connectionError && <p role="alert">{connectionError}</p>}{connections.length === 0 && !connectionLoading && !connectionError && <p>{connectionType === 'mutual' ? 'No shared followers yet.' : 'No accounts in this list yet.'}</p>}{connections.map((person) => <a key={person.id} href={`/u/${encodeURIComponent(person.username)}`}><span className="customer-profile-avatar" aria-hidden="true">{person.avatarUrl ? <img src={person.avatarUrl} alt=""/> : person.name.slice(0, 1).toUpperCase()}</span><span><strong>{person.name}</strong><small>@{person.username}</small></span></a>)}{connectionLoading && <p role="status">Loading accounts…</p>}{connectionCursor && !connectionLoading && <button type="button" onClick={() => void loadMoreConnections()}>Load more</button>}</section>}
    <div className="customer-profile-posts-heading"><h2>Posts</h2><span>{profile.profile.postCount}</span></div>
    {profile.posts.length ? <div className="customer-profile-posts">{profile.posts.map((post) => {
      const mediaUrls = [...new Set([...post.mediaUrls, ...(post.mediaUrl ? [post.mediaUrl] : [])])].filter((url) => {
        try { return new URL(url).protocol === 'https:'; } catch { return false; }
      });
      return <article className="customer-profile-post" key={post.id}>
        {post.visibility === 'private' && profile.profile.viewerOwns && <p className="customer-profile-hidden-label"><FeedIcon name="lock"/>Only you can see this post</p>}
        {post.title && <h3>{post.title}</h3>}
        {mediaUrls.map((url, index) => post.format === 'video'
          ? <video key={url} src={url} controls playsInline preload="none" aria-label={post.mediaAlt ?? `Post video ${index + 1}`} />
          : post.format === 'audio'
            ? <audio key={url} src={url} controls preload="none" aria-label={post.title ?? `Post audio ${index + 1}`} />
            : post.format === 'file'
              ? <a key={url} href={url} target="_blank" rel="noopener noreferrer">{post.title ?? `Open attached document ${index + 1}`}</a>
              : <img key={url} src={url} alt={post.mediaAlt ?? ''} loading="lazy" decoding="async" />)}
        {post.body && <p>{post.body}</p>}
        {profile.profile.viewerOwns && <div className="customer-profile-post-actions"><a className="customer-profile-visibility-action" href={`/create?edit=${encodeURIComponent(post.id)}`}>Edit post</a><button className="customer-profile-visibility-action" type="button" disabled={visibilityBusyId === post.id} onClick={() => void togglePostVisibility(post)}>{visibilityBusyId === post.id ? 'Updating…' : post.visibility === 'private' ? 'Make post public' : 'Hide from public profile'}</button></div>}
      </article>;
    })}</div> : <p className="customer-profile-empty">{profile.profile.viewerOwns ? 'No posts yet.' : 'No public posts yet.'}</p>}
    {postError && <p role="alert" className="auth-message">{postError}</p>}
    {postCursor && <button className="customer-profile-visibility-action" type="button" disabled={postLoading} onClick={() => void loadMorePosts()}>{postLoading ? 'Loading…' : 'Load more posts'}</button>}
    {visibilityError && <p role="alert" className="auth-message">{visibilityError}</p>}
  </section>;
}

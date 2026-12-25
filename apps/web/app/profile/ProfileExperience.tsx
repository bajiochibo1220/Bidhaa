'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import FeedIcon from '../FeedIcon';
import { uploadSocialAsset } from '../social-upload';

type PostFormat = 'text' | 'photo' | 'video' | 'audio' | 'file' | 'article';
type ProfilePost = {
  readonly id: string;
  readonly format: PostFormat;
  readonly title: string | null;
  readonly body: string;
  readonly mediaUrl: string | null;
  readonly mediaUrls: readonly string[];
  readonly mediaAlt: string | null;
  readonly visibility: 'public' | 'authorized' | 'private';
  readonly createdAt: string;
};
type ProfileStory = {
  readonly id: string;
  readonly mediaUrl: string | null;
  readonly text: string | null;
  readonly duration: number;
  readonly createdAt: string;
  readonly expiresAt: string;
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
type Connection = {
  readonly id: string;
  readonly name: string;
  readonly username: string | null;
  readonly avatarUrl: string | null;
  readonly type: 'person' | 'business';
  readonly category?: string;
};
type ProfileResult = {
  readonly profile: PublicProfile;
  readonly posts: readonly ProfilePost[];
  readonly stories?: readonly ProfileStory[];
  readonly nextPostCursor?: string | null;
};
type ConnectionType = 'followers' | 'following' | 'mutual_followers' | 'mutual_following';
type PostFilter = 'all' | 'photos' | 'videos' | 'files';

function validMediaUrls(post: ProfilePost): string[] {
  return [...new Set([...post.mediaUrls, ...(post.mediaUrl ? [post.mediaUrl] : [])])].filter((value) => {
    try { return new URL(value).protocol === 'https:'; } catch { return false; }
  });
}

function connectionHref(person: Connection): string {
  return person.type === 'business'
    ? `/businesses/${encodeURIComponent(person.category ?? 'businesses')}/${encodeURIComponent(person.id)}`
    : `/profile/${encodeURIComponent(person.id)}`;
}

function videoDuration(file: File): Promise<number> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const video = document.createElement('video');
    video.preload = 'metadata';
    video.onloadedmetadata = () => { URL.revokeObjectURL(url); resolve(video.duration); };
    video.onerror = () => { URL.revokeObjectURL(url); reject(new Error('This video could not be opened.')); };
    video.src = url;
  });
}

function postMatchesFilter(post: ProfilePost, filter: PostFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'photos') return post.format === 'photo';
  if (filter === 'videos') return post.format === 'video';
  return post.format === 'audio' || post.format === 'file';
}

export default function ProfileExperience({ params }: { readonly params: Promise<{ id: string }> }) {
  const [id, setId] = useState('');
  const [result, setResult] = useState<ProfileResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  const [postCursor, setPostCursor] = useState<string | null>(null);
  const [postLoading, setPostLoading] = useState(false);
  const [postError, setPostError] = useState('');
  const [view, setView] = useState<'grid' | 'feed'>('grid');
  const [postFilter, setPostFilter] = useState<PostFilter>('all');
  const [connectionType, setConnectionType] = useState<ConnectionType | null>(null);
  const [connections, setConnections] = useState<readonly Connection[]>([]);
  const [connectionCursor, setConnectionCursor] = useState<string | null>(null);
  const [connectionLoading, setConnectionLoading] = useState(false);
  const [connectionError, setConnectionError] = useState('');
  const [following, setFollowing] = useState(false);
  const [followPending, setFollowPending] = useState(false);
  const [followError, setFollowError] = useState('');
  const [visibilityBusyId, setVisibilityBusyId] = useState<string | null>(null);
  const [visibilityError, setVisibilityError] = useState('');
  const [storyComposerOpen, setStoryComposerOpen] = useState(false);
  const [storyText, setStoryText] = useState('');
  const [storyFile, setStoryFile] = useState<File | null>(null);
  const [storyBusy, setStoryBusy] = useState(false);
  const [storyError, setStoryError] = useState('');
  const [storyMessage, setStoryMessage] = useState('');
  const [selectedStory, setSelectedStory] = useState<ProfileStory | null>(null);
  const storyFileRef = useRef<HTMLInputElement>(null);

  useEffect(() => { void params.then((value) => setId(value.id)); }, [params]);

  useEffect(() => {
    if (!id) return;
    let active = true;
    setLoading(true);
    setError('');
    setPostCursor(null);
    setPostError('');
    void fetch(`/api/profiles/user/${encodeURIComponent(id)}`, { cache: 'no-store' }).then(async (response) => {
      const data = await response.json() as ProfileResult & { error?: string };
      if (!response.ok || !data.profile || !Array.isArray(data.posts)) throw new Error(data.error ?? 'Profile could not be loaded.');
      if (active) {
        setResult(data);
        setFollowing(data.profile.viewerFollowing);
        setPostCursor(data.nextPostCursor ?? null);
      }
    }).catch((cause: unknown) => {
      if (active) setError(cause instanceof Error ? cause.message : 'Profile could not be loaded.');
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id, retry]);

  useEffect(() => {
    if (!id || !connectionType) return;
    let active = true;
    setConnectionLoading(true);
    setConnectionError('');
    setConnections([]);
    setConnectionCursor(null);
    const query = new URLSearchParams({ type: connectionType });
    void fetch(`/api/profiles/user/${encodeURIComponent(id)}/connections?${query}`, { cache: 'no-store' }).then(async (response) => {
      const data = await response.json() as { people?: Connection[]; nextCursor?: string | null; error?: string };
      if (!response.ok || !Array.isArray(data.people)) throw new Error(data.error ?? 'Connections could not be loaded.');
      if (active) { setConnections(data.people); setConnectionCursor(data.nextCursor ?? null); }
    }).catch((cause: unknown) => {
      if (active) setConnectionError(cause instanceof Error ? cause.message : 'Connections could not be loaded.');
    }).finally(() => { if (active) setConnectionLoading(false); });
    return () => { active = false; };
  }, [connectionType, id]);

  async function loadMoreConnections() {
    if (!connectionType || !connectionCursor || connectionLoading) return;
    setConnectionLoading(true);
    setConnectionError('');
    try {
      const query = new URLSearchParams({ type: connectionType, cursor: connectionCursor });
      const response = await fetch(`/api/profiles/user/${encodeURIComponent(id)}/connections?${query}`, { cache: 'no-store' });
      const data = await response.json() as { people?: Connection[]; nextCursor?: string | null; error?: string };
      if (!response.ok || !Array.isArray(data.people)) throw new Error(data.error ?? 'Connections could not be loaded.');
      setConnections((current) => [...current, ...data.people!]);
      setConnectionCursor(data.nextCursor ?? null);
    } catch (cause) {
      setConnectionError(cause instanceof Error ? cause.message : 'Connections could not be loaded.');
    } finally { setConnectionLoading(false); }
  }

  async function loadMorePosts() {
    if (!postCursor || postLoading) return;
    setPostLoading(true);
    setPostError('');
    try {
      const query = new URLSearchParams({ cursor: postCursor });
      const response = await fetch(`/api/profiles/user/${encodeURIComponent(id)}?${query}`, { cache: 'no-store' });
      const data = await response.json() as { posts?: ProfilePost[]; nextPostCursor?: string | null; error?: string };
      if (!response.ok || !Array.isArray(data.posts)) throw new Error(data.error ?? 'More posts could not be loaded.');
      setResult((current) => current ? { ...current, posts: [...current.posts, ...data.posts!] } : current);
      setPostCursor(data.nextPostCursor ?? null);
    } catch (cause) {
      setPostError(cause instanceof Error ? cause.message : 'More posts could not be loaded.');
    } finally { setPostLoading(false); }
  }

  async function toggleFollowing() {
    if (!result || result.profile.viewerOwns || followPending) return;
    setFollowPending(true);
    setFollowError('');
    try {
      const response = await fetch(`/api/feed/follow${following ? `?followingId=${encodeURIComponent(result.profile.id)}` : ''}`, {
        method: following ? 'DELETE' : 'POST',
        ...(!following ? { headers: { 'content-type': 'application/json' }, body: JSON.stringify({ followingId: result.profile.id }) } : {}),
      });
      if (response.status === 401) {
        window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`);
        return;
      }
      const data = await response.json() as { following?: boolean; error?: string };
      if (!response.ok || typeof data.following !== 'boolean') throw new Error(data.error ?? 'Follow status could not be updated.');
      setFollowing(data.following);
      setResult((current) => current ? { ...current, profile: { ...current.profile, viewerFollowing: data.following!, followerCount: Math.max(0, current.profile.followerCount + (data.following ? 1 : -1)) } } : current);
    } catch (cause) {
      setFollowError(cause instanceof Error ? cause.message : 'Follow status could not be updated.');
    } finally { setFollowPending(false); }
  }

  async function togglePostVisibility(post: ProfilePost) {
    if (!result?.profile.viewerOwns || visibilityBusyId) return;
    const visibility = post.visibility === 'private' ? 'public' : 'private';
    setVisibilityBusyId(post.id);
    setVisibilityError('');
    try {
      const response = await fetch(`/api/feed/posts/${encodeURIComponent(post.id)}`, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ visibility }),
      });
      const data = await response.json() as { error?: string };
      if (response.status === 401) {
        window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`);
        return;
      }
      if (!response.ok) throw new Error(data.error ?? 'Post visibility could not be updated.');
      setResult((current) => current ? { ...current, posts: current.posts.map((item) => item.id === post.id ? { ...item, visibility } : item) } : current);
    } catch (cause) {
      setVisibilityError(cause instanceof Error ? cause.message : 'Post visibility could not be updated.');
    } finally { setVisibilityBusyId(null); }
  }

  async function createStory(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (storyBusy || !result?.profile.viewerOwns) return;
    if (!storyText.trim() && !storyFile) {
      setStoryError('Write a short update or add a photo or video.');
      return;
    }
    setStoryBusy(true);
    setStoryError('');
    setStoryMessage('');
    try {
      let mediaUrl: string | undefined;
      let duration = 5;
      if (storyFile) {
        const extension = storyFile.name.split('.').at(-1)?.toLowerCase() ?? '';
        const image = ['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(extension) && storyFile.type.startsWith('image/');
        const video = ['mp4', 'webm', 'mov'].includes(extension) && storyFile.type.startsWith('video/');
        if (!image && !video) throw new Error('Choose a JPEG, PNG, WebP, GIF, MP4, WebM or MOV story.');
        if (storyFile.size > (video ? 100 : 20) * 1024 * 1024) throw new Error(`Stories can be up to ${video ? '100 MB' : '20 MB'}.`);
        if (video) {
          const seconds = await videoDuration(storyFile);
          if (!Number.isFinite(seconds) || seconds <= 0 || seconds > 30) throw new Error('Story videos can be up to 30 seconds.');
          duration = Math.max(3, Math.ceil(seconds));
        }
        const signResponse = await fetch('/api/feed/media/sign', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ contentType: storyFile.type, fileName: storyFile.name, size: storyFile.size }),
        });
        const signed = await signResponse.json() as { uploadUrl?: string; apiKey?: string; signature?: string; resourceType?: 'image' | 'video' | 'raw'; publicId?: string; parameters?: Record<string, string>; error?: string };
        if (signResponse.status === 401) { window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`); return; }
        if (!signResponse.ok || !signed.uploadUrl || !signed.apiKey || !signed.signature || !signed.publicId || !signed.parameters || signed.resourceType !== (video ? 'video' : 'image')) throw new Error(signed.error ?? 'Story upload could not be prepared.');
        const uploadedId = await uploadSocialAsset({ uploadUrl: signed.uploadUrl, file: storyFile, apiKey: signed.apiKey, signature: signed.signature, parameters: signed.parameters });
        if (uploadedId !== signed.publicId) throw new Error('Story media could not be verified.');
        const confirmResponse = await fetch('/api/feed/media/confirm', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ publicId: uploadedId, resourceType: signed.resourceType }),
        });
        const confirmed = await confirmResponse.json() as { mediaUrl?: string; error?: string };
        if (!confirmResponse.ok || !confirmed.mediaUrl) throw new Error(confirmed.error ?? 'Story media could not be verified.');
        mediaUrl = confirmed.mediaUrl;
      }
      const response = await fetch('/api/feed/stories', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...(mediaUrl ? { mediaUrl } : {}), text: storyText.trim(), duration }),
      });
      const data = await response.json() as { story?: ProfileStory; error?: string };
      if (response.status === 401) { window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`); return; }
      if (!response.ok || !data.story) throw new Error(data.error ?? 'Story could not be shared.');
      setResult((current) => current ? { ...current, stories: [data.story!, ...(current.stories ?? [])] } : current);
      setStoryText('');
      setStoryFile(null);
      if (storyFileRef.current) storyFileRef.current.value = '';
      setStoryMessage('Your story is live for 24 hours.');
      setStoryComposerOpen(false);
    } catch (cause) {
      setStoryError(cause instanceof Error ? cause.message : 'Story could not be shared.');
    } finally { setStoryBusy(false); }
  }

  async function signOut() {
    try {
      const response = await fetch('/api/auth/logout', { method: 'POST' });
      if (!response.ok) throw new Error('Sign out could not be completed. Please try again.');
      window.location.assign('/');
    } catch (cause) {
      setFollowError(cause instanceof Error ? cause.message : 'Sign out could not be completed.');
    }
  }

  if (loading) return <section className="customer-profile-page profile-loading"><p role="status">Loading profile…</p></section>;
  if (error) return <section className="customer-profile-page profile-error"><p role="alert">{error}</p><button type="button" onClick={() => setRetry((value) => value + 1)}>Try again</button></section>;
  if (!result) return <section className="customer-profile-page profile-error"><p role="status">This profile is not available.</p></section>;

  const { profile } = result;
  const stories = result.stories ?? [];
  const visiblePosts = result.posts.filter((post) => post.visibility !== 'private' || profile.viewerOwns).filter((post) => postMatchesFilter(post, postFilter));
  const connectionTitle = connectionType === 'followers' ? 'Followers' : connectionType === 'following' ? 'Following' : connectionType === 'mutual_followers' ? 'Shared followers' : 'Shared following';
  const connectionTypeLabel = (person: Connection) => person.type === 'business' ? `${person.category ?? 'Business'} business` : `@${person.username}`;

  return <section className="customer-profile-page profile-experience" aria-labelledby="customer-profile-title">
    <header className="profile-hero">
      <div className="profile-cover-art" aria-hidden="true"><span/><span/><span/></div>
      <div className="profile-hero-main">
        <div className="profile-avatar-wrap">
          <span className="customer-profile-avatar profile-avatar" aria-hidden="true">{profile.avatarUrl ? <img src={profile.avatarUrl} alt="" width="104" height="104" fetchPriority="high" decoding="async"/> : profile.fullName.slice(0, 1).toUpperCase()}</span>
          {profile.viewerOwns && <Link className="profile-avatar-edit" href="/settings#profile-photo" aria-label="Change profile photo"><FeedIcon name="camera"/></Link>}
        </div>
        <div className="profile-identity">
          <p className="profile-kicker">{profile.viewerOwns ? 'Your BidhaaLink space' : 'Community profile'}</p>
          <h1 id="customer-profile-title">{profile.fullName}</h1>
          <p className="profile-handle">@{profile.username}</p>
          {profile.bio && <p className="profile-bio">{profile.bio}</p>}
          {profile.location && <p className="profile-location"><FeedIcon name="location"/>{profile.location}</p>}
          {(profile.email || profile.phone) && <div className="profile-contact-list" aria-label="Public contact details">
            {profile.phone && <a href={`tel:${profile.phone}`}><FeedIcon name="phone"/><span>Call</span><strong>{profile.phone}</strong></a>}
            {profile.email && <a href={`mailto:${profile.email}`}><FeedIcon name="mail"/><span>Email</span><strong>{profile.email}</strong></a>}
          </div>}
        </div>
        <div className="profile-hero-actions">
          {profile.viewerOwns
            ? <Link className="profile-secondary-action" href="/settings"><FeedIcon name="settings"/>Edit profile</Link>
            : <button className="profile-primary-action" type="button" aria-pressed={following} disabled={followPending} onClick={() => void toggleFollowing()}><FeedIcon name={following ? 'following' : 'follow'}/>{followPending ? 'Updating…' : following ? 'Following' : 'Follow'}</button>}
          {profile.viewerOwns && <button className="profile-signout-action" type="button" onClick={() => void signOut()}>Sign out</button>}
          {followError && <p role="alert">{followError}</p>}
        </div>
      </div>
      <div className="profile-stats" aria-label="Profile activity">
        <button type="button" onClick={() => { setConnectionType('followers'); document.getElementById('profile-connections')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}><strong>{profile.followerCount || 'New'}</strong><span>Followers</span></button>
        <button type="button" onClick={() => { setConnectionType('following'); document.getElementById('profile-connections')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}><strong>{profile.followingCount || 'New'}</strong><span>Following</span></button>
        <div><strong>{profile.postCount}</strong><span>Posts</span></div>
      </div>
    </header>

    {profile.viewerOwns && <nav className="profile-settings-links" aria-label="Account settings sections">
      <span>Account</span><Link href="/settings">Profile &amp; contact</Link>
    </nav>}

    <section className="profile-stories-section" aria-labelledby="profile-stories-title">
      <div className="profile-section-heading"><div><p className="profile-kicker">Little moments, here for a day</p><h2 id="profile-stories-title">Stories</h2></div>{profile.viewerOwns && <button className="profile-story-add" type="button" onClick={() => { setStoryComposerOpen((open) => !open); setStoryError(''); }}><FeedIcon name="plus"/><span>Add story</span></button>}</div>
      <div className="profile-story-rail">
        {profile.viewerOwns && <button className="profile-story-add-card" type="button" onClick={() => setStoryComposerOpen(true)}><span className="profile-story-add-avatar"><FeedIcon name="plus"/></span><span>Your story</span></button>}
        {stories.map((story) => <button className="profile-story-item" type="button" key={story.id} onClick={() => setSelectedStory(story)}>
          <span className="profile-story-ring"><span className="profile-story-avatar">{profile.avatarUrl ? <img src={profile.avatarUrl} alt="" width="56" height="56" loading="lazy" decoding="async"/> : profile.fullName.slice(0, 1).toUpperCase()}</span></span>
          <span>{profile.viewerOwns ? 'Your update' : profile.fullName.split(' ')[0]}</span>
        </button>)}
        {!profile.viewerOwns && stories.length === 0 && <p className="profile-story-empty">No recent stories.</p>}
      </div>
      {storyComposerOpen && profile.viewerOwns && <form className="profile-story-composer" onSubmit={(event) => void createStory(event)}>
        <label htmlFor="profile-story-copy">Share a short moment <span className="auth-optional">optional with media</span><textarea id="profile-story-copy" maxLength={240} value={storyText} onChange={(event) => setStoryText(event.target.value)} placeholder="A small update for your community" /></label>
        <div className="profile-story-composer-controls"><label className="profile-story-file"><FeedIcon name="image"/><span>{storyFile ? storyFile.name : 'Add photo or short video'}</span><input ref={storyFileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime,.mov" onChange={(event) => setStoryFile(event.target.files?.[0] ?? null)} /></label>{storyFile && <button type="button" onClick={() => { setStoryFile(null); if (storyFileRef.current) storyFileRef.current.value = ''; }}>Remove</button>}<button className="profile-primary-action" type="submit" disabled={storyBusy}>{storyBusy ? 'Sharing…' : 'Share story'}</button><button type="button" onClick={() => setStoryComposerOpen(false)}>Cancel</button></div>
        <small>Photo up to 20 MB. Video up to 30 seconds and 100 MB. Stories expire after 24 hours.</small>
        {storyError && <p role="alert">{storyError}</p>}
      </form>}
      {storyMessage && <p className="profile-story-success" role="status">{storyMessage}</p>}
    </section>

    <section className="profile-connections-section" id="profile-connections" aria-labelledby="profile-connections-title">
      <div className="profile-section-heading"><div><p className="profile-kicker">People and places</p><h2 id="profile-connections-title">Connections</h2></div></div>
      <nav className="profile-connection-tabs" aria-label="Connection lists">
        <button type="button" aria-pressed={connectionType === 'followers'} onClick={() => setConnectionType((current) => current === 'followers' ? null : 'followers')}><FeedIcon name="followers"/>Followers</button>
        <button type="button" aria-pressed={connectionType === 'following'} onClick={() => setConnectionType((current) => current === 'following' ? null : 'following')}><FeedIcon name="following"/>Following</button>
        {profile.viewerAuthenticated && !profile.viewerOwns && <>
          <button type="button" aria-pressed={connectionType === 'mutual_followers'} onClick={() => setConnectionType((current) => current === 'mutual_followers' ? null : 'mutual_followers')}><FeedIcon name="mutual"/>Shared followers</button>
          <button type="button" aria-pressed={connectionType === 'mutual_following'} onClick={() => setConnectionType((current) => current === 'mutual_following' ? null : 'mutual_following')}><FeedIcon name="mutual"/>Shared following</button>
        </>}
      </nav>
      {connectionType && <section className="profile-connection-list" aria-label={connectionTitle}>
        <h3>{connectionTitle}</h3>
        {connectionLoading && <p role="status">Loading connections…</p>}
        {connectionError && <p role="alert">{connectionError}</p>}
        {!connectionLoading && !connectionError && connections.length === 0 && <p>{connectionType.startsWith('mutual') ? 'No shared connections yet.' : 'No connections to show yet.'}</p>}
        {connections.map((person) => <Link className="profile-connection-person" key={`${person.type}:${person.id}`} href={connectionHref(person)}>
          <span className="profile-connection-avatar">{person.avatarUrl ? <img src={person.avatarUrl} alt="" width="42" height="42" loading="lazy" decoding="async"/> : person.type === 'business' ? <FeedIcon name="business"/> : person.name.slice(0, 1).toUpperCase()}</span>
          <span className="profile-connection-details"><strong>{person.name}</strong><small>{connectionTypeLabel(person)}</small></span>
          {person.type === 'business' && <span className="profile-connection-kind">Business</span>}
        </Link>)}
        {connectionCursor && <button className="profile-load-more" type="button" disabled={connectionLoading} onClick={() => void loadMoreConnections()}>{connectionLoading ? 'Loading…' : 'Show more'}</button>}
      </section>}
    </section>

    <section className="profile-posts-section" aria-labelledby="profile-posts-title">
      <div className="profile-section-heading profile-posts-heading"><div><p className="profile-kicker">{profile.viewerOwns ? 'Your moments and finds' : 'From this profile'}</p><h2 id="profile-posts-title">Posts</h2></div>{profile.viewerOwns && <Link className="profile-create-compact" href="/create"><FeedIcon name="plus"/>Create post</Link>}</div>
      <div className="profile-post-controls">
        <nav className="profile-post-filters" aria-label="Filter profile posts">{([{ id: 'all', label: 'All' }, { id: 'photos', label: 'Photos' }, { id: 'videos', label: 'Videos' }, { id: 'files', label: 'Audio & files' }] as const).map((filter) => <button type="button" key={filter.id} aria-pressed={postFilter === filter.id} onClick={() => setPostFilter(filter.id)}>{filter.label}</button>)}</nav>
        <div className="profile-post-views" role="group" aria-label="Post layout"><button type="button" aria-label="Grid view" aria-pressed={view === 'grid'} onClick={() => setView('grid')}><FeedIcon name="grid"/></button><button type="button" aria-label="Feed view" aria-pressed={view === 'feed'} onClick={() => setView('feed')}><FeedIcon name="list"/></button></div>
      </div>
      {postError && <p className="profile-inline-error" role="alert">{postError}</p>}
      {visiblePosts.length === 0 && !loading
        ? <p className="profile-post-empty">{result.posts.length ? 'No posts in this view yet.' : profile.viewerOwns ? 'Your profile is ready. Share your first post when you’re ready.' : 'No posts are available to show.'}</p>
        : <div className={view === 'grid' ? 'profile-post-grid' : 'profile-post-feed'}>
          {visiblePosts.map((post) => {
            const mediaUrls = validMediaUrls(post);
            const firstMedia = mediaUrls[0];
            const isVideo = post.format === 'video';
            const isAudio = post.format === 'audio';
            const isFile = post.format === 'file';
            return <article className={`profile-post-card ${view === 'feed' ? 'is-feed-view' : 'is-grid-view'}`} key={post.id}>
              {post.visibility === 'private' && profile.viewerOwns && <span className="profile-post-private"><FeedIcon name="lock"/>Only you</span>}
              {post.title && <h3>{post.title}</h3>}
              {firstMedia && isVideo
                ? <video className="profile-post-media" src={firstMedia} controls playsInline muted={view === 'grid'} preload="none" aria-label={post.mediaAlt ?? 'Profile video'} />
                : firstMedia && isAudio
                  ? <audio className="profile-post-audio" src={firstMedia} controls preload="none" aria-label={post.title ?? 'Profile audio'} />
                  : firstMedia && isFile
                    ? <a className="profile-post-file" href={firstMedia} target="_blank" rel="noopener noreferrer"><FeedIcon name="file"/>Open attached file</a>
                    : firstMedia
                      ? <img className="profile-post-media" src={firstMedia} alt={post.mediaAlt ?? ''} loading="lazy" decoding="async" />
                      : <div className="profile-post-text-art"><FeedIcon name="sparkle"/><p>{post.body}</p></div>}
              {mediaUrls.length > 1 && <span className="profile-post-media-count">{mediaUrls.length} items</span>}
              {view === 'feed' && post.body && firstMedia && <p className="profile-post-caption">{post.body}</p>}
              <time dateTime={post.createdAt}>{new Intl.DateTimeFormat('en-KE', { dateStyle: 'medium' }).format(new Date(post.createdAt))}</time>
              {profile.viewerOwns && <div className="profile-post-actions"><Link href={`/create?edit=${encodeURIComponent(post.id)}`}>Edit</Link><button type="button" disabled={visibilityBusyId === post.id} onClick={() => void togglePostVisibility(post)}>{visibilityBusyId === post.id ? 'Saving…' : post.visibility === 'private' ? 'Make public' : 'Hide'}</button></div>}
            </article>;
          })}
        </div>}
      {postCursor && <button className="profile-load-more" type="button" disabled={postLoading} onClick={() => void loadMorePosts()}>{postLoading ? 'Loading…' : 'Load more posts'}</button>}
      {visibilityError && <p className="profile-inline-error" role="alert">{visibilityError}</p>}
    </section>

    {selectedStory && <div className="profile-story-viewer" role="dialog" aria-modal="true" aria-label="Story" onClick={() => setSelectedStory(null)}>
      <div className="profile-story-viewer-card" onClick={(event) => event.stopPropagation()}>
        <button className="profile-story-close" type="button" aria-label="Close story" onClick={() => setSelectedStory(null)}><FeedIcon name="close"/></button>
        {selectedStory.mediaUrl && /\.(?:mp4|webm|mov)(?:$|\?)/iu.test(selectedStory.mediaUrl)
          ? <video src={selectedStory.mediaUrl} controls playsInline autoPlay preload="metadata" />
          : selectedStory.mediaUrl && <img src={selectedStory.mediaUrl} alt="Story from this profile" />}
        {selectedStory.text && <p>{selectedStory.text}</p>}
        <small>Shared {new Intl.DateTimeFormat('en-KE', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(selectedStory.createdAt))}</small>
      </div>
    </div>}
  </section>;
}

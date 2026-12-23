'use client';

import { useEffect, useState } from 'react';

type ProfilePost = {
  readonly id: string;
  readonly format: 'text' | 'photo' | 'video' | 'audio' | 'file' | 'article';
  readonly title: string | null;
  readonly body: string;
  readonly mediaUrl: string | null;
  readonly mediaUrls: readonly string[];
  readonly mediaAlt: string | null;
  readonly createdAt: string;
};

type PublicProfile = {
  readonly username: string;
  readonly bio: string;
  readonly email: string | null;
  readonly phone: string | null;
  readonly location: string | null;
  readonly viewerOwns: boolean;
  readonly postCount: number;
};

type ProfileResult = { readonly profile: PublicProfile; readonly posts: readonly ProfilePost[] };

export default function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const [id, setId] = useState('');
  const [profile, setProfile] = useState<ProfileResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    void params.then((value) => setId(value.id));
  }, [params]);

  useEffect(() => {
    if (!id) return;
    let active = true;
    setLoading(true);
    setError('');
    void fetch(`/api/profiles/user/${encodeURIComponent(id)}`, { cache: 'no-store' }).then(async (response) => {
      const result = await response.json() as ProfileResult & { error?: string };
      if (!response.ok || !result.profile || !Array.isArray(result.posts)) throw new Error(result.error ?? 'Profile could not be loaded.');
      if (active) setProfile(result);
    }).catch((cause: unknown) => {
      if (active) setError(cause instanceof Error ? cause.message : 'Profile could not be loaded.');
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [id, retry]);

  if (loading) return <section className="customer-profile-page"><p role="status">Loading profile…</p></section>;
  if (error) return <section className="customer-profile-page"><p role="alert" className="auth-message">{error}</p><button className="feed-return" type="button" onClick={() => setRetry((value) => value + 1)}>Try again</button></section>;
  if (!profile) return <section className="customer-profile-page"><p role="status">This profile is not available.</p></section>;

  return <section className="customer-profile-page" aria-labelledby="customer-profile-title">
    <a className="feed-return" href="/">Back to Social</a>
    <header className="customer-profile-heading">
      <span className="customer-profile-avatar" aria-hidden="true">{profile.profile.username.slice(0, 1).toUpperCase()}</span>
      <div><p className="eyebrow">Customer profile</p><h1 id="customer-profile-title">@{profile.profile.username}</h1>{profile.profile.bio && <p>{profile.profile.bio}</p>}</div>
      {profile.profile.viewerOwns && <a href="/settings">Edit profile</a>}
      {(profile.profile.email || profile.profile.phone) && <div className="customer-profile-contact">
        {profile.profile.email && <a href={`mailto:${profile.profile.email}`}>Email</a>}
        {profile.profile.phone && <a href={`tel:${profile.profile.phone}`}>Phone</a>}
      </div>}
      {profile.profile.location && <p className="customer-profile-location">{profile.profile.location}</p>}
    </header>
    <div className="customer-profile-posts-heading"><h2>Posts</h2><span>{profile.profile.postCount}</span></div>
    {profile.posts.length ? <div className="customer-profile-posts">{profile.posts.map((post) => {
      const media = [...post.mediaUrls, ...(post.mediaUrl && !post.mediaUrls.includes(post.mediaUrl) ? [post.mediaUrl] : [])].find((url) => {
        try { return new URL(url).protocol === 'https:'; } catch { return false; }
      });
      return <article className="customer-profile-post" key={post.id}>
        {post.title && <h3>{post.title}</h3>}
        {media && post.format === 'video' ? <video src={media} controls playsInline preload="none" aria-label={post.mediaAlt ?? 'Post video'} /> : media && post.format === 'audio' ? <audio src={media} controls preload="none" aria-label={post.title ?? 'Post audio'} /> : media && post.format === 'file' ? <a href={media} target="_blank" rel="noopener noreferrer">{post.title ?? 'Open attached document'}</a> : media ? <img src={media} alt={post.mediaAlt ?? ''} loading="lazy" decoding="async" /> : null}
        {post.body && <p>{post.body}</p>}
      </article>;
    })}</div> : <p className="customer-profile-empty">No public posts yet.</p>}
  </section>;
}

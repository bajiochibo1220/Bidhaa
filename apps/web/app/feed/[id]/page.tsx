'use client';

import { useEffect, useState } from 'react';

type FeedPost = {
  id: string;
  authorId: string;
  authorName: string;
  authorVerified: boolean;
  format: 'text' | 'photo' | 'video' | 'article';
  category: string;
  title?: string;
  body: string;
  mediaUrl?: string;
  mediaAlt?: string;
  locationLabel?: string;
  landmark?: string;
};

export default function FeedPostPage({ params }: { params: Promise<{ id: string }> }) {
  const [id, setId] = useState('');
  const [post, setPost] = useState<FeedPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    void params.then((value) => setId(value.id));
  }, [params]);

  useEffect(() => {
    if (!id) return;
    let active = true;
    fetch(`/api/feed/${encodeURIComponent(id)}`)
      .then(async (response) => {
        if (!response.ok) {
          const payload = await response.json() as { error?: string };
          throw new Error(payload.error ?? 'Post could not be loaded');
        }
        return response.json();
      })
      .then((payload) => {
        if (active) setPost(payload.post as FeedPost);
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : 'Post could not be loaded');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  return (
    <section className="feed-detail-page" aria-labelledby="feed-detail-title">
      <button type="button" className="feed-return" onClick={() => { window.location.href = '/'; }}>← Back to feed</button>
      {loading && <p role="status">Loading post…</p>}
      {!loading && error && <p role="alert" className="feed-error">{error}</p>}
      {!loading && post && (
        <article className="feed-card">
          <header className="feed-card-author">
            <strong>{post.authorName}</strong>
            {post.authorVerified && <span className="feed-verified">Verified</span>}
          </header>
          {post.title && <h1 id="feed-detail-title">{post.title}</h1>}
          {!post.title && <h1 id="feed-detail-title" className="visually-hidden">Social feed post</h1>}
          {post.format === 'photo' && post.mediaUrl && <img src={post.mediaUrl} alt={post.mediaAlt ?? ''} />}
          {post.format === 'video' && post.mediaUrl && <video controls preload="metadata" aria-label={post.mediaAlt ?? 'Feed video'}><source src={post.mediaUrl} /></video>}
          <p>{post.body}</p>
          <footer>
            <span>{post.category}</span>
            {(post.locationLabel || post.landmark) && <span>{post.landmark ? `Near ${post.landmark}` : post.locationLabel}</span>}
          </footer>
          <div className="feed-card-actions">
            <button type="button" disabled>Like</button>
            <button type="button" disabled>Comment</button>
            <button type="button" disabled>Save to Favourites</button>
          </div>
        </article>
      )}
    </section>
  );
}

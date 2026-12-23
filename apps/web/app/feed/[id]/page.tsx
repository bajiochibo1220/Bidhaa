'use client';

import { useEffect, useState, type FormEvent } from 'react';

type FeedPost = {
  id: string;
  authorId: string;
  authorName: string;
  authorVerified: boolean;
  format: 'text' | 'photo' | 'video' | 'audio' | 'file' | 'article';
  category: string;
  title?: string;
  body: string;
  mediaUrl?: string;
  mediaAlt?: string;
  locationLabel?: string;
  landmark?: string;
};

type FeedComment = { id: string; userId: string; content: string; createdAt: string };

export default function FeedPostPage({ params }: { params: Promise<{ id: string }> }) {
  const [id, setId] = useState('');
  const [post, setPost] = useState<FeedPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [comments, setComments] = useState<readonly FeedComment[]>([]);
  const [commentText, setCommentText] = useState('');
  const [actionMessage, setActionMessage] = useState('');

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

  useEffect(() => {
    if (!id) return;
    fetch(`/api/feed/posts/${encodeURIComponent(id)}/comment`).then(async (response) => {
      const data = await response.json() as { comments?: FeedComment[] };
      if (response.ok) setComments(data.comments ?? []);
    }).catch(() => undefined);
  }, [id]);

  async function submitComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const response = await fetch(`/api/feed/posts/${encodeURIComponent(id)}/comment`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ content: commentText }) });
    const data = await response.json() as { comment?: FeedComment; error?: string };
    if (response.status === 401) { window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname + '#comments')}`); return; }
    if (!response.ok || !data.comment) { setActionMessage(data.error ?? 'Your comment could not be added.'); return; }
    setComments((current) => [...current, data.comment!]); setCommentText(''); setActionMessage('Comment added.');
  }

  async function runAction(action: 'like' | 'save' | 'share') {
    const response = await fetch(`/api/feed/posts/${encodeURIComponent(id)}/${action}`, {
      method: 'POST', ...(action === 'share' ? { headers: { 'content-type': 'application/json' } } : {}),
      ...(action === 'share' ? { body: JSON.stringify({ channel: 'copy_link' }) } : {}),
    });
    if (response.status === 401) { window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`); return; }
    if (!response.ok) { setActionMessage('That action could not be completed. Please try again.'); return; }
    if (action === 'share' && navigator.clipboard) await navigator.clipboard.writeText(window.location.href).catch(() => undefined);
    setActionMessage(action === 'like' ? 'Thanks for the like.' : action === 'save' ? 'Saved to your favourites.' : 'Link copied.');
  }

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
          {post.format === 'audio' && post.mediaUrl && <audio controls preload="none" aria-label={post.title ?? 'Feed audio'} src={post.mediaUrl} />}
          {post.format === 'file' && post.mediaUrl && <a href={post.mediaUrl} target="_blank" rel="noopener noreferrer">{post.title ?? 'Open attached document'}</a>}
          <p>{post.body}</p>
          <footer>
            <span>{post.category}</span>
            {(post.locationLabel || post.landmark) && <span>{post.landmark ? `Near ${post.landmark}` : post.locationLabel}</span>}
          </footer>
          <div className="feed-card-actions"><button type="button" onClick={() => void runAction('like')}>Like</button><button type="button" onClick={() => document.getElementById('comments')?.scrollIntoView({ behavior: 'smooth' })}>Comment</button><button type="button" onClick={() => void runAction('save')}>Save</button><button type="button" onClick={() => void runAction('share')}>Share</button></div>
        </article>
      )}
      {!loading && post && <section className="feed-detail-comments" id="comments" aria-labelledby="comments-title"><h2 id="comments-title">Comments</h2>{comments.length === 0 ? <p>Start the conversation.</p> : comments.map((comment) => <article key={comment.id}><strong>Community member</strong><p>{comment.content}</p></article>)}<form onSubmit={(event) => void submitComment(event)}><label htmlFor="feed-comment">Add a comment</label><textarea id="feed-comment" value={commentText} onChange={(event) => setCommentText(event.target.value)} maxLength={2000} required /><button type="submit">Post comment</button></form>{actionMessage && <p role="status">{actionMessage}</p>}</section>}
    </section>
  );
}

'use client';

import { useState } from 'react';

export default function CreatePostPage() {
  const [body, setBody] = useState('');
  const [category, setCategory] = useState('health');
  const [format, setFormat] = useState('text');
  const [privacy, setPrivacy] = useState('public');
  const [publish, setPublish] = useState('publish');
  const [publishAt, setPublishAt] = useState('');
  const [status, setStatus] = useState('');

  const submit = async () => {
    setStatus('');
    try {
      const response = await fetch('/api/feed/posts', {
        method: 'POST',
        headers: {
          'x-bidhaalink-user-id': 'demo-public-user',
          'x-bidhaalink-role': 'public',
          'content-type': 'application/json',
        },
        body: JSON.stringify({
          body,
          category,
          format,
          privacy,
          publish,
          ...(publish === 'schedule' ? { publishAt } : {}),
        }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? 'Post could not be created');
      setStatus('Post saved');
      setBody('');
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Post could not be created');
    }
  };

  return (
    <section className="composer-page" aria-labelledby="composer-title">
      <header><p className="eyebrow">Create</p><h1 id="composer-title">Create a post</h1></header>
      <form className="composer-form" onSubmit={(event) => { event.preventDefault(); void submit(); }}>
        <label>Post text<textarea value={body} onChange={(event) => setBody(event.target.value)} maxLength={5000} /></label>
        <label>Category<select value={category} onChange={(event) => setCategory(event.target.value)}><option value="health">Health</option><option value="education-training">Education and Training</option><option value="agriculture">Agriculture</option><option value="beauty">Beauty</option><option value="hospitality">Hospitality</option><option value="travel">Travel</option><option value="real-estate">Real Estate</option><option value="events-entertainment">Events</option><option value="fintech-financial-services">FinTech</option><option value="automotive-transport">Automotive</option></select></label>
        <label>Format<select value={format} onChange={(event) => setFormat(event.target.value)}><option value="text">Text</option><option value="photo">Photo</option><option value="video">Video</option><option value="reel">Reel</option><option value="story">Story</option><option value="poll">Poll</option></select></label>
        <label>Privacy<select value={privacy} onChange={(event) => setPrivacy(event.target.value)}><option value="public">Public</option><option value="followers">Followers</option><option value="friends">Friends</option><option value="private">Private</option></select></label>
        <label>Publish action<select value={publish} onChange={(event) => setPublish(event.target.value)}><option value="draft">Save draft</option><option value="publish">Publish now</option><option value="schedule">Schedule</option></select></label>
        {publish === 'schedule' && <label>Publish at<input type="datetime-local" value={publishAt} onChange={(event) => setPublishAt(event.target.value)} /></label>}
        <div className="composer-actions"><button type="submit">Save or publish</button><button type="button" onClick={() => setBody('')}>Cancel</button></div>
        {status && <p role="status">{status}</p>}
      </form>
    </section>
  );
}

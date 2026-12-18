'use client';

import { useEffect, useState } from 'react';

export default function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const [id, setId] = useState('');

  useEffect(() => {
    void params.then((value) => setId(value.id));
  }, [params]);

  return (
    <section className="profile-preview" aria-labelledby="profile-preview-title">
      <button type="button" className="feed-return" onClick={() => { window.location.href = '/'; }}>
        ← Back to feed
      </button>
      <p className="eyebrow">Public profile preview</p>
      <h1 id="profile-preview-title">Profile {id}</h1>
      <p>This source-bounded profile page does not claim live identity verification or private account access.</p>
      <dl>
        <div><dt>Profile state</dt><dd>Not connected</dd></div>
        <div><dt>Messaging</dt><dd>Unavailable until authentication is configured</dd></div>
      </dl>
    </section>
  );
}

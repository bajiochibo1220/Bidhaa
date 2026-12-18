'use client';

import { useState } from 'react';

export default function BusinessComposerPage() {
  const [contentType, setContentType] = useState('product');
  const [body, setBody] = useState('');
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [status, setStatus] = useState('');

  const submit = async () => {
    setStatus('');
    try {
      const response = await fetch('/api/feed/posts', {
        method: 'POST',
        headers: {
          'x-bidhaalink-user-id': 'demo-business-user',
          'x-bidhaalink-role': 'provider',
          'content-type': 'application/json',
        },
        body: JSON.stringify({
          body,
          category: 'retail',
          format: contentType,
          privacy: 'public',
          publish: 'publish',
          title: name,
        }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? 'Business post could not be created');
      setStatus('Business post published');
      setBody('');
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Business post could not be created');
    }
  };

  return (
    <section className="composer-page" aria-labelledby="business-composer-title">
      <header><p className="eyebrow">Business creator</p><h1 id="business-composer-title">Create business content</h1></header>
      <form className="composer-form" onSubmit={(event) => { event.preventDefault(); void submit(); }}>
        <label>Business content type
          <select value={contentType} onChange={(event) => setContentType(event.target.value)}>
            {['business-post','product','service','job','event','article','property','scholarship','course','attachment','produce','equipment'].map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </label>
        <label>Caption or description<textarea value={body} onChange={(event) => setBody(event.target.value)} maxLength={5000} /></label>
        {contentType === 'product' && (
          <>
            <label>Product name<input value={name} onChange={(event) => setName(event.target.value)} /></label>
            <label>Price (KES)<input type="number" min="0" value={price} onChange={(event) => setPrice(event.target.value)} /></label>
            <label>Stock<input type="number" min="0" value={stock} onChange={(event) => setStock(event.target.value)} /></label>
          </>
        )}
        <div className="composer-actions"><button type="submit">Preview and publish</button></div>
        {status && <p role="status">{status}</p>}
      </form>
    </section>
  );
}

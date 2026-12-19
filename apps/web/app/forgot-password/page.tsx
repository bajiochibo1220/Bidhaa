'use client';

import { useState, type FormEvent } from 'react';

export default function ForgotPasswordPage() {
  const [identifier, setIdentifier] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [requested, setRequested] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage('');
    try {
      const response = await fetch(requested ? '/api/auth/reset-password' : '/api/auth/forgot-password', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify(requested ? { identifier, code, password } : { identifier }),
      });
      const result = await response.json() as { message?: string; error?: string };
      if (!response.ok) throw new Error(result.error ?? 'Please try again.');
      if (!requested) setRequested(true);
      setMessage(result.message ?? 'If an account matches those details, a reset code will be sent shortly.');
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Please try again.'); }
    finally { setBusy(false); }
  }

  return <div className="auth-page"><section className="auth-card" aria-labelledby="reset-title">
    <a className="auth-back" href="/login">← Back to sign in</a><span className="auth-eyebrow">Account recovery</span>
    <h1 id="reset-title">Reset your password</h1>
    <p>{requested ? 'Enter the code sent to your phone and choose a new password.' : 'We’ll send a one-time code if the details match an active account.'}</p>
    <form onSubmit={submit}>
      <label>Phone number or email<input required autoComplete="username" value={identifier} onChange={(event) => setIdentifier(event.target.value)} /></label>
      {requested && <><label>Reset code<input required inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} value={code} onChange={(event) => setCode(event.target.value)} /></label><label>New password<input required type="password" autoComplete="new-password" minLength={12} maxLength={128} value={password} onChange={(event) => setPassword(event.target.value)} /></label></>}
      {message && <p className="auth-message" role="status">{message}</p>}
      <button className="auth-primary" disabled={busy}>{busy ? 'Please wait…' : requested ? 'Update password' : 'Send reset code'}</button>
    </form>
  </section></div>;
}

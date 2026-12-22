'use client';

import { useState, type FormEvent } from 'react';
import { safeNextPath } from './auth-navigation';
import { customerLocationFields, emptyCustomerLocation, parseCustomerLocation, type CustomerLocation } from './customer-location';

type AccountMode = 'customer' | 'business';

export function AuthForm({ initialMode = 'customer', kind, testNoSmsEnabled = false }: { readonly initialMode?: AccountMode; readonly kind: 'login' | 'register'; readonly testNoSmsEnabled?: boolean }) {
  const [mode, setMode] = useState<AccountMode>(initialMode);
  const [step, setStep] = useState<'details' | 'verify' | 'interests'>('details');
  const [challengeId, setChallengeId] = useState('');
  const [name, setName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [consent, setConsent] = useState(false);
  const [sessionDays, setSessionDays] = useState<0 | 30 | 60>(0);
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [testNoSmsUsed, setTestNoSmsUsed] = useState(false);
  const [location, setLocation] = useState<CustomerLocation>(emptyCustomerLocation);
  const [locationBusy, setLocationBusy] = useState(false);
  const [locationError, setLocationError] = useState('');

  async function continueToFeed(locationToSave: CustomerLocation = location) {
    if (locationBusy) return;
    setLocationError('');
    const parsedLocation = parseCustomerLocation(locationToSave);
    if (!parsedLocation.ok) {
      setLocationError(parsedLocation.error);
      return;
    }
    if (parsedLocation.location) {
      setLocationBusy(true);
      try {
        const response = await fetch('/api/account/profile', {
          method: 'PATCH',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ location: parsedLocation.location, showLocation: false }),
        });
        const result = await response.json() as { error?: string };
        if (!response.ok) throw new Error(result.error ?? 'Your location could not be saved. Please try again.');
      } catch (error) {
        setLocationError(error instanceof Error ? error.message : 'Your location could not be saved. Please try again.');
        return;
      } finally {
        setLocationBusy(false);
      }
    }
    const requested = new URLSearchParams(window.location.search).get('next');
    window.location.assign(safeNextPath(requested, window.location.origin));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setMessage('');
    try {
      if (step === 'verify') {
        const response = await fetch('/api/auth/verify', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ challengeId, code }) });
        const result = await response.json() as { error?: string };
        if (!response.ok) throw new Error(result.error ?? 'Verification failed. Try again.');
        setStep('interests');
        return;
      }
      if (kind === 'register') {
        const response = await fetch('/api/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ fullName: name, phone: identifier, email: email || undefined, password, consent, consentVersion: 'customer-account-data-notice-v1' }) });
        const result = await response.json() as { error?: string; message?: string; challengeId?: string; testNoSms?: boolean };
        if (!response.ok) throw new Error(result.error ?? 'Registration failed. Try again.');
        if (result.testNoSms) {
          setTestNoSmsUsed(true);
          setStep('interests');
          return;
        }
        if (!result.challengeId) throw new Error(result.message ?? 'A verification code could not be sent.');
        setChallengeId(result.challengeId);
        setStep('verify');
      } else {
        const response = await fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ identifier, password, accountType: mode, sessionDays }) });
        const result = await response.json() as { error?: string };
        if (!response.ok) throw new Error(result.error ?? 'Sign-in failed. Try again.');
        const requested = new URLSearchParams(window.location.search).get('next');
        window.location.assign(safeNextPath(requested, window.location.origin, mode === 'business' ? '/dashboard' : '/'));
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  if (step === 'interests') return (
    <section className="auth-card" aria-labelledby="auth-title">
      <span className="auth-eyebrow">You’re all set</span><h1 id="auth-title">Make your feed yours</h1>
      <p>{testNoSmsUsed ? 'Your test account is ready without phone verification. Use this account for testing only; production accounts still require verification.' : 'Add a location to discover nearby posts. It stays private unless you choose to share it.'}</p>
      <div className="customer-location-fields">{customerLocationFields.map(({ key, label, placeholder }) => (
        <label key={key}>{label} <span className="auth-optional">optional</span><input autoComplete="off" maxLength={100} value={location[key]} placeholder={placeholder} onChange={(event) => setLocation((current) => ({ ...current, [key]: event.target.value }))} /></label>
      ))}</div>
      {locationError && <p className="auth-message" role="alert">{locationError}</p>}
      <button className="auth-primary" type="button" onClick={() => void continueToFeed()} disabled={locationBusy}>{locationBusy ? 'Saving location…' : 'Continue to Social'}</button>
      <button className="customer-location-skip" type="button" onClick={() => {
        void continueToFeed(emptyCustomerLocation());
      }} disabled={locationBusy}>Skip for now</button>
    </section>
  );

  return (
    <section className="auth-card" aria-labelledby="auth-title">
      <a className="auth-back" href="/">← Back to BidhaaLink</a>
      <span className="auth-eyebrow">BidhaaLink</span>
      <h1 id="auth-title">{step === 'verify' ? 'Verify your phone' : kind === 'login' ? 'Welcome back' : 'Join the community'}</h1>
      <p>{step === 'verify' ? 'Enter the six-digit code sent to your phone.' : kind === 'login' ? 'Sign in to continue to your feed and businesses.' : 'A few details are all you need to get started.'}</p>
      {kind === 'register' && testNoSmsEnabled && step === 'details' && <p className="auth-message" role="status">Test mode: phone verification is disabled here. Production still requires phone verification.</p>}
      {kind === 'login' && step === 'details' && <div className="auth-tabs" role="tablist" aria-label="Account type">
        {(['customer', 'business'] as const).map((item) => <button key={item} type="button" role="tab" aria-selected={mode === item} onClick={() => setMode(item)}>{item === 'customer' ? 'Customer' : 'Business'}</button>)}
      </div>}
      <form onSubmit={submit}>
        {step === 'verify' ? <label>Verification code<input autoComplete="one-time-code" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} required value={code} onChange={(event) => setCode(event.target.value)} /></label> : <>
          {kind === 'register' && <label>Full name<input autoComplete="name" required minLength={2} maxLength={100} value={name} onChange={(event) => setName(event.target.value)} /></label>}
          <label>{kind === 'login' ? 'Phone number or email' : 'Phone number'}<input autoComplete={kind === 'login' ? 'username' : 'tel'} required value={identifier} onChange={(event) => setIdentifier(event.target.value)} placeholder="0712 345 678" /></label>
          {kind === 'register' && <label>Email <span className="auth-optional">optional</span><input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} /></label>}
          <label>Password<input type="password" autoComplete={kind === 'login' ? 'current-password' : 'new-password'} minLength={12} maxLength={128} required value={password} onChange={(event) => setPassword(event.target.value)} /></label>
          {kind === 'login' && <fieldset className="auth-session-choice"><legend>Keep me signed in</legend>{([{ value: 0, label: 'This browser session' }, { value: 30, label: '30 days' }, { value: 60, label: '60 days' }] as const).map((choice) => <label key={choice.value}><input type="radio" name="session-days" checked={sessionDays === choice.value} onChange={() => setSessionDays(choice.value)} />{choice.label}</label>)}</fieldset>}
          {kind === 'register' && <label className="auth-consent"><input type="checkbox" required checked={consent} onChange={(event) => setConsent(event.target.checked)} /><span>I agree to create an account. My name and contact details are used for account access; my username is public, while my email and phone stay private unless I opt in to sharing them. I confirm I am at least 18. <a href="/safety-privacy">Read the current data-handling notes</a>.</span></label>}
        </>}
        {message && <p className="auth-message" role="alert">{message}</p>}
        <button className="auth-primary" type="submit" disabled={busy}>{busy ? 'Please wait…' : step === 'verify' ? 'Verify and continue' : kind === 'login' ? 'Sign in' : 'Create account'}</button>
      </form>
      {kind === 'login' && <a className="auth-forgot" href="/forgot-password">Forgot password?</a>}
      <p className="auth-switch">{kind === 'login' ? <>New to BidhaaLink? <a href="/register">Create an account</a></> : <>Already have an account? <a href="/login">Sign in</a></>}</p>
    </section>
  );
}

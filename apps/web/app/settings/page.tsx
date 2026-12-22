'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { customerLocationFields, emptyCustomerLocation, type CustomerLocation } from '../customer-location';

type AccountProfile = {
  readonly username: string;
  readonly bio: string;
  readonly email: string | null;
  readonly phoneE164: string | null;
  readonly showEmail: boolean;
  readonly showPhone: boolean;
  readonly location: CustomerLocation;
  readonly showLocation: boolean;
};

export default function SettingsPage() {
  const [profile, setProfile] = useState<AccountProfile | null>(null);
  const [username, setUsername] = useState('');
  const [bio, setBio] = useState('');
  const [showEmail, setShowEmail] = useState(false);
  const [showPhone, setShowPhone] = useState(false);
  const [location, setLocation] = useState<CustomerLocation>(emptyCustomerLocation);
  const [showLocation, setShowLocation] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function loadProfile() {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/account/profile', { cache: 'no-store' });
      const result = await response.json() as { profile?: AccountProfile; error?: string };
      if (response.status === 401) {
        window.location.assign('/login?next=%2Fsettings');
        return;
      }
      if (!response.ok || !result.profile) throw new Error(result.error ?? 'Account settings could not be loaded.');
      setProfile(result.profile);
      setUsername(result.profile.username);
      setBio(result.profile.bio);
      setShowEmail(result.profile.showEmail);
      setShowPhone(result.profile.showPhone);
      setLocation(result.profile.location);
      setShowLocation(result.profile.showLocation);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Account settings could not be loaded.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void loadProfile(); }, []);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setMessage('');
    setError('');
    try {
      const response = await fetch('/api/account/profile', {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ username, bio, showEmail, showPhone, location, showLocation }),
      });
      const result = await response.json() as { profile?: AccountProfile; error?: string };
      if (!response.ok || !result.profile) throw new Error(result.error ?? 'Account settings could not be saved.');
      setProfile(result.profile);
      setUsername(result.profile.username);
      setBio(result.profile.bio);
      setShowEmail(result.profile.showEmail);
      setShowPhone(result.profile.showPhone);
      setLocation(result.profile.location);
      setShowLocation(result.profile.showLocation);
      setMessage('Your profile and privacy settings are saved.');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Account settings could not be saved.');
    } finally {
      setSaving(false);
    }
  }

  return <section className="account-settings" aria-labelledby="account-settings-title">
    <header><p className="eyebrow">Your account</p><h1 id="account-settings-title">Profile and privacy</h1><p>Choose what people can see when they visit your profile.</p></header>
    {loading ? <p role="status">Loading your settings…</p> : error && !profile ? <div><p className="auth-message" role="alert">{error}</p><button className="feed-return" type="button" onClick={() => void loadProfile()}>Try again</button></div> : profile ? <form className="account-settings-form" onSubmit={(event) => void save(event)}>
      <section><h2>Public profile</h2><label>Username<input autoComplete="username" minLength={3} maxLength={30} pattern="[A-Za-z0-9_]+" required value={username} onChange={(event) => setUsername(event.target.value.toLowerCase())} aria-describedby="username-help" /></label><small id="username-help">Your username is always public. Use 3–30 letters, numbers, or underscores.</small><label>Bio <span className="auth-optional">optional</span><textarea maxLength={240} value={bio} onChange={(event) => setBio(event.target.value)} /></label><small>{bio.length}/240 characters</small><a href={`/u/${encodeURIComponent(profile.username)}`}>View your public profile</a></section>
      <section><h2>Contact privacy</h2><p>Email and phone are private unless you turn on the matching option.</p><p className="account-private-contact">Email: {profile.email ?? 'Not added'}<br />Phone: {profile.phoneE164 ?? 'Not added'}</p><label className="account-privacy-toggle"><input type="checkbox" checked={showEmail} disabled={!profile.email} onChange={(event) => setShowEmail(event.target.checked)} />Show my email on my public profile</label><label className="account-privacy-toggle"><input type="checkbox" checked={showPhone} disabled={!profile.phoneE164} onChange={(event) => setShowPhone(event.target.checked)} />Show my phone number on my public profile</label></section>
      <section><h2>Location and privacy</h2><p>Add broad location details to help find nearby posts. Your location is private unless you turn on sharing.</p>
        <div className="customer-location-fields">{customerLocationFields.map(({ key, label, placeholder }) => (
          <label key={key}>{label} <span className="auth-optional">optional</span><input autoComplete="off" maxLength={100} value={location[key]} placeholder={placeholder} onChange={(event) => setLocation((current) => ({ ...current, [key]: event.target.value }))} /></label>
        ))}</div>
        <label className="account-privacy-toggle"><input type="checkbox" checked={showLocation} onChange={(event) => setShowLocation(event.target.checked)} />Show my location on my public profile</label>
      </section>
      {error && <p role="alert" className="auth-message">{error}</p>}{message && <p role="status" className="account-settings-success">{message}</p>}
      <footer><button className="auth-primary" type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save settings'}</button></footer>
    </form> : null}
  </section>;
}

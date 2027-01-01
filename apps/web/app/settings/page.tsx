'use client';

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { customerLocationFields, emptyCustomerLocation, type CustomerLocation } from '../customer-location';
import FeedIcon from '../FeedIcon';
import { confirmSocialAsset } from '../social-media';
import { uploadSocialAsset } from '../social-upload';

type AccountProfile = {
  readonly username: string;
  readonly avatarUrl: string | null;
  readonly bio: string;
  readonly email: string | null;
  readonly phoneE164: string | null;
  readonly showEmail: boolean;
  readonly showPhone: boolean;
  readonly location: CustomerLocation;
  readonly showLocation: boolean;
};

type ModeratedAccount = {
  readonly id: string;
  readonly username: string | null;
  readonly fullName: string;
};

export default function SettingsPage() {
  const [profile, setProfile] = useState<AccountProfile | null>(null);
  const [username, setUsername] = useState('');
  const [bio, setBio] = useState('');
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [avatarBusy, setAvatarBusy] = useState(false);
  const [showEmail, setShowEmail] = useState(false);
  const [showPhone, setShowPhone] = useState(false);
  const [location, setLocation] = useState<CustomerLocation>(emptyCustomerLocation);
  const [showLocation, setShowLocation] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [blockedAccounts, setBlockedAccounts] = useState<readonly ModeratedAccount[]>([]);
  const [mutedAccounts, setMutedAccounts] = useState<readonly ModeratedAccount[]>([]);
  const [moderationLoading, setModerationLoading] = useState(true);
  const [moderationError, setModerationError] = useState('');
  const [moderationSaving, setModerationSaving] = useState<string | null>(null);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [logoutBusy, setLogoutBusy] = useState(false);
  const [logoutError, setLogoutError] = useState('');
  const logoutCancelRef = useRef<HTMLButtonElement>(null);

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
      setAvatarUrl(result.profile.avatarUrl);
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

  async function loadModeration() {
    setModerationLoading(true);
    setModerationError('');
    try {
      const [blockedResponse, mutedResponse] = await Promise.all([
        fetch('/api/feed/block', { cache: 'no-store' }),
        fetch('/api/feed/mute', { cache: 'no-store' }),
      ]);
      if (blockedResponse.status === 401 || mutedResponse.status === 401) {
        window.location.assign('/login?next=%2Fsettings');
        return;
      }
      const [blockedResult, mutedResult] = await Promise.all([
        blockedResponse.json() as Promise<{ accounts?: readonly ModeratedAccount[]; error?: string }>,
        mutedResponse.json() as Promise<{ accounts?: readonly ModeratedAccount[]; error?: string }>,
      ]);
      if (!blockedResponse.ok || !mutedResponse.ok) throw new Error(blockedResult.error ?? mutedResult.error ?? 'Your blocked and muted accounts could not be loaded.');
      setBlockedAccounts(blockedResult.accounts ?? []);
      setMutedAccounts(mutedResult.accounts ?? []);
    } catch (cause) {
      setModerationError(cause instanceof Error ? cause.message : 'Your blocked and muted accounts could not be loaded.');
    } finally {
      setModerationLoading(false);
    }
  }

  useEffect(() => { void loadProfile(); void loadModeration(); }, []);
  useEffect(() => {
    if (loading || !window.location.hash) return;
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ block: 'start' });
  }, [loading]);
  useEffect(() => {
    if (!logoutOpen) return;
    logoutCancelRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !logoutBusy) setLogoutOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [logoutBusy, logoutOpen]);

  function containLogoutFocus(event: ReactKeyboardEvent<HTMLElement>) {
    if (event.key !== 'Tab') return;
    const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>('button:not(:disabled)');
    const first = buttons[0];
    const last = buttons[buttons.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  async function signOut() {
    if (logoutBusy) return;
    setLogoutBusy(true);
    setLogoutError('');
    try {
      const response = await fetch('/api/auth/logout', { method: 'POST' });
      if (!response.ok) throw new Error('Log out could not be completed. Please try again.');
      window.location.replace('/login');
    } catch (cause) {
      setLogoutError(cause instanceof Error ? cause.message : 'Log out could not be completed. Please try again.');
      setLogoutBusy(false);
    }
  }

  async function uploadAvatar(file: File | undefined) {
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 20 * 1024 * 1024) {
      setError('Choose a JPEG, PNG or WebP profile photo up to 20 MB.');
      return;
    }
    setAvatarBusy(true);
    setError('');
    try {
      const response = await fetch('/api/feed/media/sign', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ contentType: file.type, fileName: file.name, size: file.size }) });
      const signed = await response.json() as { uploadUrl?: string; apiKey?: string; signature?: string; resourceType?: 'image' | 'video' | 'raw'; publicId?: string; parameters?: Record<string, string>; error?: string };
      if (!response.ok || !signed.uploadUrl || !signed.apiKey || !signed.signature || signed.resourceType !== 'image' || !signed.publicId || !signed.parameters) throw new Error(signed.error ?? 'Profile photo upload could not be prepared.');
      const publicId = await uploadSocialAsset({ uploadUrl: signed.uploadUrl, file, apiKey: signed.apiKey, signature: signed.signature, parameters: signed.parameters });
      if (publicId !== signed.publicId) throw new Error('Profile photo upload could not be verified.');
      const confirmed = await confirmSocialAsset({ publicId, resourceType: 'image' });
      const saveResponse = await fetch('/api/account/profile', { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ avatarUrl: confirmed.mediaUrl }) });
      const saved = await saveResponse.json() as { profile?: AccountProfile; error?: string };
      if (!saveResponse.ok || !saved.profile) throw new Error(saved.error ?? 'Profile photo could not be saved.');
      setAvatarUrl(saved.profile.avatarUrl);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Profile photo could not be uploaded.');
    } finally { setAvatarBusy(false); }
  }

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
        body: JSON.stringify({ username, bio, avatarUrl, showEmail, showPhone, location, showLocation }),
      });
      const result = await response.json() as { profile?: AccountProfile; error?: string };
      if (!response.ok || !result.profile) throw new Error(result.error ?? 'Account settings could not be saved.');
      setProfile(result.profile);
      setUsername(result.profile.username);
      setAvatarUrl(result.profile.avatarUrl);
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

  async function updateModeration(kind: 'block' | 'mute', account: ModeratedAccount) {
    const itemKey = `${kind}:${account.id}`;
    setModerationSaving(itemKey);
    setModerationError('');
    try {
      const response = await fetch(`/api/feed/${kind}`, {
        method: 'DELETE',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(kind === 'block' ? { blockedId: account.id } : { mutedId: account.id }),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error ?? `This account could not be ${kind === 'block' ? 'unblocked' : 'unmuted'}.`);
      if (kind === 'block') setBlockedAccounts((current) => current.filter((item) => item.id !== account.id));
      else setMutedAccounts((current) => current.filter((item) => item.id !== account.id));
    } catch (cause) {
      setModerationError(cause instanceof Error ? cause.message : `This account could not be ${kind === 'block' ? 'unblocked' : 'unmuted'}.`);
    } finally {
      setModerationSaving(null);
    }
  }

  return <section className="account-settings" aria-labelledby="account-settings-title">
    <header><p className="eyebrow">Your account</p><h1 id="account-settings-title">Profile and privacy</h1><p>Choose what people can see when they visit your profile.</p></header>
    <nav className="account-settings-nav" aria-label="Settings sections">
      <a href="#manage-account-settings">Account</a><a href="#public-profile-settings">Profile</a><a href="#contact-privacy-settings">Privacy</a><a href="#blocked-accounts-settings">Blocked accounts</a><a href="#muted-accounts-settings">Muted accounts</a><a href="#support-settings">Support</a><a href="#about-settings">About</a><a href="#login-settings">Login</a>
    </nav>
    {loading ? <p role="status">Loading your settings…</p> : error && !profile ? <div><p className="auth-message" role="alert">{error}</p><button className="feed-return" type="button" onClick={() => void loadProfile()}>Try again</button></div> : profile ? <form className="account-settings-form" onSubmit={(event) => void save(event)}>
      <section id="manage-account-settings"><h2>Manage account</h2><p>Keep your account details and public profile up to date.</p><p className="account-private-contact">Email: {profile.email ?? 'Not added'}<br />Phone: {profile.phoneE164 ?? 'Not added'}</p><a href="#public-profile-settings">Edit profile information</a><a href="/safety-privacy#data-rights-title">Data export and account deletion requests</a></section>
      <section id="public-profile-settings"><h2>Public profile</h2><label id="profile-photo"><span className="account-field-label">Profile photo</span>{avatarUrl && <img className="account-avatar-preview" src={avatarUrl} alt="Current profile" width="64" height="64"/>}<input type="file" accept="image/jpeg,image/png,image/webp" disabled={avatarBusy} onChange={(event) => void uploadAvatar(event.target.files?.[0])}/></label><small>{avatarBusy ? 'Uploading profile photo…' : 'JPEG, PNG or WebP · up to 20 MB'}</small><label><span className="account-field-label">Username</span><input autoComplete="username" minLength={3} maxLength={30} pattern="[A-Za-z0-9_]+" required value={username} onChange={(event) => setUsername(event.target.value.toLowerCase())} aria-describedby="username-help" /></label><small id="username-help">Your username is always public. Use 3–30 letters, numbers, or underscores.</small><label><span className="account-field-label">Bio <span className="auth-optional">optional</span></span><textarea maxLength={240} value={bio} onChange={(event) => setBio(event.target.value)} /></label><small>{bio.length}/240 characters</small><a href={`/u/${encodeURIComponent(profile.username)}`}>View your public profile</a></section>
      <section id="contact-privacy-settings"><h2>Contact privacy</h2><p>Email and phone are private unless you turn on the matching option.</p><p className="account-private-contact">Email: {profile.email ?? 'Not added'}<br />Phone: {profile.phoneE164 ?? 'Not added'}</p><label className="account-privacy-toggle"><input type="checkbox" checked={showEmail} disabled={!profile.email} onChange={(event) => setShowEmail(event.target.checked)} />Show my email on my public profile</label><label className="account-privacy-toggle"><input type="checkbox" checked={showPhone} disabled={!profile.phoneE164} onChange={(event) => setShowPhone(event.target.checked)} />Show my phone number on my public profile</label></section>
      <section id="location-privacy-settings"><h2>Location and privacy</h2><p>Add broad location details to help find nearby posts. Your location is private unless you turn on sharing.</p>
        <div className="customer-location-fields">{customerLocationFields.map(({ key, label, placeholder }) => (
          <label key={key}>
            <span className="customer-location-label"><FeedIcon name="location"/><span>{label} <span className="auth-optional">optional</span></span></span>
            <span className="customer-location-input"><input autoComplete="off" maxLength={100} value={location[key]} placeholder={placeholder} onChange={(event) => setLocation((current) => ({ ...current, [key]: event.target.value }))} /><FeedIcon name="chevron-down"/></span>
          </label>
        ))}</div>
        <label className="account-privacy-toggle"><input type="checkbox" checked={showLocation} onChange={(event) => setShowLocation(event.target.checked)} />Show my location on my public profile</label>
      </section>
      <section id="blocked-accounts-settings"><h2>Blocked accounts</h2><p>Unblock an account to allow its posts to appear in your feed again.</p>
        {moderationLoading ? <p role="status">Loading blocked accounts…</p> : moderationError ? <p>Blocked accounts could not be loaded.</p> : blockedAccounts.length ? <ul className="account-moderated-list">{blockedAccounts.map((account) => <li key={account.id}><span><strong>{account.fullName}</strong>{account.username && <small>@{account.username}</small>}</span><button type="button" disabled={moderationSaving === `block:${account.id}`} onClick={() => void updateModeration('block', account)}>{moderationSaving === `block:${account.id}` ? 'Unblocking…' : 'Unblock'}</button></li>)}</ul> : <p>You have no blocked accounts.</p>}
      </section>
      <section id="muted-accounts-settings"><h2>Muted accounts</h2><p>Unmute an account to include its posts in your feed again.</p>
        {moderationLoading ? <p role="status">Loading muted accounts…</p> : moderationError ? <p>Muted accounts could not be loaded.</p> : mutedAccounts.length ? <ul className="account-moderated-list">{mutedAccounts.map((account) => <li key={account.id}><span><strong>{account.fullName}</strong>{account.username && <small>@{account.username}</small>}</span><button type="button" disabled={moderationSaving === `mute:${account.id}`} onClick={() => void updateModeration('mute', account)}>{moderationSaving === `mute:${account.id}` ? 'Unmuting…' : 'Unmute'}</button></li>)}</ul> : <p>You have no muted accounts.</p>}
      </section>
      <section id="content-activity-settings"><h2>Content &amp; activity</h2><p>Open your saved activity and account notifications.</p><a href="/notifications">Notifications</a><a href="/saved">Saved posts</a><a href="/favourites">Favourite businesses</a></section>
      <section id="cache-data-settings"><h2>Cache &amp; mobile data</h2><p>Cache size, offline media and data-saver controls are not available in this version.</p></section>
      <section id="support-settings"><h2>Support</h2><a href="/safety-privacy">Help Centre and safety</a><a href="/safety-privacy#data-rights-title">Privacy and data requests</a></section>
      <section id="about-settings"><h2>About</h2><a href="/terms">Terms of Service</a><a href="/safety-privacy">Privacy and safety</a><p>App version details are not configured.</p></section>
      <section id="login-settings"><h2>Login</h2><a href="/login">Switch account</a><button type="button" className="account-settings-logout" onClick={() => { setLogoutError(''); setLogoutOpen(true); }}>Log out</button></section>
      {moderationError && <p role="alert" className="auth-message">{moderationError}<button type="button" onClick={() => void loadModeration()}>Try again</button></p>}
      {error && <p role="alert" className="auth-message">{error}</p>}{message && <p role="status" className="account-settings-success">{message}</p>}
      <footer><button className="auth-primary" type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save settings'}</button></footer>
    </form> : null}
    {logoutOpen && <div className="account-logout-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget && !logoutBusy) setLogoutOpen(false); }}>
      <section className="account-logout-dialog" role="dialog" aria-modal="true" aria-labelledby="account-logout-title" aria-describedby="account-logout-description" onKeyDown={containLogoutFocus}>
        <h2 id="account-logout-title">Log out of BidhaaLink?</h2>
        <p id="account-logout-description">You can sign in again at any time. Your account and content will not be deleted.</p>
        {logoutError && <p role="alert">{logoutError}</p>}
        <div><button ref={logoutCancelRef} type="button" disabled={logoutBusy} onClick={() => setLogoutOpen(false)}>Cancel</button><button type="button" disabled={logoutBusy} onClick={() => void signOut()}>{logoutBusy ? 'Logging out…' : 'Log out'}</button></div>
      </section>
    </div>}
  </section>;
}

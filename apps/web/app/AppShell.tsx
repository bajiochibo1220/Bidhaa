'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import ChatPanel from './ChatPanel';

interface AppShellProps {
  children: ReactNode;
}

const kernelRouteLinks = [
  { href: '/calendar', label: 'Calendar' },
  { href: '/emergency', label: 'Emergency' },
  { href: '/saved', label: 'Saved' },
  { href: '/plain-language', label: 'Plain language' },
  { href: '/security-vault', label: 'Security vault' },
  { href: '/data-governance', label: 'Data governance' },
] as const;
const iconPaths: Readonly<Record<string, ReactNode>> = {
  business: <><path d="M3 10h18l-1.2-6H4.2z"/><path d="M5 10v10h14V10M9 20v-6h6v6"/><path d="M3 10a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0"/></>,
  social: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m10 9 5 3-5 3z"/></>,
  jobs: <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/></>,
  messages: <><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-4.5a9 9 0 0 1-.9-4A8.5 8.5 0 0 1 12.5 4H13a8.5 8.5 0 0 1 8 7.5"/><path d="M8 10h8M8 14h5"/></>,
  notifications: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
  search: <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></>,
  login: <><path d="M10 17l5-5-5-5M15 12H3"/><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"/></>,
  register: <><circle cx="9" cy="8" r="4"/><path d="M3 21v-2a6 6 0 0 1 12 0v2M19 8v6M16 11h6"/></>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
  wand: <><path d="m15 4 5 5M4 20 17 7M5 7l1 2 2 1-2 1-1 2-1-2-2-1 2-1zM17 14l1.2 2.8L21 18l-2.8 1.2L17 22l-1.2-2.8L13 18l2.8-1.2z"/></>,
  chevron: <path d="m7 10 5 5 5-5"/>,
  close: <><path d="m18 6-12 12M6 6l12 12"/></>,
  plus: <path d="M12 5v14M5 12h14"/>,
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>,
  'heart-pulse': <><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.9-8.6"/><path d="M3 12h4l2-3 3 6 2-3h7"/></>,
  'graduation-cap': <><path d="m2 10 10-6 10 6-10 6z"/><path d="M6 12v5c3 3 9 3 12 0v-5M22 10v6"/></>,
  wheat: <><path d="M12 22V5M12 8C7 8 5 5 5 3c4 0 7 2 7 5ZM12 13c-5 0-7-3-7-5 4 0 7 2 7 5ZM12 8c5 0 7-3 7-5-4 0-7 2-7 5ZM12 13c5 0 7-3 7-5-4 0-7 2-7 5Z"/></>,
  sparkles: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3ZM19 16l1.2 2.8L23 20l-2.8 1.2L19 24l-1.2-2.8L15 20l2.8-1.2z"/></>,
  'bed-double': <><path d="M3 7v14M21 7v14M3 17h18M5 17v-4h14v4M7 13V9h4v4M13 13V9h4v4"/></>,
  plane: <path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13"/>,
  shirt: <path d="m16 3 5 4-3 4-3-2v12H9V9L6 11 3 7l5-4a4 4 0 0 0 8 0Z"/>,
  utensils: <><path d="M7 2v8M4 2v5a3 3 0 0 0 6 0V2M7 10v12M17 2v20M17 2c4 3 4 8 0 10"/></>,
  building: <><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 21v-5h6v5M8 7h2M14 7h2M8 11h2M14 11h2"/></>,
  armchair: <path d="M5 11V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5M5 11a3 3 0 0 0-3 3v4h20v-4a3 3 0 0 0-3-3M5 18v3M19 18v3M5 14h14"/>,
  blender: <><path d="M8 3h8l1 11H7L8 3ZM6 14h12l-1 6H7zM10 7h4M12 14v3"/></>,
  hammer: <path d="m14 6 4 4M4 20l9-9M14 3l7 7-3 3-7-7zM3 21l3-3"/>,
  construction: <><path d="M3 21 12 4l9 17zM8 15h8M10 11h4M12 8v13"/></>,
  laptop: <><rect x="4" y="4" width="16" height="12" rx="2"/><path d="M2 20h20l-2-4H4z"/></>,
  dumbbell: <><path d="M6 6v12M3 8v8M18 6v12M21 8v8M6 12h12"/></>,
  'briefcase-business': <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/></>,
  ticket: <path d="M2 9a3 3 0 0 0 0 6v4h20v-4a3 3 0 0 1 0-6V5H2zM13 5v2M13 11v2M13 17v2"/>,
  landmark: <><path d="m3 9 9-6 9 6M4 10h16M5 10v9M9 10v9M15 10v9M19 10v9M3 21h18M2 19h20"/></>,
  'car-front': <><path d="m5 17-1 3M20 20l-1-3M4 17h16l-1-7-2-5H7l-2 5zM4 13h16M8 17h.01M16 17h.01"/></>,
  megaphone: <><path d="m3 11 18-5v12L3 13zM7 14l2 7h4l-2-8M21 10l2-1M21 15l2 1"/></>,
};

function Icon({ name, className }: { name: string; className?: string }) {
  return <svg className={className} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{iconPaths[name] ?? iconPaths.business}</svg>;
}

function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><Icon name="business" /></span>;
}

export default function AppShell({ children }: AppShellProps) {
  const [chatOpen, setChatOpen] = useState(false);
  const [pathname, setPathname] = useState('/');
  const [currentUser, setCurrentUser] = useState<{ id: string; fullName: string; username: string; role: string } | null>(null);
  const accountMenuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    setPathname(window.location.pathname);
    void fetch('/api/auth/session', { cache: 'no-store' }).then((response) => response.ok ? response.json() : null).then((data: { user?: { id: string; fullName: string; username: string; role: string } | null } | null) => setCurrentUser(data?.user ?? null)).catch(() => setCurrentUser(null));
    const saveScroll = () => window.sessionStorage.setItem('bidhaalink-scroll-y', String(window.scrollY));
    window.addEventListener('scroll', saveScroll, { passive: true });
    const savedPosition = Number(window.sessionStorage.getItem('bidhaalink-scroll-y') ?? '0');
    if (savedPosition > 0 && window.location.pathname === '/') window.scrollTo(0, savedPosition);
    return () => window.removeEventListener('scroll', saveScroll);
  }, []);

  useEffect(() => {
    const openAssistant = () => setChatOpen(true);
    window.addEventListener('bidhaalink:open-assistant', openAssistant);
    return () => window.removeEventListener('bidhaalink:open-assistant', openAssistant);
  }, []);

  useEffect(() => {
    const closeAccountMenu = (event: PointerEvent) => {
      if (!accountMenuRef.current?.contains(event.target as Node)) accountMenuRef.current?.removeAttribute('open');
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !accountMenuRef.current?.open) return;
      accountMenuRef.current.open = false;
      accountMenuRef.current.querySelector('summary')?.focus();
    };
    document.addEventListener('pointerdown', closeAccountMenu);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeAccountMenu);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  const isCommunityPage = pathname === '/' || pathname.startsWith('/businesses');

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="top-bar">
        <a className="brand" href="/" aria-label="BidhaaLink social feed"><BrandMark /><span>BidhaaLink</span></a>

        <nav className="header-shortcuts" aria-label="Community links">
          <a href="/jobs" aria-label="Jobs"><Icon name="jobs" /><span>Jobs</span></a>
          <a href="/inbox" aria-label="Messages"><Icon name="messages" /><span>Messages</span></a>
          <a href="/notifications" aria-label="Notifications"><Icon name="notifications" /><span>Notifications</span></a>
        </nav>
        {pathname === '/' && currentUser && <a className="feed-create-trigger" href="/create" aria-label="Create a post"><Icon name="plus"/><span>Create</span></a>}
        {currentUser ? <details className="account-menu" ref={accountMenuRef}><summary aria-label={`Account: ${currentUser.fullName}`}><Icon name="user" /><span>{currentUser.fullName}</span></summary><div><header><strong>Account</strong><button type="button" aria-label="Close account menu" onClick={() => { if (accountMenuRef.current) accountMenuRef.current.open = false; }}><Icon name="close"/></button></header><a href={`/u/${encodeURIComponent(currentUser.username)}`}>Profile</a><a href="/settings">Settings</a><a href="/favourites">Favourites</a><a href="/cart">Cart</a>{kernelRouteLinks.filter((link) => link.href !== '/saved').map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}<a href="/saved">Saved</a>{currentUser.role === 'provider' && <a href="/dashboard">My business</a>}<button type="button" onClick={async () => { await fetch('/api/auth/logout', { method: 'POST' }); window.location.assign('/'); }}>Sign out</button></div></details> : <div className="guest-actions" aria-label="Account"><a href="/login" aria-label="Login"><Icon name="login" /><span>Login</span></a><a href="/register" className="register-link" aria-label="Register"><Icon name="register" /><span>Register</span></a></div>}
      </header>

      {isCommunityPage && (
        <button className="desktop-assistant-trigger" type="button" onClick={() => setChatOpen(true)}>
          <Icon name="wand" /><span>Ask BidhaaLink</span><span className="assistant-online-dot" aria-label="Assistant ready" />
        </button>
      )}
      <div className={pathname === '/' ? 'content-column home-content-column' : 'content-column'}>
        <main id="main-content">{children}</main>
      </div>

      <nav className="bottom-nav" aria-label="Main navigation">
        <a href="/" aria-label="Social" aria-current={pathname === '/' ? 'page' : undefined}><Icon name="social" /></a>
        <a href="/businesses" aria-label="Businesses" aria-current={pathname.startsWith('/businesses') ? 'page' : undefined}><Icon name="business" /></a>
        <button className="dock-assistant-button" type="button" aria-label="Ask BidhaaLink" aria-expanded={chatOpen} onClick={() => setChatOpen((open) => !open)}><Icon name="wand" /></button>
        <a className="mobile-utility-link" href="/jobs" aria-label="Jobs" aria-current={pathname.startsWith('/jobs') ? 'page' : undefined}><Icon name="jobs" /></a>
        <a className="mobile-utility-link" href="/inbox" aria-label="Messages" aria-current={pathname.startsWith('/inbox') ? 'page' : undefined}><Icon name="messages" /></a>
        <a className="mobile-utility-link" href="/notifications" aria-label="Notifications" aria-current={pathname.startsWith('/notifications') ? 'page' : undefined}><Icon name="notifications" /></a>
      </nav>

      <ChatPanel open={chatOpen} onClose={() => setChatOpen(false)} />
    </div>
  );
}

'use client';

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import ChatPanel from './ChatPanel';
import AnchorPanel from './AnchorPanel';

interface AppShellProps {
  children: ReactNode;
}

const destinations = [
  { label: 'Home', href: '/', icon: 'Home' },
  { label: 'Search', href: '/search', icon: 'Search' },
  { label: 'Recommendations', href: '/recommendations', icon: 'For You' },
  { label: 'Directory', href: '/directory', icon: 'Directory' },
  { label: 'Plain Language', href: '/plain-language', icon: 'Accessibility' },
  { label: 'Security Vault', href: '/security-vault', icon: 'Security' },
  { label: 'Data Governance', href: '/data-governance', icon: 'Privacy' },
  { label: 'Favourites', href: '/favourites', icon: 'Favourites' },
  { label: 'Create', href: '/create', icon: 'Create' },
  { label: 'Notifications', href: '/notifications', icon: 'Notifications' },
  { label: 'Calendar', href: '/calendar', icon: 'Calendar' },
  { label: 'Emergency', href: '/emergency', icon: 'Emergency' },
  { label: 'Audit Log', href: '/audit-log', icon: 'Audit' },
  { label: 'Profile', href: '/profile', icon: 'Profile' },
  { label: 'Safety & Privacy', href: '/safety-privacy', icon: 'Safety' },
];

const phoneDestinations = [
  destinations[0]!,
  destinations[2]!,
  destinations[4]!,
  destinations[5]!,
  destinations[6]!,
];

export default function AppShell({ children }: AppShellProps) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [sidebarSearch, setSidebarSearch] = useState('');
  const [bottomNavRole, setBottomNavRole] = useState<'public' | 'admin' | 'provider'>('public');

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
      if (event.key === 'Escape') setPaletteOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    const saved = window.sessionStorage.getItem('bidhaalink-shell-history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved).slice(-50));
      } catch {
        setHistory([]);
      }
    }
    const frame = window.requestAnimationFrame(() => {
      const scrollY = Number(window.sessionStorage.getItem('bidhaalink-scroll-y') ?? '0');
      window.scrollTo(0, scrollY);
    });
    const saveScroll = () => window.sessionStorage.setItem('bidhaalink-scroll-y', String(window.scrollY));
    window.addEventListener('scroll', saveScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', saveScroll);
    };
  }, []);

  useEffect(() => {
    const href = window.location.pathname;
    setHistory((previous) => {
      const next = [...previous, href].filter((item, index, items) => index === 0 || items[index - 1] !== item).slice(-50);
      window.sessionStorage.setItem('bidhaalink-shell-history', JSON.stringify(next));
      return next;
    });
  }, []);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return destinations.filter((destination) => !normalized || `${destination.label} ${destination.href}`.toLowerCase().includes(normalized));
  }, [query]);

  const pathname = typeof window === 'undefined' ? '/' : window.location.pathname;
  const parentHref = history.length > 1 ? (history[history.length - 2] ?? '/') : '/';

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="top-bar">
        <a className="brand" href="/" aria-label="BidhaaLink home">BidhaaLink</a>
        <button className="icon-button top-search" type="button" onClick={() => setPaletteOpen(true)} aria-label="Open command palette">Search</button>
        <nav className="top-actions" aria-label="Account actions">
          <a href="/notifications" aria-label="Notifications">Notifications</a>
          <a href="/messages" aria-label="Messages">Messages</a>
          <a href="/help" aria-label="Help">Help</a>
          <a href="/profile" aria-label="Profile">Profile</a>
        </nav>
      </header>

      <aside className={sidebarCollapsed ? 'sidebar collapsed' : 'sidebar'} aria-label="Primary navigation">
        <button className="sidebar-toggle" type="button" onClick={() => setSidebarCollapsed((collapsed) => !collapsed)} aria-expanded={!sidebarCollapsed}>
          {sidebarCollapsed ? 'Open menu' : 'Collapse menu'}
        </button>
        {!sidebarCollapsed && <label className="sidebar-search"><span>Filter sidebar</span><input value={sidebarSearch} onChange={(event) => setSidebarSearch(event.target.value)} placeholder="Filter destinations" /></label>}
        <nav>
          {destinations.filter((destination) => `${destination.label} ${destination.href}`.toLowerCase().includes(sidebarSearch.trim().toLowerCase())).map((destination) => (
            <a key={destination.href} href={destination.href} aria-current={pathname === destination.href ? 'page' : undefined}>
              <span>{destination.icon}</span>
              {!sidebarCollapsed && <span>{destination.label}</span>}
            </a>
          ))}
        </nav>
        {!sidebarCollapsed && <div className="profile-card" aria-label="Current profile"><strong>Public workspace</strong><small>Role: {bottomNavRole}</small><label>Bottom role<select value={bottomNavRole} onChange={(event) => setBottomNavRole(event.target.value as typeof bottomNavRole)}><option value="public">Public</option><option value="admin">Admin</option><option value="provider">Provider</option></select></label></div>}
        <a className="where-can-i-go" href="/where-to-go"><span aria-hidden="true">Compass</span>{!sidebarCollapsed && <span>Where can I go?</span>}</a>
      </aside>

      <div className="content-column">
        <div className="context-bar">
          <button type="button" className="back-button" onClick={() => { window.location.href = parentHref; }} aria-label={`Back to ${parentHref}`}>← Back</button>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Home</a>
            {pathname !== '/' && <><span aria-hidden="true">/</span><span aria-current="page">{pathname.slice(1).replaceAll('-', ' ')}</span></>}
          </nav>
        </div>
        <main id="main-content">{children}</main>
      </div>

      <nav className="bottom-nav" aria-label="Phone navigation">
        {(bottomNavRole === 'provider'
          ? phoneDestinations
          : bottomNavRole === 'admin'
              ? [phoneDestinations[0]!, phoneDestinations[1]!, phoneDestinations[2]!, phoneDestinations[3]!, phoneDestinations[4]!]
            : phoneDestinations
        ).map((destination) => (
          <a key={destination.href} href={destination.href} aria-current={pathname === destination.href ? 'page' : undefined}>
            <span aria-hidden="true">{destination.icon}</span>
            <span>{destination.label}</span>
            {destination.label === 'Notifications' && <span className="nav-badge" aria-label="3 unread notifications">3</span>}
          </a>
        ))}
      </nav>

      <ChatPanel />
      <AnchorPanel />

      {paletteOpen && (
        <div className="palette-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setPaletteOpen(false); }}>
          <section className="command-palette" role="dialog" aria-modal="true" aria-labelledby="palette-title">
            <h2 id="palette-title">Command palette</h2>
            <label htmlFor="palette-search">Search everything</label>
            <input id="palette-search" autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search BidhaaLink" />
            <div role="list" aria-label="Matching destinations">
              {filtered.map((destination) => (
                <a role="listitem" key={destination.href} href={destination.href} onClick={() => setPaletteOpen(false)}>
                  {destination.label}<span>{destination.href}</span>
                </a>
              ))}
              {filtered.length === 0 && <p role="status">No matching destinations.</p>}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

'use client';

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import ChatPanel from './ChatPanel';
import AnchorPanel from './AnchorPanel';
import { DEFAULT_CATEGORIES } from '../../../packages/shared-kernel/src/category-registry/index.ts';

interface AppShellProps {
  children: ReactNode;
}

const destinations = [
  { label: 'Home', href: '/', icon: 'Home' },
  { label: 'Search', href: '/search', icon: 'Search' },
  { label: 'For you', href: '/recommendations', icon: 'For You' },
  { label: 'Directory', href: '/directory', icon: 'Directory' },
  { label: 'Health', href: '/health', icon: 'Health' },
  { label: 'Reels', href: '/reels', icon: 'Reels' },
  { label: 'Live', href: '/live', icon: 'Live' },
  { label: 'Notifications', href: '/notifications', icon: 'Notifications' },
  { label: 'Calendar', href: '/calendar', icon: 'Calendar' },
  { label: 'Create a post', href: '/create', icon: 'Create' },
  { label: 'Quotes', href: '/quotes', icon: 'Quotes' },
  { label: 'Cart', href: '/cart', icon: 'Cart' },
  { label: 'Media library', href: '/media', icon: 'Media' },
  { label: 'Favourites', href: '/favourites', icon: 'Favourites' },
  { label: 'Profile preview', href: '/profile/demo-public-user', icon: 'Profile' },
  { label: 'Plain language', href: '/plain-language', icon: 'Accessibility' },
  { label: 'Security vault', href: '/security-vault', icon: 'Security' },
  { label: 'Data governance', href: '/data-governance', icon: 'Privacy' },
  { label: 'Safety & privacy', href: '/safety-privacy', icon: 'Safety' },
  { label: 'Emergency help', href: '/emergency', icon: 'Emergency' },
  { label: 'Audit log', href: '/audit-log', icon: 'Audit' },
  { label: 'Category registry', href: '/registry', icon: 'Registry' },
  { label: 'Time-Bank', href: '/time-bank', icon: 'Time' },
];

const navigationGroups = [
  { label: 'Community', description: 'Connect and keep up', items: [destinations[0]!, destinations[5]!, destinations[6]!, { label: 'Messages', href: '/inbox', icon: 'Messages' }, destinations[7]!] },
  { label: 'Discover', description: 'Find what you need', items: [destinations[1]!, destinations[2]!, destinations[3]!, destinations[4]!] },
  { label: 'Your activity', description: 'Things you are working on', items: [destinations[8]!, destinations[9]!, destinations[10]!, destinations[11]!, destinations[12]!] },
  { label: 'Your account', description: 'Your profile and saved items', items: [destinations[13]!, destinations[14]!] },
  { label: 'Trust & tools', description: 'Privacy, safety and platform tools', items: [destinations[15]!, destinations[16]!, destinations[17]!, destinations[18]!, destinations[19]!, destinations[20]!, destinations[21]!, destinations[22]!] },
];

const phoneDestinations = [
  destinations[0]!,
  { label: 'Search', href: '/search', icon: 'Search' },
  destinations[9]!,
  { label: 'Messages', href: '/inbox', icon: 'Messages' },
  destinations[7]!,
];

const navigationGlyphs: Readonly<Record<string, string>> = {
  Home: '⌂', Search: '⌕', 'For You': '✦', Directory: '▦', Accessibility: '◉',
  Security: '◇', Privacy: '◈', Favourites: '♡', Create: '+', Notifications: '◌',
  Calendar: '□', Emergency: '!', Audit: '≡', Profile: '○', Safety: '✓', Messages: '▤',
  Health: '✚', Reels: '▷', Live: '●', Quotes: '❞', Cart: '⌑', Media: '▧',
  Registry: '▦', Time: '◷',
};

const categoryGlyphs: Readonly<Record<string, string>> = {
  'heart-pulse': '♥', 'graduation-cap': '◆', wheat: '✳', sparkles: '✦', 'bed-double': '▰',
  plane: '✈', shirt: '◇', utensils: '♨', building: '▥', armchair: '▣', blender: '◍',
  hammer: '⚒', construction: '⚒', laptop: '▣', dumbbell: '⌁', 'briefcase-business': '▰',
  ticket: '▫', landmark: '▤', 'car-front': '▰', megaphone: '◖',
};

const businessCategories = [...DEFAULT_CATEGORIES].sort((a, b) => {
  if (a.slug === 'education-training') return -1;
  if (b.slug === 'education-training') return 1;
  if (a.slug === 'health') return 1;
  if (b.slug === 'health') return -1;
  return a.order - b.order;
});

export default function AppShell({ children }: AppShellProps) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [sidebarSearch, setSidebarSearch] = useState('');
  const [bottomNavRole, setBottomNavRole] = useState<'public' | 'admin' | 'provider'>('public');

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
      if (event.key === 'Escape') {
        setPaletteOpen(false);
        setMobileMenuOpen(false);
      }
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
        <a className="brand" href="/" aria-label="BidhaaLink home"><span className="brand-mark" aria-hidden="true">B</span><span>BidhaaLink</span></a>
        <button className="icon-button top-search" type="button" onClick={() => setPaletteOpen(true)} aria-label="Search BidhaaLink"><span aria-hidden="true">⌕</span><span>Search people, places and ideas</span><kbd>⌘ K</kbd></button>
        <details className="business-switcher">
          <summary aria-label="Browse business categories"><span className="business-switcher-icon" aria-hidden="true">▦</span><span className="business-switcher-label">Businesses</span><span className="business-switcher-chevron" aria-hidden="true">⌄</span></summary>
          <div className="business-menu">
            <div className="business-menu-heading"><div><strong>Explore businesses</strong><span>Choose a category to discover its directory</span></div></div>
            <nav aria-label="Business categories">
              {businessCategories.map((category) => (
                <a href={`/directory/${encodeURIComponent(category.slug)}`} key={category.id}>
                  <span className={`business-category-glyph business-category-${category.id}`} aria-hidden="true">{categoryGlyphs[category.icon] ?? '•'}</span>
                  <span>{category.name}</span><span className="business-category-arrow" aria-hidden="true">→</span>
                </a>
              ))}
            </nav>
          </div>
        </details>
        <button className="mobile-menu-button" type="button" aria-expanded={mobileMenuOpen} aria-controls="primary-navigation" onClick={() => setMobileMenuOpen((open) => !open)}><span aria-hidden="true">☰</span><span className="sr-only">{mobileMenuOpen ? 'Close menu' : 'Open menu'}</span></button>
        <nav className="top-actions" aria-label="Account actions">
          <a href="/inbox" aria-label="Messages"><span aria-hidden="true">▤</span><span>Messages</span></a>
          <a href="/notifications" aria-label="Notifications"><span aria-hidden="true">◌</span><span>Notifications</span></a>
          <a href="/profile/demo-public-user" className="top-profile" aria-label="Profile preview"><span className="profile-avatar" aria-hidden="true">○</span><span>Profile</span></a>
        </nav>
      </header>

      {mobileMenuOpen && <button className="mobile-nav-scrim" type="button" aria-label="Close navigation menu" onClick={() => setMobileMenuOpen(false)} />}
      <aside id="primary-navigation" className={`sidebar${mobileMenuOpen ? ' mobile-menu-open' : ''}`} aria-label="Primary navigation">
        <div className="sidebar-heading"><span className="sidebar-heading-mark" aria-hidden="true">✦</span><div><strong>Explore BidhaaLink</strong><small>Everything in one place</small></div></div>
        <label className="sidebar-search"><span className="sr-only">Filter modules</span><span aria-hidden="true">⌕</span><input value={sidebarSearch} onChange={(event) => setSidebarSearch(event.target.value)} placeholder="Find a module" /></label>
        <nav className="module-navigation">
          {navigationGroups.map((group) => {
            const items = group.items.filter((destination) => `${destination.label} ${destination.href}`.toLowerCase().includes(sidebarSearch.trim().toLowerCase()));
            if (!items.length) return null;
            const active = items.some((destination) => pathname === destination.href || (destination.href !== '/' && pathname.startsWith(`${destination.href}/`)) || (destination.href === '/profile/demo-public-user' && pathname.startsWith('/profile/')));
            return (
              <details className="module-group" key={group.label} open={active || Boolean(sidebarSearch.trim())}>
                <summary><span className="module-group-copy"><strong>{group.label}</strong><small>{group.description}</small></span><span className="module-chevron" aria-hidden="true">⌄</span></summary>
                <div className="module-links">
                  {items.map((destination) => (
                    <a key={destination.href} href={destination.href} aria-current={pathname === destination.href || (destination.href === '/profile/demo-public-user' && pathname.startsWith('/profile/')) ? 'page' : undefined} onClick={() => setMobileMenuOpen(false)}>
                      <span className="nav-icon" aria-hidden="true">{navigationGlyphs[destination.icon] ?? '•'}</span><span>{destination.label}</span>
                    </a>
                  ))}
                </div>
              </details>
            );
          })}
          {navigationGroups.every((group) => !group.items.some((destination) => `${destination.label} ${destination.href}`.toLowerCase().includes(sidebarSearch.trim().toLowerCase()))) && <p className="module-no-results" role="status">No modules match that search.</p>}
        </nav>
        <div className="sidebar-footer"><span className="sidebar-footer-dot" aria-hidden="true" /><span>Discover. Connect. Grow.</span></div>
      </aside>

      <div className={pathname === '/' ? 'content-column home-content-column' : 'content-column'}>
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
        {phoneDestinations.map((destination) => (
          <a key={destination.href} href={destination.href} aria-current={pathname === destination.href ? 'page' : undefined}>
            <span className="nav-icon" aria-hidden="true">{navigationGlyphs[destination.icon] ?? '•'}</span>
            <span>{destination.label}</span>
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

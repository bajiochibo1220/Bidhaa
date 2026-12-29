'use client';

import { useEffect, useRef, useState, type ReactNode, type TouchEvent as ReactTouchEvent } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import ChatPanel from './ChatPanel';
import { DEFAULT_CATEGORIES } from '../../../packages/shared-kernel/src/category-registry/index.ts';

interface AppShellProps {
  children: ReactNode;
}

const iconPaths: Readonly<Record<string, ReactNode>> = {
  business: <><path d="M3 10h18l-1.2-6H4.2z"/><path d="M5 10v10h14V10M9 20v-6h6v6"/><path d="M3 10a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0"/></>,
  link: <><path d="M10.5 13.5a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1.72 1.72"/><path d="M13.5 10.5a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1.72-1.72"/></>,
  social: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m10 9 5 3-5 3z"/></>,
  jobs: <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/></>,
  messages: <><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-4.5a9 9 0 0 1-.9-4A8.5 8.5 0 0 1 12.5 4H13a8.5 8.5 0 0 1 8 7.5"/><path d="M8 10h8M8 14h5"/></>,
  notifications: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
  compass: <><circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2.6 5-5 2.6 2.6-5z"/></>,
  'for-you': <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/></>,
  following: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
  trending: <><path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/></>,
  nearby: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  filter: <><path d="M4 6h16M7 12h10m-7 6h4"/></>,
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

const communityDestinations = [
  { href: '/', label: 'Social', icon: 'social' },
  { href: '/businesses', label: 'Businesses', icon: 'business' },
] as const;

function AccountControl({ currentUser }: {
  readonly currentUser: { id: string; fullName: string; avatarUrl: string | null; role: string } | null;
}) {
  const profileHref = currentUser?.role === 'admin' ? '/admin' : currentUser ? `/profile/${encodeURIComponent(currentUser.id)}` : null;
  return (
    <details className="account-menu">
      <summary
        className="account-profile-link"
        aria-label={currentUser ? `Open ${currentUser.fullName} account menu` : 'Open guest account menu'}
        aria-haspopup="menu"
      >
        {currentUser?.avatarUrl ? <img src={currentUser.avatarUrl} alt="" width="28" height="28" /> : <Icon name="user"/>}
      </summary>
      <div className="account-popover" role="menu" aria-label="Account options">
        {currentUser && profileHref && <Link href={profileHref} role="menuitem" onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}>My profile</Link>}
        {!currentUser && <>
          <Link href="/login" role="menuitem" onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}>Login</Link>
          <Link href="/register" role="menuitem" onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}>Register</Link>
          <Link href="/business/register" role="menuitem" onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}>Register a business</Link>
        </>}
      </div>
    </details>
  );
}

export default function AppShell({ children }: AppShellProps) {
  const [chatOpen, setChatOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [feedView, setFeedView] = useState<'for_you' | 'following' | 'trending' | 'nearby'>('for_you');
  const [feedMenuOpen, setFeedMenuOpen] = useState(false);
  const [feedCategory, setFeedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<readonly { title: string; detail: string; href: string; kind: string }[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState('');
  const pathname = usePathname() ?? '/';
  const router = useRouter();
  const swipeStart = useRef<{ x: number; y: number; target: EventTarget | null } | null>(null);
  const [currentUser, setCurrentUser] = useState<{ id: string; fullName: string; username: string; avatarUrl: string | null; role: string } | null>(null);

  useEffect(() => {
    void fetch('/api/auth/session', { cache: 'no-store' }).then((response) => response.ok ? response.json() : null).then((data: { user?: { id: string; fullName: string; username: string; avatarUrl: string | null; role: string } | null } | null) => setCurrentUser(data?.user ?? null)).catch(() => setCurrentUser(null));
  }, []);

  useEffect(() => {
    const openAssistant = () => setChatOpen(true);
    window.addEventListener('bidhaalink:open-assistant', openAssistant);
    return () => window.removeEventListener('bidhaalink:open-assistant', openAssistant);
  }, []);

  const isCommunityPage = pathname === '/' || pathname.startsWith('/businesses');
  const businessSearch = pathname.startsWith('/businesses');
  const isFeedPage = pathname === '/';

  useEffect(() => {
    const query = searchQuery.trim();
    if (!searchOpen || !query) {
      setSearchResults([]);
      setSearchError('');
      setSearchLoading(false);
      return;
    }
    const controller = new AbortController();
    const timeout = window.setTimeout(() => {
      setSearchLoading(true);
      setSearchError('');
      const scope = businessSearch ? '&scope=businesses' : '';
      fetch(`/api/search?q=${encodeURIComponent(query)}${scope}`, { cache: 'no-store', signal: controller.signal })
        .then(async (response) => {
          const payload: unknown = await response.json();
          if (!response.ok) {
            const message = typeof payload === 'object' && payload !== null && 'error' in payload && typeof payload.error === 'string'
              ? payload.error
              : 'Search is temporarily unavailable.';
            throw new Error(message);
          }
          return payload;
        })
        .then((payload: unknown) => {
          if (typeof payload !== 'object' || payload === null || !('results' in payload) || typeof payload.results !== 'object' || payload.results === null) {
            throw new Error('Search results could not be read.');
          }
          const data = payload.results as Record<string, unknown>;
          const collections: readonly [string, string][] = businessSearch
            ? [['businesses', 'Business']]
            : [['posts', 'Post'], ['people', 'Person'], ['businesses', 'Business']];
          const items = collections.flatMap(([key, kind]) => {
            const values = data[key];
            if (!Array.isArray(values)) return [];
            return values.flatMap((item) => {
              if (typeof item !== 'object' || item === null) return [];
              const record = item as Record<string, unknown>;
              const title = typeof record.title === 'string' ? record.title : typeof record.name === 'string' ? record.name : '';
              const href = typeof record.href === 'string' ? record.href : '';
              if (!title || !href || !href.startsWith('/')) return [];
              const detail = typeof record.description === 'string'
                ? record.description
                : typeof record.location === 'string'
                  ? record.location
                  : typeof record.category === 'string'
                    ? record.category
                    : kind;
              return [{ title, detail, href, kind }];
            });
          });
          setSearchResults(items);
        })
        .catch((cause: unknown) => {
          if (!controller.signal.aborted) {
            setSearchResults([]);
            setSearchError(cause instanceof Error ? cause.message : 'Search is temporarily unavailable.');
          }
        })
        .finally(() => {
          if (!controller.signal.aborted) setSearchLoading(false);
        });
    }, 250);
    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [businessSearch, searchOpen, searchQuery]);

  useEffect(() => {
    if (!searchOpen && !categoryOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSearchOpen(false);
        setCategoryOpen(false);
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [categoryOpen, searchOpen]);

  return (
    <div
      className="app-shell"
      onTouchStart={(event: ReactTouchEvent<HTMLDivElement>) => {
        if (event.touches.length !== 1) {
          swipeStart.current = null;
          return;
        }
        const touch = event.touches.item(0);
        if (!touch) return;
        swipeStart.current = { x: touch.clientX, y: touch.clientY, target: event.target };
      }}
      onTouchEnd={(event: ReactTouchEvent<HTMLDivElement>) => {
        const start = swipeStart.current;
        swipeStart.current = null;
        if (!start || event.changedTouches.length !== 1) return;
        const touch = event.changedTouches.item(0);
        if (!touch) return;
        const dx = touch.clientX - start.x;
        const dy = touch.clientY - start.y;
        if (Math.abs(dx) < 85 || Math.abs(dx) < Math.abs(dy) * 1.35) return;
        if (pathname !== '/' && !pathname.startsWith('/businesses')) return;
        if (!(start.target instanceof Element)) return;
        if (start.target.closest('input,textarea,select,summary,[role="dialog"],.mobile-top-nav,.feed-controls-card,.feed-tabs,.feed-category-popover,.feed-filter-popover')) return;
        let element: HTMLElement | null = start.target instanceof HTMLElement ? start.target : null;
        while (element && element !== event.currentTarget) {
          const style = window.getComputedStyle(element);
          if (element.scrollWidth > element.clientWidth && /(auto|scroll)/u.test(style.overflowX)) return;
          element = element.parentElement;
        }
        if (dx < 0 && pathname === '/') {
          event.preventDefault();
          router.push('/businesses');
        }
        if (dx > 0 && pathname.startsWith('/businesses')) {
          event.preventDefault();
          router.push('/');
        }
      }}
    >
      <a className="skip-link" href="#main-content">Skip to content</a>

      <header className="top-bar" aria-label="Main site navigation" data-community-page={isCommunityPage}>
        <div className="desktop-account-control">
          <AccountControl currentUser={currentUser}/>
        </div>
        <Link className="brand" href="/" aria-label="BidhaaLink home"><span className="brand-mark"><Icon name="link"/></span></Link>
        <nav className="header-shortcuts" aria-label="Your updates">
          <Link href="/jobs" aria-label="Jobs" aria-current={pathname.startsWith('/jobs') ? 'page' : undefined}><Icon name="jobs"/><span>Jobs</span></Link>
          <Link href="/inbox" aria-label="Messages" aria-current={pathname.startsWith('/inbox') ? 'page' : undefined}><Icon name="messages"/><span>Messages</span></Link>
          <Link href="/notifications" aria-label="Notifications" aria-current={pathname.startsWith('/notifications') ? 'page' : undefined}><Icon name="notifications"/><span>Notifications</span></Link>
        </nav>
      </header>
      <div className={pathname === '/' ? 'content-column home-content-column' : 'content-column'}>
        {!isCommunityPage && <nav className="community-return-nav" aria-label="Return to Social or Businesses">
          {communityDestinations.map(({ href, label, icon }) => <Link key={href} href={href}><Icon name={icon}/><span>{label}</span></Link>)}
        </nav>}
        <main id="main-content">{children}</main>
      </div>

      <nav className="bottom-nav" aria-label="Main navigation">
        <Link href="/" aria-label="Social" aria-current={pathname === '/' ? 'page' : undefined}><Icon name="social" /><span>Social</span></Link>
        <Link href="/businesses" aria-label="Businesses" aria-current={pathname.startsWith('/businesses') ? 'page' : undefined}><Icon name="business" /><span>Businesses</span></Link>
        <button type="button" aria-label="Ask BidhaaLink" aria-expanded={chatOpen} onClick={() => setChatOpen(true)}><Icon name="wand" /><span>Ask</span></button>
        {isFeedPage && <details className="mobile-feed-view-menu" open={feedMenuOpen} onToggle={(event) => setFeedMenuOpen(event.currentTarget.open)}>
          <summary aria-label={`Choose feed view, currently ${feedView.replace('_', ' ')}`} aria-haspopup="menu" aria-expanded={feedMenuOpen}><Icon name="compass"/><span>Feed</span></summary>
          <div role="menu" aria-label="Feed views">
            {([
              { value: 'for_you', label: 'For You', icon: 'for-you' },
              { value: 'following', label: 'Following', icon: 'following' },
              { value: 'trending', label: 'Trending', icon: 'trending' },
              { value: 'nearby', label: 'Nearby', icon: 'nearby' },
            ] as const).map(({ value, label, icon }) => <button type="button" role="menuitemradio" key={value} aria-checked={feedView === value} onClick={(event) => {
              setFeedView(value);
              event.currentTarget.closest('details')?.removeAttribute('open');
              window.dispatchEvent(new CustomEvent('bidhaalink:feed-view', { detail: value }));
            }}><Icon name={icon}/><span>{label}</span></button>)}
          </div>
        </details>}
        {isFeedPage && ([
          { value: 'for_you', label: 'For You', icon: 'for-you' },
          { value: 'following', label: 'Following', icon: 'following' },
          { value: 'trending', label: 'Trending', icon: 'trending' },
          { value: 'nearby', label: 'Nearby', icon: 'nearby' },
        ] as const).map(({ value, label, icon }) => <button className="desktop-feed-view-item" type="button" key={value} aria-label={`Feed: ${label}`} aria-pressed={feedView === value} onClick={() => {
          setFeedView(value);
          window.dispatchEvent(new CustomEvent('bidhaalink:feed-view', { detail: value }));
        }}><Icon name={icon}/><span>{label}</span></button>)}
        <button type="button" aria-label={isFeedPage ? 'Toggle feed filters' : 'Browse categories'} aria-expanded={isFeedPage ? undefined : categoryOpen} onClick={() => {
          if (isFeedPage) window.dispatchEvent(new CustomEvent('bidhaalink:toggle-feed-filters'));
          else { setCategoryOpen(true); setSearchOpen(false); }
        }}><Icon name="filter" /><span>{isFeedPage ? 'Filter' : 'Categories'}</span></button>
        <button type="button" aria-label="Search" aria-expanded={searchOpen} onClick={() => { setSearchOpen(true); setCategoryOpen(false); }}><Icon name="search" /><span>Search</span></button>
      </nav>

      {searchOpen && <div className="shell-overlay-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSearchOpen(false); }}>
        <section className="shell-search-panel" role="dialog" aria-modal="true" aria-labelledby="shell-search-title">
          <header><h2 id="shell-search-title">Search BidhaaLink</h2><button type="button" aria-label="Close search" onClick={() => setSearchOpen(false)}><Icon name="close"/></button></header>
          <label><span className="sr-only">Search query</span><input autoFocus type="search" value={searchQuery} maxLength={120} placeholder="Posts, people, businesses" onChange={(event) => setSearchQuery(event.target.value)} /></label>
          <div className="shell-search-results" aria-live="polite">
            {searchLoading && <p role="status">Searching…</p>}
            {!searchLoading && searchError && <p role="alert">{searchError}</p>}
            {!searchLoading && !searchError && searchQuery.trim() && searchResults.length === 0 && <p role="status">No matching results yet.</p>}
            {!searchQuery.trim() && <p>Enter a name, topic, or service to search.</p>}
            {searchResults.map((item) => <Link key={`${item.kind}:${item.href}`} href={item.href} onClick={() => setSearchOpen(false)}><span>{item.kind}</span><strong>{item.title}</strong><small>{item.detail}</small></Link>)}
          </div>
        </section>
      </div>}
      {categoryOpen && <div className="shell-overlay-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setCategoryOpen(false); }}>
        <section className="shell-category-panel" role="dialog" aria-modal="true" aria-labelledby="shell-category-title">
          <header><h2 id="shell-category-title">Browse businesses</h2><button type="button" aria-label="Close categories" onClick={() => setCategoryOpen(false)}><Icon name="close"/></button></header>
          <div>{isFeedPage && <button type="button" aria-pressed={feedCategory === 'all'} onClick={() => { setFeedCategory('all'); window.dispatchEvent(new CustomEvent('bidhaalink:feed-category', { detail: 'all' })); setCategoryOpen(false); }}>All categories</button>}{DEFAULT_CATEGORIES.map((category) => isFeedPage
            ? <button key={category.id} type="button" aria-pressed={feedCategory === category.slug} onClick={() => { setFeedCategory(category.slug); window.dispatchEvent(new CustomEvent('bidhaalink:feed-category', { detail: category.slug })); setCategoryOpen(false); }}>{category.name}</button>
            : <Link key={category.id} href={`/businesses/${encodeURIComponent(category.slug)}`} onClick={() => setCategoryOpen(false)}>{category.name}</Link>)}</div>
        </section>
      </div>}
      <ChatPanel open={chatOpen} onClose={() => setChatOpen(false)} />
    </div>
  );
}

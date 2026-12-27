'use client';

import { useEffect, useRef, useState, type ReactNode, type TouchEvent as ReactTouchEvent } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import ChatPanel from './ChatPanel';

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
  if (currentUser) {
    return (
      <Link className="account-profile-link" href={currentUser.role === 'admin' ? '/admin' : `/profile/${encodeURIComponent(currentUser.id)}`} aria-label={currentUser.role === 'admin' ? 'Open admin area' : `Open ${currentUser.fullName} profile`}>
        {currentUser.avatarUrl ? <img src={currentUser.avatarUrl} alt="" width="34" height="34" /> : <Icon name="user"/>}
      </Link>
    );
  }

  return (
    <details className="account-menu">
      <summary
        className="account-profile-link"
        aria-label="Account options"
        aria-haspopup="menu"
      >
        <Icon name="user"/>
      </summary>
      <div className="account-popover" role="menu" aria-label="Account options">
        <Link href="/register" role="menuitem" onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}>Create an account</Link>
        <Link href="/business/register" role="menuitem" onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}>Register a business</Link>
        <Link href="/login" role="menuitem" onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}>Log in</Link>
      </div>
    </details>
  );
}

export default function AppShell({ children }: AppShellProps) {
  const [chatOpen, setChatOpen] = useState(false);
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
        <nav className="primary-nav" aria-label="Explore">
          {communityDestinations.map(({ href, label, icon }) => <Link key={href} href={href} aria-current={(href === '/' ? pathname === '/' : pathname.startsWith(href)) ? 'page' : undefined}><Icon name={icon}/><span>{label}</span></Link>)}
        </nav>
        <nav className="header-shortcuts" aria-label="Your updates">
          <Link href="/jobs" aria-current={pathname.startsWith('/jobs') ? 'page' : undefined}><Icon name="jobs"/><span>Jobs</span></Link>
          <Link href="/inbox" aria-current={pathname.startsWith('/inbox') ? 'page' : undefined}><Icon name="messages"/><span>Messages</span></Link>
          <Link href="/notifications" aria-current={pathname.startsWith('/notifications') ? 'page' : undefined}><Icon name="notifications"/><span>Notifications</span></Link>
        </nav>
      </header>
      <header className="mobile-top-nav" aria-label="Mobile account and updates">
        <div className="mobile-account-control">
          <AccountControl currentUser={currentUser}/>
        </div>
        <nav className="mobile-top-shortcuts" aria-label="Your updates">
          <Link href="/jobs" aria-label="Jobs" aria-current={pathname.startsWith('/jobs') ? 'page' : undefined}><Icon name="jobs"/></Link>
          <Link href="/inbox" aria-label="Messages" aria-current={pathname.startsWith('/inbox') ? 'page' : undefined}><Icon name="messages"/></Link>
          <Link href="/notifications" aria-label="Notifications" aria-current={pathname.startsWith('/notifications') ? 'page' : undefined}><Icon name="notifications"/></Link>
        </nav>
      </header>
      {isCommunityPage && (
        <header className="social-community-header" aria-label={pathname === '/' ? 'Social navigation' : 'Marketplace navigation'}>
          <div className="social-community-account"><AccountControl currentUser={currentUser}/></div>
          {pathname === '/' && (
            <nav className="social-feed-tabs" aria-label="Social feed views">
              <Link href="/?view=following">Following</Link>
              <Link href="/?view=friends">Friends</Link>
              <Link href="/" aria-current="page">For You</Link>
            </nav>
          )}
          {pathname === '/' && <Link className="social-feed-search" href="/search" aria-label="Search"><Icon name="search"/></Link>}
          <nav aria-label="Community destinations">
            <Link href="/businesses" aria-label="Businesses"><Icon name="business"/></Link>
            <Link href="/inbox" aria-label="Inbox"><Icon name="messages"/></Link>
            <Link href="/notifications" aria-label="Notifications"><Icon name="notifications"/></Link>
          </nav>
        </header>
      )}
      <div className={pathname === '/' ? 'content-column home-content-column' : 'content-column'}>
        {!isCommunityPage && <nav className="community-return-nav" aria-label="Return to Social or Businesses">
          {communityDestinations.map(({ href, label, icon }) => <Link key={href} href={href}><Icon name={icon}/><span>{label}</span></Link>)}
        </nav>}
        <main id="main-content">{children}</main>
      </div>

      <nav className="bottom-nav" aria-label="Main navigation">
        <Link href="/" aria-label="Home" aria-current={pathname === '/' ? 'page' : undefined}><Icon name="social" /></Link>
        <Link href="/businesses" aria-label="Explore" aria-current={pathname.startsWith('/businesses') ? 'page' : undefined}><Icon name="search" /></Link>
        <Link href="/create" aria-label="Create"><Icon name="plus" /></Link>
        <Link href="/inbox" aria-label="Inbox" aria-current={pathname.startsWith('/inbox') ? 'page' : undefined}><Icon name="messages" /></Link>
        {currentUser
          ? <Link href={`/profile/${encodeURIComponent(currentUser.id)}`} aria-label="Me"><Icon name="user" /></Link>
          : <Link href="/login" aria-label="Me"><Icon name="user" /></Link>}
      </nav>

      <ChatPanel open={chatOpen} onClose={() => setChatOpen(false)} />
    </div>
  );
}

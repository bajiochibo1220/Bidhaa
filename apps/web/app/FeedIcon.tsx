import type { ReactNode } from 'react';

const paths: Readonly<Record<string, ReactNode>> = {
  search: <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></>,
  filter: <><path d="M4 6h16M7 12h10m-7 6h4"/><circle cx="7" cy="6" r="1"/><circle cx="16" cy="12" r="1"/></>,
  endorse: <><circle cx="12" cy="12" r="8.2"/><path d="m7.8 12.1 2.7 2.7 5.8-6"/><path d="M12 1.8v1.4M22.2 12h-1.4M12 22.2v-1.4M1.8 12h1.4"/></>,
  'like-bloom': <><g className="feed-bloom-petals"><path d="M12 11c-2.7-2.2-3.1-5.3-1.5-6.7 1.4-1.2 3.3-.2 3.7 2.4.4 1.9-.5 3.4-2.2 4.3Z"/><path d="M13 12c2.2-2.7 5.3-3.1 6.7-1.5 1.2 1.4.2 3.3-2.4 3.7-1.9.4-3.4-.5-4.3-2.2Z"/><path d="M12 13c2.7 2.2 3.1 5.3 1.5 6.7-1.4 1.2-3.3.2-3.7-2.4-.4-1.9.5-3.4 2.2-4.3Z"/><path d="M11 12c-2.2 2.7-5.3 3.1-6.7 1.5-1.2-1.4-.2-3.3 2.4-3.7 1.9-.4 3.4.5 4.3 2.2Z"/></g><circle cx="12" cy="12" r="1.7"/></>,
  'favorite-bloom': <><g className="feed-bloom-petals"><path d="M12 10.4c-2-2.1-2.1-4.5-.8-5.5 1.2-.9 2.7 0 2.8 2 .1 1.5-.7 2.7-2 3.5Z"/><path d="M13.6 11c2.1-2 4.5-2.1 5.5-.8.9 1.2 0 2.7-2 2.8-1.5.1-2.7-.7-3.5-2Z"/><path d="M13 13.6c2 2.1 2.1 4.5.8 5.5-1.2.9-2.7 0-2.8-2-.1-1.5.7-2.7 2-3.5Z"/><path d="M10.4 13c-2.1 2-4.5 2.1-5.5.8-.9-1.2 0-2.7 2-2.8 1.5-.1 2.7.7 3.5 2Z"/><path d="M11 10.4c-.5-2.8 1-4.8 2.7-4.8 1.5 0 2.2 1.7 1.1 3.4-.8 1.3-2.1 1.8-3.8 1.4Z"/><path d="M13.6 11c2.8-.5 4.8 1 4.8 2.7 0 1.5-1.7 2.2-3.4 1.1-1.3-.8-1.8-2.1-1.4-3.8Z"/></g><circle cx="12" cy="12" r="1.5"/><path d="M12 14.5c-.2 2.5.4 4.8 2 6.5M13.5 18c1.7-.2 2.8.4 3.5 1.7-1.7.7-3.1.3-4.2-.9M10.7 17.8c-1.5-.5-2.8-.2-3.8.9 1.4 1 2.9.9 4.2 0"/></>,
  'comment-bloom': <><path d="M4 5.5h16v11H11l-5 3v-3H4z"/><circle cx="8" cy="11" r="1"/><circle cx="12" cy="11" r="1"/><circle cx="16" cy="11" r="1"/></>,
  'share-seed': <><circle cx="6" cy="12" r="2"/><circle cx="18" cy="5" r="2"/><circle cx="18" cy="19" r="2"/><path d="M8 11c3-1 5-4 8-5M8 13c3 1 5 4 8 5M12 8c-.5 2.2-.5 5.8 0 8"/></>,
  'save-leaf': <><path d="M6 3.5h12v17l-6-4-6 4z"/><path d="M9 12c.5-3 3.5-4.5 6-4-1 2.5-3.5 4.5-6 4ZM9 12c1 1.3 2 2.3 3.5 3"/></>,
  follow: <><path d="M12 20V9"/><path d="M12 13c-4.5 0-6.5-2.4-6.5-5.5C9 7.5 12 9.5 12 13ZM12 10c0-3.3 2-5.5 5.8-6-.2 3.4-2.4 5.8-5.8 6Z"/><path d="M18 18v-5m-2.5 2.5h5"/></>,
  following: <><path d="M12 20V9"/><path d="M12 13c-4.5 0-6.5-2.4-6.5-5.5C9 7.5 12 9.5 12 13ZM12 10c0-3.3 2-5.5 5.8-6-.2 3.4-2.4 5.8-5.8 6Z"/><path d="m16 17 2 2 4-4"/></>,
  followers: <><circle cx="12" cy="8" r="2.3"/><circle cx="5.5" cy="10" r="1.7"/><circle cx="18.5" cy="10" r="1.7"/><path d="M7.5 20v-1.5a4.5 4.5 0 0 1 9 0V20M2 19v-1a3.5 3.5 0 0 1 3.5-3.5M22 19v-1a3.5 3.5 0 0 0-3.5-3.5"/></>,
  mutual: <><circle cx="8" cy="8" r="2.2"/><circle cx="16" cy="8" r="2.2"/><path d="M3.5 19v-1a4.5 4.5 0 0 1 9 0v1M11.5 18a4.5 4.5 0 0 1 9 0v1"/><path d="M10 12h4m-1.5-1.5L14 12l-1.5 1.5"/></>,
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>,
  star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>,
  medal: <><path d="m8 3 4 5 4-5M8 3H5l2 8M16 3h3l-2 8M12 8a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z"/><path d="m12 11 1 2 2.2.3-1.6 1.6.4 2.2-2-1-2 1 .4-2.2-1.6-1.6 2.2-.3z"/></>,
  rosette: <><path d="m12 2.5 2.1 2 2.9-.3 1.1 2.7 2.7 1.1-.3 2.9 2 2.1-2 2.1.3 2.9-2.7 1.1-1.1 2.7-2.9-.3-2.1 2-2.1-2-2.9.3-1.1-2.7-2.7-1.1.3-2.9-2-2.1 2-2.1-.3-2.9 2.7-1.1 1.1-2.7 2.9.3z"/><path d="m12 8 1.2 2.5 2.8.4-2 2 .5 2.8-2.5-1.3-2.5 1.3.5-2.8-2-2 2.8-.4z"/></>,
  cart: <><path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.5L21 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></>,
  comment: <><path d="M4 5.5h12a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H9l-5 3z"/><path d="M9 12.5h9a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-4l-3.5 2v-2"/><path d="M7.5 8.5h5M7.5 10.5h3M13 15.5h3"/></>,
  share: <><circle cx="6" cy="12" r="2.2"/><circle cx="18" cy="5" r="2.2"/><circle cx="18" cy="19" r="2.2"/><path d="m8 10.9 7.8-4.7M8 13.1l7.8 4.7"/><path d="M12 12h2"/></>,
  download: <><path d="M12 3v12m-5-5 5 5 5-5"/><path d="M5 17v3h14v-3"/></>,
  message: <><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-4.5a9 9 0 0 1-.9-4A8.5 8.5 0 0 1 12.5 4H13a8.5 8.5 0 0 1 8 7.5Z"/><path d="M8 12h8"/></>,
  paperclip: <path d="m21.4 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49L13 2.5a4 4 0 0 1 5.66 5.66l-9.19 9.19a2 2 0 0 1-2.83-2.83l8.49-8.49"/>,
  microphone: <><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M8 22h8"/></>,
  volume: <><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></>,
  send: <><path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
  bookmark: <><path d="M4 10h16v10H4zM7 10V6h10v4M12 3v9M9.5 9.5 12 12l2.5-2.5"/><path d="M8 16h8"/></>,
  options: <><path d="M5 5h14M5 12h14M5 19h14"/><circle cx="9" cy="5" r="1.7" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="11" cy="19" r="1.7" fill="currentColor" stroke="none"/></>,
  sparkle: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 16 .9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9z"/></>,
  arrow: <><path d="M5 12h14m-6-6 6 6-6 6"/></>,
  plus: <path d="M12 5v14M5 12h14"/>,
  refresh: <><path d="M20 7v5h-5"/><path d="M4 17v-5h5"/><path d="M5.5 9a7 7 0 0 1 11.6-2L20 12M4 12l2.9 5a7 7 0 0 0 11.6-2"/></>,
  close: <><path d="m6 6 12 12M18 6 6 18"/></>,
};

export default function FeedIcon({ name, className }: { readonly name: keyof typeof paths; readonly className?: string }) {
  return <svg className={className} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

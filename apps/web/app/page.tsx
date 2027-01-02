'use client';

import { useCallback, useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import FeedIcon from './FeedIcon';
import { getFeedMediaFit } from './feed-media-fit';
import { getCloudinaryImageDeliveryUrl } from './social-media';
import FeedMediaUpload from './FeedMediaUpload';
import Picker, { type PickerOption } from './Picker';
import {
  createSocialFeedCardLinks,
  getNearestSocialFeedSnapPoint,
  getSocialCardActions,
  isSocialReaction,
  isSupportedSocialCardType,
  SOCIAL_REACTIONS,
  type SocialCardType,
  type SocialReaction,
} from '../../../domains/social-platform/src/feed/index.ts';

type FeedPost = {
  id: string;
  authorId: string;
  businessId?: string;
  cardType?: string;
  authorName: string;
  authorAvatarUrl?: string | null;
  authorKind: 'user' | 'business' | 'institution';
  authorVerified: boolean;
  format: 'text' | 'photo' | 'video' | 'audio' | 'file' | 'article';
  visibility?: 'public' | 'authorized' | 'private';
  category: string;
  title?: string;
  body: string;
  mediaUrl?: string;
  mediaAlt?: string;
  locationLabel?: string;
  landmark?: string;
  latitude?: number;
  longitude?: number;
  createdAt: string;
  mediaUrls?: readonly string[];
  price?: number;
  currency?: string;
  eventAt?: string;
  counts?: { likes: number; comments: number; saves: number; shares: number };
  viewer?: { liked: boolean; favourited: boolean; saved: boolean; following?: boolean; owns?: boolean; reaction?: SocialReaction | null };
  allowComments?: boolean;
  allowShares?: boolean;
  allowSaves?: boolean;
  isDemo?: boolean;
};

function getFeedAuthorHref(post: FeedPost): string {
  const business = post.businessId
    ? { id: post.businessId, category: post.category }
    : undefined;
  return createSocialFeedCardLinks(post.id, post.authorId, business).profileHref;
}

type FeedCategory = {
  id: string;
  name: string;
  slug: string;
  icon: string;
};
type FeedSaveCollection = { readonly id: string; readonly name: string; readonly isDefault: boolean };
function isFeedSaveCollection(value: unknown): value is FeedSaveCollection {
  if (!value || typeof value !== 'object') return false;
  const collection = value as { id?: unknown; name?: unknown; isDefault?: unknown };
  return typeof collection.id === 'string' && typeof collection.name === 'string' && typeof collection.isDefault === 'boolean';
}
type MentionSuggestion = { readonly id: string; readonly name: string };
type FeedComment = {
  readonly id: string;
  readonly userId: string;
  readonly authorName?: string;
  readonly authorUsername?: string;
  readonly authorAvatarUrl?: string | null;
  readonly authorVerified?: boolean;
  readonly content: string;
  readonly mediaUrls?: readonly string[];
  readonly createdAt: string;
  readonly updatedAt?: string;
  readonly deletedAt?: string | null;
  readonly likeCount?: number;
  readonly viewerLiked?: boolean;
  readonly viewerOwns?: boolean;
  readonly replies?: readonly FeedComment[];
  readonly parentCommentId?: string | null;
  readonly pending?: boolean;
  readonly likePending?: boolean;
  readonly actionPending?: boolean;
};
type EchoReply = { readonly comment: FeedComment; readonly replyToName?: string };
type FeedReactionSummary = {
  readonly counts: Record<SocialReaction, number>;
  readonly total: number;
  readonly people: readonly { readonly displayName: string; readonly reaction: SocialReaction }[];
};
const ECHO_EMOJIS = ['🙂', '😊', '😂', '❤️', '👍', '🙏'] as const;

function isFeedReactionSummary(value: unknown): value is FeedReactionSummary {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
  const record = value as Record<string, unknown>;
  if (typeof record.total !== 'number' || !Number.isSafeInteger(record.total) || record.total < 0
    || typeof record.counts !== 'object' || record.counts === null || Array.isArray(record.counts)
    || !Array.isArray(record.people)) return false;
  const counts = record.counts as Record<string, unknown>;
  return SOCIAL_REACTIONS.every((reaction) => typeof counts[reaction] === 'number' && Number.isSafeInteger(counts[reaction]) && counts[reaction] >= 0)
    && record.people.every((person: unknown) => {
      if (typeof person !== 'object' || person === null || Array.isArray(person)) return false;
      const item = person as Record<string, unknown>;
      return typeof item.displayName === 'string' && item.displayName.trim().length > 0 && isSocialReaction(item.reaction);
    });
}

function FeedAvatar({ src, name }: { readonly src: string | null; readonly name: string }) {
  const imageUrl = src ? getCloudinaryImageDeliveryUrl(src, 160) : null;
  return <span className="feed-avatar" aria-hidden="true">
    {imageUrl
      ? <><img className="feed-avatar-backdrop" src={imageUrl} alt="" decoding="async"/><img className="feed-avatar-main" src={imageUrl} alt="" decoding="async"/></>
      : <span className="feed-avatar-initial">{name.trim().slice(0, 1).toUpperCase() || 'B'}</span>}
  </span>;
}

function formatEchoTime(value: string): string {
  const timestamp = new Date(value).getTime();
  if (!Number.isFinite(timestamp)) return 'now';
  const elapsedMinutes = Math.max(0, Math.floor((Date.now() - timestamp) / 60_000));
  if (elapsedMinutes < 1) return 'now';
  if (elapsedMinutes < 60) return `${elapsedMinutes}m`;
  const elapsedHours = Math.floor(elapsedMinutes / 60);
  if (elapsedHours < 24) return `${elapsedHours}h`;
  const elapsedDays = Math.floor(elapsedHours / 24);
  if (elapsedDays < 7) return `${elapsedDays}d`;
  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(timestamp);
}

function FeedMedia({ post, onDoubleLike, onView, preload = false, children }: { readonly post: FeedPost; readonly onDoubleLike: () => void; readonly onView: () => void; readonly preload?: boolean; readonly children?: ReactNode }) {
  const [index, setIndex] = useState(0);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [mediaAspectRatio, setMediaAspectRatio] = useState<number | null>(null);
  const [wideViewport, setWideViewport] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const onViewRef = useRef(onView);
  useEffect(() => { onViewRef.current = onView; }, [onView]);
  const media = (post.mediaUrls?.length ? post.mediaUrls : post.mediaUrl ? [post.mediaUrl] : []).filter((item) => {
    try { return new URL(item).protocol === 'https:'; } catch { return false; }
  }).map((item) => post.format === 'photo' ? getCloudinaryImageDeliveryUrl(item, 1280) : item);
  const current = media[Math.min(index, Math.max(0, media.length - 1))];

  const updateMediaAspectRatio = (width: number, height: number) => {
    if (width <= 0 || height <= 0) return;
    const aspectRatio = width / height;
    const frame = frameRef.current;
    const bounds = frame?.getBoundingClientRect();
    if (frame && bounds && bounds.width > 0 && bounds.height > 0
      && window.matchMedia('(max-width: 1023px)').matches) {
      frame.dataset.mobileFit = getFeedMediaFit(aspectRatio, bounds.width / bounds.height);
    }
    setMediaAspectRatio(aspectRatio);
  };

  useEffect(() => {
    setMediaAspectRatio(null);
    frameRef.current?.removeAttribute('data-mobile-fit');
  }, [current]);

  useEffect(() => {
    const updateViewport = () => setWideViewport(window.matchMedia('(min-width: 768px)').matches);
    updateViewport();
    window.addEventListener('resize', updateViewport, { passive: true });
    window.addEventListener('orientationchange', updateViewport, { passive: true });
    return () => {
      window.removeEventListener('resize', updateViewport);
      window.removeEventListener('orientationchange', updateViewport);
    };
  }, []);

  useEffect(() => {
    const frame = frameRef.current;
    const content = frame?.querySelector('.feed-media-content');
    const mediaElement = content?.querySelector('img, video');
    if (!frame || !content || !mediaElement || mediaAspectRatio === null) return;

    const updateActionInset = () => {
      const { width: frameWidth, height: frameHeight } = frame.getBoundingClientRect();
      if (frameWidth > 0 && frameHeight > 0) {
        const fit = getFeedMediaFit(mediaAspectRatio, frameWidth / frameHeight);
        frame.dataset.mobileFit = fit;
      }
      const { width, height } = mediaElement.getBoundingClientRect();
      const mobileViewport = window.matchMedia('(max-width: 1023px)').matches;
      const objectFit = mobileViewport && frameWidth > 0 && frameHeight > 0
        ? getFeedMediaFit(mediaAspectRatio, frameWidth / frameHeight)
        : getComputedStyle(mediaElement).objectFit;
      const renderedWidth = objectFit === 'cover'
        ? Math.max(width, height * mediaAspectRatio)
        : Math.min(width, height * mediaAspectRatio);
      const sideInset = Math.max(0, (width - renderedWidth) / 2);
      frame.style.setProperty('--feed-media-side-inset', `${sideInset}px`);
    };

    updateActionInset();
    const observer = new ResizeObserver(updateActionInset);
    observer.observe(frame);
    observer.observe(content);
    return () => {
      observer.disconnect();
      frame.style.removeProperty('--feed-media-side-inset');
    };
  }, [mediaAspectRatio, current]);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    let viewed = false;
    const viewObserver = new IntersectionObserver((entries) => {
      if (!viewed && entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.6)) {
        viewed = true;
        onViewRef.current();
      }
    }, { threshold: [0, 0.6, 1] });
    viewObserver.observe(frame);
    if (post.format !== 'video' || !videoRef.current) {
      return () => viewObserver.disconnect();
    }
    const connection = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } };
    const dataSaver = connection.connection?.saveData || connection.connection?.effectiveType === '2g' || connection.connection?.effectiveType === 'slow-2g';
    const video = videoRef.current;
    if (dataSaver) { setPlaying(false); return; }
    if (!('IntersectionObserver' in window)) { void video.play().then(() => setPlaying(true)).catch(() => setPlaying(false)); return; }
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.6)) void video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
      else { video.pause(); setPlaying(false); }
    }, { threshold: [0, 0.6, 1] });
    observer.observe(frame);
    return () => { viewObserver.disconnect(); observer.disconnect(); video.pause(); };
  }, [post.format, current]);

  return <div
    className="feed-media-frame"
    ref={frameRef}
    data-media-ratio={mediaAspectRatio === null ? 'unknown' : mediaAspectRatio < 1 ? 'portrait' : 'landscape'}
    data-wide-portrait={wideViewport && mediaAspectRatio !== null && mediaAspectRatio < 1 ? 'true' : undefined}
    onDoubleClick={onDoubleLike}
  >
    <div className="feed-media-content" style={mediaAspectRatio ? { aspectRatio: mediaAspectRatio } : undefined}>
      {current && post.format === 'video' ? (
        <video
          ref={videoRef}
          src={current}
          muted={muted}
          playsInline
          loop
          preload="none"
          aria-label={post.mediaAlt ?? 'Feed video'}
          onLoadedMetadata={(event) => updateMediaAspectRatio(event.currentTarget.videoWidth, event.currentTarget.videoHeight)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      ) : current && post.format === 'audio' ? (
        <div className="feed-audio-card"><span>Audio post</span><audio src={current} controls preload="none" aria-label={post.title ?? 'Feed audio'} /></div>
      ) : current && post.format === 'file' ? (
        <a className="feed-file-card" href={current} target="_blank" rel="noopener noreferrer" aria-label={post.title ? `Open ${post.title}` : 'Open attached document'}>
          <span>Document attachment</span><strong>{post.title ?? 'Open document'}</strong><small>Opens in a new tab</small>
        </a>
      ) : current ? (
        <img
          className="feed-media-main"
          src={current}
          alt={post.mediaAlt ?? ''}
          loading={preload ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={preload ? 'high' : 'low'}
          onLoad={(event) => updateMediaAspectRatio(event.currentTarget.naturalWidth, event.currentTarget.naturalHeight)}
        />
      ) : (
        <div className="feed-media-text" aria-hidden="true"><FeedIcon name="sparkle"/></div>
      )}
      {post.format === 'video' && current && <div className="feed-video-controls"><button type="button" onClick={() => { const video = videoRef.current; if (!video) return; if (video.paused) void video.play().then(() => setPlaying(true)); else { video.pause(); setPlaying(false); } }} aria-label={playing ? 'Pause video' : 'Play video'}>{playing ? 'Pause' : 'Play'}</button><button type="button" onClick={() => setMuted((value) => !value)} aria-label={muted ? 'Unmute video' : 'Mute video'}>{muted ? 'Unmute' : 'Mute'}</button></div>}
      {media.length > 1 && <div className="feed-media-dots" aria-label="Post images">{media.map((item, itemIndex) => <button key={`${item}-${itemIndex}`} type="button" aria-label={`Show image ${itemIndex + 1}`} aria-current={itemIndex === index} onClick={() => setIndex(itemIndex)} />)}</div>}
      {children}
    </div>
  </div>;
}

function FeedDescription({ postId, body, expanded, onToggle }: {
  readonly postId: string;
  readonly body: string;
  readonly expanded: boolean;
  readonly onToggle: () => void;
}) {
  const measureRef = useRef<HTMLSpanElement>(null);
  const [hasMore, setHasMore] = useState(false);
  const [smallScreen, setSmallScreen] = useState(false);

  useEffect(() => {
    const element = measureRef.current;
    if (!element || expanded) return;
    const measureOverflow = () => {
      const lineHeight = Number.parseFloat(window.getComputedStyle(element).lineHeight);
      setHasMore(Number.isFinite(lineHeight) && element.scrollHeight > lineHeight + 1);
    };
    measureOverflow();
    const observer = new ResizeObserver(measureOverflow);
    observer.observe(element);
    return () => observer.disconnect();
  }, [body, expanded]);

  useEffect(() => {
    const breakpoint = window.matchMedia('(max-width: 1023px)');
    const updateScreenSize = () => setSmallScreen(breakpoint.matches);
    updateScreenSize();
    breakpoint.addEventListener('change', updateScreenSize);
    return () => breakpoint.removeEventListener('change', updateScreenSize);
  }, []);

  return (
    <div className={expanded ? 'feed-description is-expanded' : 'feed-description'} data-has-more={hasMore ? 'true' : undefined}>
      <p id={`feed-description-${postId}`} className="feed-post-body">{body}</p>
      <span className="feed-description-measure" ref={measureRef} aria-hidden="true">{body}</span>
      {hasMore && !expanded && <span className="feed-description-ellipsis" aria-hidden="true">...</span>}
      {hasMore && (!expanded || !smallScreen) && <button className="feed-more-copy" type="button" aria-expanded={expanded} aria-controls={`feed-description-${postId}`} onClick={onToggle}>{expanded ? 'Show less' : 'more'}</button>}
    </div>
  );
}

const REACTION_PRESENTATION = {
  like: { label: 'Like', icon: 'endorse' },
  love: { label: 'Love', icon: 'endorse' },
  support: { label: 'Support', icon: 'medal' },
  celebrate: { label: 'Celebrate', icon: 'sparkle' },
  insightful: { label: 'Insightful', icon: 'sparkle' },
  curious: { label: 'Curious', icon: 'search' },
} as const satisfies Record<SocialReaction, { label: string; icon: 'endorse' | 'medal' | 'sparkle' | 'search' }>;

function FeedReactionButton({ post, onReact, onShowReactions }: { readonly post: FeedPost; readonly onReact: (reaction: SocialReaction | null) => void; readonly onShowReactions: () => void }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const timerRef = useRef<number | null>(null);
  const longPressRef = useRef(false);
  const reaction = post.viewer?.reaction ?? (post.viewer?.liked ? 'like' : null);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };
  const startPress = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    clearTimer();
    longPressRef.current = false;
    timerRef.current = window.setTimeout(() => {
      longPressRef.current = true;
      setOpen(true);
    }, 450);
  };
  const finishPress = () => clearTimer();
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowDown' && event.target === triggerRef.current) {
      event.preventDefault();
      setOpen(true);
    } else if (event.key === 'Escape' && open) {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    }
  };

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: globalThis.PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);
  useEffect(() => () => clearTimer(), []);

  return (
    <div className="feed-reaction-control" ref={wrapperRef} onKeyDown={handleKeyDown}>
      <button
        ref={triggerRef}
        type="button"
        aria-pressed={reaction !== null}
        aria-label="Like post"
        data-action="like"
        aria-description={reaction
          ? `${REACTION_PRESENTATION[reaction].label} reaction selected. Hold or press ArrowDown to change it.`
          : 'Press to like. Hold or press ArrowDown to choose a reaction.'}
        data-reaction={reaction ?? 'none'}
        onPointerDown={startPress}
        onPointerUp={finishPress}
        onPointerLeave={finishPress}
        onPointerCancel={finishPress}
        onContextMenu={(event) => event.preventDefault()}
        onClick={() => {
          if (longPressRef.current) {
            longPressRef.current = false;
            return;
          }
          onReact(reaction === 'like' ? null : 'like');
        }}
      >
        <FeedIcon name="like-bloom"/>
        <span className="feed-action-label">{reaction ? REACTION_PRESENTATION[reaction].label : 'Like'}</span>
      </button>
      {(post.counts?.likes ?? 0) > 0 && <button className="feed-reaction-count" type="button" aria-label={`View ${post.counts?.likes} people who reacted`} onClick={onShowReactions}>{new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(post.counts?.likes ?? 0)}</button>}
      {open && (
        <div className="feed-reaction-picker" role="toolbar" aria-label="Choose a reaction">
          {SOCIAL_REACTIONS.map((item) => (
            <button
              type="button"
              key={item}
              aria-label={`React with ${REACTION_PRESENTATION[item].label}`}
              aria-pressed={reaction === item}
              onClick={() => {
                onReact(reaction === item ? null : item);
                setOpen(false);
                triggerRef.current?.focus();
              }}
            >
              <FeedIcon name={REACTION_PRESENTATION[item].icon}/>
              <span>{REACTION_PRESENTATION[item].label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function HomePage() {
  const [posts, setPosts] = useState<readonly FeedPost[]>([]);
  const [categories, setCategories] = useState<readonly FeedCategory[]>([]);
  const [category, setCategory] = useState('all');
  const [view, setView] = useState<'for_you' | 'following' | 'nearby' | 'trending'>('for_you');
  const [type, setType] = useState('all');
  const [source, setSource] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionMessage, setActionMessage] = useState('');
  const [location, setLocation] = useState('');
  const [latitude, setLatitude] = useState<number>();
  const [longitude, setLongitude] = useState<number>();
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [activePanel, setActivePanel] = useState<'assistant' | 'comments' | 'similar' | 'reactions' | 'report' | 'comment-report' | 'share' | 'save' | null>(null);
  const [selectedPost, setSelectedPost] = useState<FeedPost | null>(null);
  const [saveCollections, setSaveCollections] = useState<readonly FeedSaveCollection[]>([]);
  const [selectedSaveCollectionIds, setSelectedSaveCollectionIds] = useState<readonly string[]>([]);
  const [saveCollectionsLoading, setSaveCollectionsLoading] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [savePending, setSavePending] = useState(false);
  const [newSaveCollectionName, setNewSaveCollectionName] = useState('');
  const [saveCollectionCreating, setSaveCollectionCreating] = useState(false);
  const [selectedComment, setSelectedComment] = useState<FeedComment | null>(null);
  const [reactionSummary, setReactionSummary] = useState<FeedReactionSummary | null>(null);
  const [reactionLoading, setReactionLoading] = useState(false);
  const [reactionError, setReactionError] = useState('');
  const [comments, setComments] = useState<readonly FeedComment[]>([]);
  const [commentsLoading, setCommentsLoading] = useState(false);
  const [commentSort, setCommentSort] = useState<'hot' | 'fresh'>('hot');
  const [expandedEchoIds, setExpandedEchoIds] = useState<ReadonlySet<string>>(() => new Set());
  const [commentText, setCommentText] = useState('');
  const commentInputRef = useRef<HTMLTextAreaElement>(null);
  const [commentMediaUrls, setCommentMediaUrls] = useState<readonly string[]>([]);
  const [commentUploading, setCommentUploading] = useState(false);
  const [commentMentions, setCommentMentions] = useState<readonly MentionSuggestion[]>([]);
  const [mentionSuggestions, setMentionSuggestions] = useState<readonly MentionSuggestion[]>([]);
  const [mentionLoading, setMentionLoading] = useState(false);
  const [replyTo, setReplyTo] = useState<FeedComment | null>(null);
  const [replyRootId, setReplyRootId] = useState<string | null>(null);
  const [commentError, setCommentError] = useState('');
  const [commentReportError, setCommentReportError] = useState('');
  const [commentReportPending, setCommentReportPending] = useState(false);
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [commentEditText, setCommentEditText] = useState('');
  const [confirmDeleteCommentId, setConfirmDeleteCommentId] = useState<string | null>(null);
  const [similarItems, setSimilarItems] = useState<readonly FeedPost[]>([]);
  const [similarLoading, setSimilarLoading] = useState(false);
  const [similarError, setSimilarError] = useState('');
  const [reportReason, setReportReason] = useState('spam');
  const [reportNotes, setReportNotes] = useState('');
  const [retryToken, setRetryToken] = useState(0);
  const [descriptionOpen, setDescriptionOpen] = useState<string | null>(null);
  const [emojiPickerOpen, setEmojiPickerOpen] = useState(false);
  const [needsLogin, setNeedsLogin] = useState(false);
  const [followingPendingIds, setFollowingPendingIds] = useState<ReadonlySet<string>>(() => new Set());
  const [productQuantities, setProductQuantities] = useState<Record<string, number>>({});
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const feedStreamRef = useRef<HTMLDivElement>(null);
  const feedFilterRef = useRef<HTMLDetailsElement>(null);
  const loadingMoreRef = useRef(false);
  const closeFeedFilters = () => { if (feedFilterRef.current) feedFilterRef.current.open = false; };
  useEffect(() => {
    const details = feedFilterRef.current;
    if (!details) return;
    const closeOutside = (event: globalThis.PointerEvent) => {
      if (!details.contains(event.target as Node)) details.open = false;
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, []);
  useEffect(() => {
    const toggleFeedFilters = () => {
      if (feedFilterRef.current) feedFilterRef.current.open = !feedFilterRef.current.open;
    };
    window.addEventListener('bidhaalink:toggle-feed-filters', toggleFeedFilters);
    return () => window.removeEventListener('bidhaalink:toggle-feed-filters', toggleFeedFilters);
  }, []);
  useEffect(() => {
    if (!descriptionOpen) return;
    const collapseOnEmptyClick = (event: MouseEvent) => {
      if (!window.matchMedia('(max-width: 1023px)').matches) return;
      if (!(event.target instanceof Element)) return;
      if (event.target.closest('button, a, input, select, textarea, label, summary, [role="button"], [role^="menuitem"], [contenteditable="true"], .feed-post-body')) return;
      setDescriptionOpen(null);
    };
    document.addEventListener('click', collapseOnEmptyClick);
    return () => document.removeEventListener('click', collapseOnEmptyClick);
  }, [descriptionOpen]);

  useEffect(() => {
    const setFeedViewFromShell = (event: Event) => {
      const selectedView = (event as CustomEvent<unknown>).detail;
      if (selectedView !== 'for_you' && selectedView !== 'following' && selectedView !== 'trending' && selectedView !== 'nearby') return;
      if (selectedView !== 'nearby') {
        setView(selectedView);
        return;
      }
      if (typeof navigator.geolocation === 'undefined') {
        setLocation('Nairobi');
        setView('nearby');
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (position) => { setLatitude(position.coords.latitude); setLongitude(position.coords.longitude); setView('nearby'); },
        () => { setLocation('Nairobi'); setView('nearby'); },
        { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 },
      );
    };
    const setFeedCategoryFromShell = (event: Event) => {
      const selectedCategory = (event as CustomEvent<unknown>).detail;
      if (typeof selectedCategory === 'string' && (selectedCategory === 'all' || categories.some((item) => item.slug === selectedCategory))) {
        setCategory(selectedCategory);
      }
    };
    window.addEventListener('bidhaalink:feed-view', setFeedViewFromShell);
    window.addEventListener('bidhaalink:feed-category', setFeedCategoryFromShell);
    return () => {
      window.removeEventListener('bidhaalink:feed-view', setFeedViewFromShell);
      window.removeEventListener('bidhaalink:feed-category', setFeedCategoryFromShell);
    };
  }, [categories]);

  const saveFeedReturnContext = () => {
    const stream = feedStreamRef.current;
    const streamTop = stream?.scrollTop ?? 0;
    const streamRect = stream?.getBoundingClientRect();
    const snapPoints = stream && streamRect
      ? [...stream.querySelectorAll<HTMLElement>('.feed-card')].map(
          (card) => stream.scrollTop + card.getBoundingClientRect().top - streamRect.top,
        )
      : [];
    const feedScrollTop = getNearestSocialFeedSnapPoint(streamTop, snapPoints);
    window.sessionStorage.setItem('bidhaalink-feed-return', JSON.stringify({
      href: '/',
      scrollY: window.scrollY,
      feedScrollTop,
    }));
  };

  const saveAndNavigate = (href: string) => {
    saveFeedReturnContext();
    window.location.href = href;
  };

  const runPostAction = async (url: string, options: RequestInit, successMessage: string) => {
    setActionMessage('');
    try {
      const response = await fetch(url, options);
      if (response.status === 401) {
        window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname + window.location.search)}`);
        return false;
      }
      const result = await response.json().catch(() => ({})) as { error?: string };
      if (!response.ok) throw new Error(result.error ?? 'That action could not be completed.');
      setActionMessage(successMessage);
      return true;
    } catch (cause) {
      setActionMessage(cause instanceof Error ? cause.message : 'That action could not be completed.');
      return false;
    }
  };

  const updatePost = (postId: string, update: (post: FeedPost) => FeedPost) => setPosts((current) => current.map((post) => post.id === postId ? update(post) : post));
  const updateAuthorFollowing = (authorId: string, following: boolean) => setPosts((current) => current.map((post) => post.authorId === authorId && post.viewer
    ? { ...post, viewer: { ...post.viewer, following } }
    : post));
  const toggleAuthorFollowing = async (post: FeedPost) => {
    if (post.viewer?.owns || followingPendingIds.has(post.authorId)) return;
    const following = Boolean(post.viewer?.following);
    setFollowingPendingIds((current) => new Set(current).add(post.authorId));
    setActionMessage('');
    try {
      const response = await fetch(`/api/feed/follow${following ? `?followingId=${encodeURIComponent(post.authorId)}` : ''}`, {
        method: following ? 'DELETE' : 'POST',
        ...(!following ? { headers: { 'content-type': 'application/json' }, body: JSON.stringify({ followingId: post.authorId }) } : {}),
      });
      if (response.status === 401) {
        window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname + window.location.search)}`);
        return;
      }
      const result = await response.json().catch(() => ({})) as { following?: unknown; error?: string };
      if (!response.ok || result.following !== !following) throw new Error(result.error ?? 'Follow status could not be updated.');
      updateAuthorFollowing(post.authorId, result.following);
      setActionMessage(result.following ? `Following ${post.authorName}.` : `Unfollowed ${post.authorName}.`);
    } catch (cause) {
      setActionMessage(cause instanceof Error ? cause.message : 'Follow status could not be updated.');
    } finally {
      setFollowingPendingIds((current) => {
        const next = new Set(current);
        next.delete(post.authorId);
        return next;
      });
    }
  };
  const updateComment = (commentId: string, update: (comment: FeedComment) => FeedComment) => {
    const visit = (items: readonly FeedComment[]): readonly FeedComment[] => items.map((item) => item.id === commentId
      ? update(item)
      : { ...item, ...(item.replies ? { replies: visit(item.replies) } : {}) });
    setComments((current) => visit(current));
  };

  const likeComment = async (comment: FeedComment) => {
    if (comment.likePending || comment.pending) return;
    setActionMessage('');
    const previousLiked = Boolean(comment.viewerLiked);
    const previousCount = comment.likeCount ?? 0;
    const apply = (liked: boolean, count: number, likePending: boolean) => updateComment(comment.id, (item) => ({ ...item, viewerLiked: liked, likeCount: count, likePending }));
    apply(!previousLiked, Math.max(0, previousCount + (previousLiked ? -1 : 1)), true);
    try {
      const response = await fetch(`/api/feed/comments/${encodeURIComponent(comment.id)}/like`, { method: 'POST' });
      if (response.status === 401) {
        apply(previousLiked, previousCount, false);
        window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname + window.location.search)}`);
        return;
      }
      const result = await response.json().catch(() => ({})) as { liked?: boolean; count?: number; error?: string };
      if (!response.ok || typeof result.liked !== 'boolean' || typeof result.count !== 'number' || !Number.isSafeInteger(result.count) || result.count < 0) {
        apply(previousLiked, previousCount, false);
        setActionMessage(result.error ?? 'Your comment reaction could not be updated.');
        return;
      }
      apply(result.liked, result.count, false);
    } catch {
      apply(previousLiked, previousCount, false);
      setActionMessage('Your comment reaction could not be updated. Please try again.');
    }
  };

  const saveCommentEdit = async (event: FormEvent<HTMLFormElement>, comment: FeedComment) => {
    event.preventDefault();
    const content = commentEditText.trim();
    if (!content || comment.actionPending) return;
    setCommentError('');
    updateComment(comment.id, (item) => ({ ...item, content, actionPending: true }));
    try {
      const response = await fetch(`/api/feed/comments/${encodeURIComponent(comment.id)}`, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ content }),
      });
      if (response.status === 401) {
        updateComment(comment.id, (item) => ({ ...item, content: comment.content, actionPending: false }));
        window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname + window.location.search)}`);
        return;
      }
      const result = await response.json().catch(() => ({})) as { comment?: { content?: unknown; updatedAt?: unknown }; error?: string };
      const updatedContent = result.comment?.content;
      const updatedAt = result.comment?.updatedAt;
      if (!response.ok || typeof updatedContent !== 'string' || typeof updatedAt !== 'string') {
        throw new Error(result.error ?? 'Comment could not be updated.');
      }
      updateComment(comment.id, (item) => ({ ...item, content: updatedContent, updatedAt, actionPending: false }));
      setEditingCommentId(null);
      setCommentEditText('');
    } catch (cause) {
      updateComment(comment.id, (item) => ({ ...item, content: comment.content, actionPending: false }));
      setCommentError(cause instanceof Error ? cause.message : 'Comment could not be updated. Please try again.');
    }
  };

  const deleteComment = async (comment: FeedComment) => {
    if (comment.actionPending) return;
    setCommentError('');
    setConfirmDeleteCommentId(null);
    setEditingCommentId(null);
    const deletedAt = new Date().toISOString();
    updateComment(comment.id, (item) => ({ ...item, content: '', deletedAt, viewerOwns: false, viewerLiked: false, likeCount: 0, actionPending: true }));
    try {
      const response = await fetch(`/api/feed/comments/${encodeURIComponent(comment.id)}`, { method: 'DELETE' });
      if (response.status === 401) {
        updateComment(comment.id, () => ({ ...comment, actionPending: false }));
        window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname + window.location.search)}`);
        return;
      }
      const result = await response.json().catch(() => ({})) as { deleted?: unknown; deletedAt?: unknown; error?: string };
      const confirmedDeletedAt = result.deletedAt;
      if (!response.ok || result.deleted !== true || typeof confirmedDeletedAt !== 'string') {
        throw new Error(result.error ?? 'Comment could not be deleted.');
      }
      updateComment(comment.id, (item) => ({ ...item, deletedAt: confirmedDeletedAt, actionPending: false }));
    } catch (cause) {
      updateComment(comment.id, () => ({ ...comment, actionPending: false }));
      setCommentError(cause instanceof Error ? cause.message : 'Comment could not be deleted. Please try again.');
    }
  };

  const setPostReaction = async (post: FeedPost, reaction: SocialReaction | null) => {
    const previousReaction = post.viewer?.reaction ?? (post.viewer?.liked ? 'like' : null);
    const apply = (nextReaction: SocialReaction | null, count?: number) => updatePost(post.id, (item) => ({
      ...item,
      viewer: {
        liked: nextReaction === 'like',
        reaction: nextReaction,
        favourited: Boolean(item.viewer?.favourited),
        saved: Boolean(item.viewer?.saved),
        following: Boolean(item.viewer?.following),
        owns: Boolean(item.viewer?.owns),
      },
      counts: {
        likes: count ?? Math.max(0, (item.counts?.likes ?? 0) + (nextReaction === previousReaction ? 0 : nextReaction === null ? -1 : previousReaction === null ? 1 : 0)),
        comments: item.counts?.comments ?? 0,
        saves: item.counts?.saves ?? 0,
        shares: item.counts?.shares ?? 0,
      },
    }));
    apply(reaction);
    try {
      const response = await fetch(`/api/feed/posts/${encodeURIComponent(post.id)}/reaction`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ reaction }),
      });
      if (response.status === 401) {
        apply(previousReaction);
        window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`);
        return;
      }
      const result = await response.json().catch(() => ({})) as { reaction?: SocialReaction | null; count?: number; error?: string };
      if (!response.ok || result.reaction === undefined || (result.reaction !== null && !SOCIAL_REACTIONS.includes(result.reaction)) || typeof result.count !== 'number') {
        apply(previousReaction);
        setActionMessage(result.error ?? 'Your reaction could not be recorded.');
        return;
      }
      apply(result.reaction, result.count);
    } catch {
      apply(previousReaction);
      setActionMessage('Your reaction could not be recorded. Please try again.');
    }
  };

  const likePost = (post: FeedPost) => {
    const reaction = post.viewer?.reaction ?? (post.viewer?.liked ? 'like' : null);
    return setPostReaction(post, reaction === 'like' ? null : 'like');
  };

  const favouritePost = async (post: FeedPost) => {
    const wasFavourited = Boolean(post.viewer?.favourited);
    const restoreFavourite = () => updatePost(post.id, (item) => ({ ...item, viewer: { liked: Boolean(item.viewer?.liked), favourited: wasFavourited, saved: Boolean(item.viewer?.saved), following: Boolean(item.viewer?.following), owns: Boolean(item.viewer?.owns) } }));
    updatePost(post.id, (item) => ({ ...item, viewer: { liked: Boolean(item.viewer?.liked), favourited: !wasFavourited, saved: Boolean(item.viewer?.saved), following: Boolean(item.viewer?.following), owns: Boolean(item.viewer?.owns) } }));
    try {
      const response = await fetch(`/api/feed/posts/${encodeURIComponent(post.id)}/favourite`, { method: 'POST' });
      if (response.status === 401) { restoreFavourite(); window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`); return; }
      const result = await response.json().catch(() => ({})) as { favourited?: boolean; error?: string };
      if (!response.ok || typeof result.favourited !== 'boolean') { restoreFavourite(); setActionMessage(result.error ?? 'This post could not be added to your favourites.'); }
      else if (result.favourited !== !wasFavourited) updatePost(post.id, (item) => ({ ...item, viewer: { liked: Boolean(item.viewer?.liked), favourited: result.favourited === true, saved: Boolean(item.viewer?.saved), following: Boolean(item.viewer?.following), owns: Boolean(item.viewer?.owns) } }));
    } catch {
      restoreFavourite();
      setActionMessage('Your favourites could not be updated. Please try again.');
    }
  };

  const openSavePicker = async (post: FeedPost) => {
    setSelectedPost(post);
    setActivePanel('save');
    setSaveCollections([]);
    setSelectedSaveCollectionIds([]);
    setSaveCollectionsLoading(true);
    setSaveError('');
    try {
      const response = await fetch(`/api/feed/posts/${encodeURIComponent(post.id)}/save`, { cache: 'no-store' });
      if (response.status === 401) {
        window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`);
        return;
      }
      const result = await response.json() as { collections?: unknown; collectionIds?: unknown; error?: string };
      if (!response.ok || !Array.isArray(result.collections) || !result.collections.every(isFeedSaveCollection) || !Array.isArray(result.collectionIds) || !result.collectionIds.every((id) => typeof id === 'string')) {
        throw new Error(result.error ?? 'Saved collections could not be loaded.');
      }
      const collections = result.collections;
      const allCollection = collections.find(({ name, isDefault }) => isDefault && name === 'All');
      if (!allCollection) throw new Error('The default saved collection is unavailable.');
      setSaveCollections(collections);
      const availableIds = new Set(collections.map(({ id }) => id));
      setSelectedSaveCollectionIds([...new Set([allCollection.id, ...result.collectionIds.filter((id) => availableIds.has(id))])]);
    } catch (cause) {
      setSaveError(cause instanceof Error ? cause.message : 'Saved collections could not be loaded. Please retry.');
    } finally {
      setSaveCollectionsLoading(false);
    }
  };

  const createSaveCollection = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = newSaveCollectionName.trim();
    if (!name || saveCollectionCreating) return;
    setSaveError('');
    setSaveCollectionCreating(true);
    try {
      const response = await fetch('/api/feed/save-collections', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name }),
      });
      if (response.status === 401) {
        window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`);
        return;
      }
      const result = await response.json() as { collection?: unknown; error?: string };
      if (!response.ok || !isFeedSaveCollection(result.collection)) throw new Error(result.error ?? 'Collection could not be created.');
      const collection = result.collection;
      setSaveCollections((current) => [...current.filter((item) => item.id !== collection.id), collection]);
      setSelectedSaveCollectionIds((current) => [...new Set([...current, collection.id])]);
      setNewSaveCollectionName('');
    } catch (cause) {
      setSaveError(cause instanceof Error ? cause.message : 'Collection could not be created. Please retry.');
    } finally {
      setSaveCollectionCreating(false);
    }
  };

  const savePost = async (post: FeedPost, collectionIds: readonly string[]) => {
    if (savePending) return;
    const wasSaved = Boolean(post.viewer?.saved);
    setSaveError('');
    setSavePending(true);
    try {
      const response = await fetch(`/api/feed/posts/${encodeURIComponent(post.id)}/save`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ collectionIds }),
      });
      if (response.status === 401) {
        window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`);
        return;
      }
      const result = await response.json() as { saved?: unknown; error?: string };
      if (!response.ok || result.saved !== true) throw new Error(result.error ?? 'This post could not be saved.');
      updatePost(post.id, (item) => ({
        ...item,
        viewer: { liked: Boolean(item.viewer?.liked), favourited: Boolean(item.viewer?.favourited), saved: true, following: Boolean(item.viewer?.following), owns: Boolean(item.viewer?.owns), reaction: item.viewer?.reaction ?? null },
        counts: { likes: item.counts?.likes ?? 0, comments: item.counts?.comments ?? 0, saves: (item.counts?.saves ?? 0) + (wasSaved ? 0 : 1), shares: item.counts?.shares ?? 0 },
      }));
      setActionMessage(wasSaved ? 'Saved collections updated.' : 'Post saved to your collections.');
      setActivePanel(null);
    } catch (cause) {
      setSaveError(cause instanceof Error ? cause.message : 'This post could not be saved. Please retry.');
    } finally {
      setSavePending(false);
    }
  };

  const removePostFromSaved = async (post: FeedPost) => {
    if (savePending) return;
    setSaveError('');
    setSavePending(true);
    try {
      const response = await fetch(`/api/feed/posts/${encodeURIComponent(post.id)}/save`, { method: 'DELETE' });
      if (response.status === 401) {
        window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`);
        return;
      }
      const result = await response.json() as { saved?: unknown; error?: string };
      if (!response.ok || result.saved !== false) throw new Error(result.error ?? 'This post could not be removed from saved posts.');
      updatePost(post.id, (item) => ({
        ...item,
        viewer: { liked: Boolean(item.viewer?.liked), favourited: Boolean(item.viewer?.favourited), saved: false, following: Boolean(item.viewer?.following), owns: Boolean(item.viewer?.owns), reaction: item.viewer?.reaction ?? null },
        counts: { likes: item.counts?.likes ?? 0, comments: item.counts?.comments ?? 0, saves: Math.max(0, (item.counts?.saves ?? 0) - 1), shares: item.counts?.shares ?? 0 },
      }));
      setActionMessage('Post removed from saved posts.');
      setActivePanel(null);
    } catch (cause) {
      setSaveError(cause instanceof Error ? cause.message : 'This post could not be removed. Please retry.');
    } finally {
      setSavePending(false);
    }
  };

  const sharePost = async (post: FeedPost) => {
    setSelectedPost(post);
    setActivePanel('share');
  };

  const deletePost = async (post: FeedPost) => {
    if (!post.viewer?.owns || !window.confirm('Delete this post from your feed?')) return;
    const removed = await runPostAction(`/api/feed/posts/${encodeURIComponent(post.id)}`, { method: 'DELETE' }, 'Post deleted.');
    if (removed) setPosts((current) => current.filter((item) => item.id !== post.id));
  };

  const hidePostFromPublic = async (post: FeedPost) => {
    if (!post.viewer?.owns) return;
    const hidden = await runPostAction(`/api/feed/posts/${encodeURIComponent(post.id)}`, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ visibility: 'private' }),
    }, 'Post hidden from your public profile.');
    if (hidden) setPosts((current) => current.filter((item) => item.id !== post.id));
  };

  const recordShare = async (post: FeedPost, channel: 'feed' | 'copy_link' | 'whatsapp' | 'sms' | 'email' | 'external' | 'facebook' | 'twitter') => {
    const href = `${window.location.origin}/feed/${encodeURIComponent(post.id)}`;
    const externalUrl = channel === 'facebook'
      ? `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(href)}`
      : channel === 'twitter'
        ? `https://twitter.com/intent/tweet?url=${encodeURIComponent(href)}&text=${encodeURIComponent(post.title ?? post.body)}`
        : channel === 'whatsapp'
          ? `https://wa.me/?text=${encodeURIComponent(`${post.title ?? post.authorName} ${href}`)}`
          : null;
    const shareWindow = externalUrl ? window.open('about:blank', '_blank') : null;
    if (externalUrl && !shareWindow) {
      setActionMessage('Your browser blocked the share window. Allow pop-ups or copy the post link instead.');
      return;
    }
    if (shareWindow) shareWindow.opener = null;
    const shared = await runPostAction(`/api/feed/posts/${encodeURIComponent(post.id)}/share`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ channel }),
    }, channel === 'feed' ? 'Reposted to your feed.' : channel === 'copy_link' ? 'Post link copied.' : 'Post shared.');
    if (!shared) { shareWindow?.close(); return; }
    updatePost(post.id, (item) => ({ ...item, counts: { likes: item.counts?.likes ?? 0, comments: item.counts?.comments ?? 0, saves: item.counts?.saves ?? 0, shares: (item.counts?.shares ?? 0) + 1 } }));
    if (channel === 'feed') {
      setActivePanel(null);
    } else if (channel === 'copy_link') {
      try {
        if (!navigator.clipboard?.writeText) throw new Error('Clipboard access is unavailable.');
        await navigator.clipboard.writeText(href);
      } catch {
        setActionMessage('The link could not be copied. Copy it from your browser address bar.');
      }
    } else if (externalUrl && shareWindow) {
      shareWindow.location.href = externalUrl;
    } else if (channel === 'sms') {
      window.location.href = `sms:?body=${encodeURIComponent(`${post.title ?? post.authorName} ${href}`)}`;
    } else if (channel === 'email') {
      window.location.href = `mailto:?subject=${encodeURIComponent(post.title ?? `Post from ${post.authorName}`)}&body=${encodeURIComponent(`${post.body}\n\n${href}`)}`;
    } else if (navigator.share) {
      try {
        await navigator.share({ title: post.title ?? post.authorName, text: post.body, url: href });
      } catch (cause) {
        if (!(cause instanceof DOMException && cause.name === 'AbortError')) {
          setActionMessage('The share sheet could not be opened. You can still copy the post link.');
        }
      }
    }
    if (window.matchMedia('(max-width: 1023px)').matches) setActivePanel(null);
  };

  const downloadPostMedia = async (post: FeedPost) => {
    const source = post.mediaUrl ?? post.mediaUrls?.[0];
    if (!source) {
      setActionMessage('This post has no downloadable media.');
      return;
    }
    const maxBytes = 50 * 1024 * 1024;
    try {
      const mediaUrl = new URL(source, window.location.origin);
      const localMedia = mediaUrl.origin === window.location.origin;
      if (!localMedia && (mediaUrl.protocol !== 'https:' || mediaUrl.hostname !== 'res.cloudinary.com')) {
        throw new Error('Only trusted BidhaaLink media can be downloaded.');
      }
      const response = await fetch(mediaUrl, { credentials: 'omit', mode: 'cors', redirect: 'error' });
      if (!response.ok) throw new Error('The media could not be downloaded.');
      const contentLength = Number(response.headers.get('content-length'));
      if (Number.isFinite(contentLength) && contentLength > maxBytes) throw new Error('This file is too large to download from the feed.');
      const blob = await response.blob();
      if (blob.size > maxBytes) throw new Error('This file is too large to download from the feed.');
      const mediaType = blob.type.toLowerCase();
      const extension = /\.(jpe?g|png|webp|gif|mp4|webm|mov)$/i.exec(mediaUrl.pathname)?.[1]
        ?? (mediaType.includes('jpeg') ? 'jpg' : mediaType.split('/')[1]?.replace(/[^a-z0-9]/g, '') || 'bin');
      const safeId = post.id.replace(/[^a-zA-Z0-9_-]/g, '-');
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = `bidhaalink-${safeId}.${extension}`;
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
      setActionMessage('Media download started.');
    } catch (cause) {
      setActionMessage(cause instanceof Error && cause.message !== 'Failed to fetch'
        ? cause.message
        : 'The media could not be downloaded. Check your connection and try again.');
    }
  };

  const hidePost = async (post: FeedPost) => {
    const hidden = await runPostAction('/api/feed/not-interested', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ postId: post.id }) }, 'We’ll show you fewer posts like this.');
    if (hidden) setPosts((current) => current.filter((item) => item.id !== post.id));
  };

  const moderateAuthor = async (post: FeedPost, action: 'block' | 'mute') => {
    const endpoint = action === 'block' ? '/api/feed/block' : '/api/feed/mute';
    const field = action === 'block' ? 'blockedId' : 'mutedId';
    const changed = await runPostAction(endpoint, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ [field]: post.authorId }) }, action === 'block' ? 'This account is blocked.' : 'This account is muted.');
    if (changed) setPosts((current) => current.filter((item) => item.authorId !== post.authorId));
  };

  const submitReport = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedPost) return;
    const reported = await runPostAction('/api/feed/report', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ postId: selectedPost.id, userId: selectedPost.authorId, reason: reportReason, notes: reportNotes.trim() || undefined, anonymous: false }) }, 'Report sent to the moderation team.');
    if (reported) { setActivePanel(null); setSelectedComment(null); setReportNotes(''); }
  };

  const submitCommentReport = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedComment || commentReportPending) return;
    setCommentReportError('');
    setCommentReportPending(true);
    try {
      const response = await fetch('/api/feed/report', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ commentId: selectedComment.id, reason: reportReason, notes: reportNotes.trim() || undefined, anonymous: false }),
      });
      if (response.status === 401) {
        window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname + window.location.search)}`);
        return;
      }
      const result = await response.json().catch(() => ({})) as { error?: string };
      if (!response.ok) throw new Error(result.error ?? 'Comment report could not be sent.');
      setActivePanel(null);
      setSelectedComment(null);
      setReportNotes('');
      setActionMessage('Report sent to the moderation team.');
    } catch (cause) {
      setCommentReportError(cause instanceof Error ? cause.message : 'Comment report could not be sent. Please try again.');
    } finally {
      setCommentReportPending(false);
    }
  };

  const showComments = async (post: FeedPost) => {
    setSelectedPost(post); setSelectedComment(null); setActivePanel('comments'); setCommentError(''); setReplyTo(null); setReplyRootId(null); setCommentSort('hot'); setExpandedEchoIds(new Set()); setCommentText(''); setCommentMediaUrls([]); setCommentMentions([]); setMentionSuggestions([]); setEmojiPickerOpen(false); setComments([]); setCommentsLoading(true);
    try {
      const response = await fetch(`/api/feed/posts/${encodeURIComponent(post.id)}/comment`, { cache: 'no-store' });
      const result = await response.json() as { comments?: typeof comments; error?: string };
      if (!response.ok) throw new Error(result.error ?? 'Comments could not be loaded.');
      setComments(result.comments ?? []);
    } catch (cause) { setCommentError(cause instanceof Error ? cause.message : 'Comments could not be loaded.'); }
    finally { setCommentsLoading(false); }
  };

  const showReactions = async (post: FeedPost) => {
    setSelectedPost(post);
    setActivePanel('reactions');
    setReactionSummary(null);
    setReactionError('');
    setReactionLoading(true);
    try {
      const response = await fetch(`/api/feed/posts/${encodeURIComponent(post.id)}/reactions`);
      const result: unknown = await response.json();
      if (!response.ok) {
        const message = typeof result === 'object' && result !== null && 'error' in result && typeof result.error === 'string'
          ? result.error
          : 'Reactions could not be loaded.';
        throw new Error(message);
      }
      if (!isFeedReactionSummary(result)) throw new Error('Reaction data could not be displayed. Please retry.');
      setReactionSummary(result);
    } catch (cause) {
      setReactionError(cause instanceof Error ? cause.message : 'Reactions could not be loaded.');
    } finally {
      setReactionLoading(false);
    }
  };

  const showSimilarProducts = async (post: FeedPost) => {
    setSelectedPost(post); setActivePanel('similar'); setSimilarItems([]); setSimilarError(''); setSimilarLoading(true);
    try {
      const response = await fetch(`/api/recommendations/similar/product/${encodeURIComponent(post.id)}`, { cache: 'no-store' });
      const result = await response.json() as { recommendations?: FeedPost[]; error?: string };
      if (!response.ok) throw new Error(result.error ?? 'Similar products could not be loaded.');
      setSimilarItems(result.recommendations ?? []);
    } catch (cause) { setSimilarError(cause instanceof Error ? cause.message : 'Similar products could not be loaded.'); }
    finally { setSimilarLoading(false); }
  };

  const sendComment = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedPost || (!commentText.trim() && commentMediaUrls.length === 0) || commentUploading) return;
    const content = commentText.trim();
    const mediaUrls = commentMediaUrls;
    const mentionedUserIds = commentMentions.map((mention) => mention.id);
    const targetPost = selectedPost;
    const targetComment = replyTo;
    const targetRootId = targetComment ? replyRootId ?? targetComment.parentCommentId ?? targetComment.id : null;
    const pendingId = `pending-${crypto.randomUUID()}`;
    const pendingComment: FeedComment = { id: pendingId, userId: 'current-user', authorName: 'You', content, mediaUrls, createdAt: new Date().toISOString(), ...(targetRootId ? { parentCommentId: targetRootId } : {}), likeCount: 0, viewerLiked: false, viewerOwns: true, pending: true };
    const appendReply = (items: readonly FeedComment[], parentId: string): readonly FeedComment[] => items.map((item) => item.id === parentId
      ? { ...item, replies: [...(item.replies ?? []), pendingComment] }
      : { ...item, ...(item.replies ? { replies: appendReply(item.replies, parentId) } : {}) });
    const removePending = (items: readonly FeedComment[]): readonly FeedComment[] => items.flatMap((item) => item.id === pendingId ? [] : [{ ...item, ...(item.replies ? { replies: removePending(item.replies) } : {}) }]);
    const settlePending = (items: readonly FeedComment[], saved: FeedComment): readonly FeedComment[] => items.map((item) => item.id === pendingId ? saved : { ...item, ...(item.replies ? { replies: settlePending(item.replies, saved) } : {}) });
    setCommentText('');
    setEmojiPickerOpen(false);
    setCommentError('');
    setComments((current) => targetRootId ? appendReply(current, targetRootId) : [...current, pendingComment]);
    if (targetRootId) setExpandedEchoIds((current) => new Set([...current, targetRootId]));
    updatePost(targetPost.id, (post) => ({ ...post, counts: { likes: post.counts?.likes ?? 0, comments: (post.counts?.comments ?? 0) + 1, saves: post.counts?.saves ?? 0, shares: post.counts?.shares ?? 0 } }));
    try {
      const response = await fetch(`/api/feed/posts/${encodeURIComponent(targetPost.id)}/comment`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ content, mediaUrls, mentions: mentionedUserIds, ...(targetRootId ? { parentCommentId: targetRootId } : {}) }) });
      if (response.status === 401) {
        setComments((current) => removePending(current));
        updatePost(targetPost.id, (post) => ({ ...post, counts: { likes: post.counts?.likes ?? 0, comments: Math.max(0, (post.counts?.comments ?? 0) - 1), saves: post.counts?.saves ?? 0, shares: post.counts?.shares ?? 0 } }));
        window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`);
        return;
      }
      const result = await response.json() as { comment?: { id: string; userId: string; authorName?: string; authorUsername?: string; authorAvatarUrl?: string | null; parentCommentId?: string | null; content: string; mediaUrls?: readonly string[]; createdAt: string }; error?: string };
      if (!response.ok || !result.comment) throw new Error(result.error ?? 'Your comment could not be posted.');
      const savedComment: FeedComment = { ...result.comment, authorName: result.comment.authorName ?? 'You', mediaUrls: result.comment.mediaUrls ?? mediaUrls, likeCount: 0, viewerLiked: false, viewerOwns: true };
      setComments((current) => settlePending(current, savedComment));
      setReplyTo(null); setCommentMediaUrls([]); setCommentMentions([]);
    } catch (cause) {
      setComments((current) => removePending(current));
      updatePost(targetPost.id, (post) => ({ ...post, counts: { likes: post.counts?.likes ?? 0, comments: Math.max(0, (post.counts?.comments ?? 0) - 1), saves: post.counts?.saves ?? 0, shares: post.counts?.shares ?? 0 } }));
      setCommentText(content);
      setCommentError(cause instanceof Error ? cause.message : 'Your comment could not be posted.');
    }
  };

  const beginEchoReply = (comment: FeedComment, rootId: string) => {
    const isReplyToReply = comment.id !== rootId;
    const mention = isReplyToReply && comment.authorUsername
      ? { id: comment.userId, name: comment.authorUsername }
      : null;
    setReplyTo(comment);
    setReplyRootId(rootId);
    setCommentText(mention ? `@${mention.name} ` : '');
    setCommentMentions(mention ? [mention] : []);
    setExpandedEchoIds((current) => new Set([...current, rootId]));
  };

  const selectCommentMention = (mention: MentionSuggestion) => {
    const tokenStart = commentText.lastIndexOf('@');
    if (tokenStart < 0 || (tokenStart > 0 && !/\s/u.test(commentText[tokenStart - 1] ?? ''))) return;
    setCommentText(`${commentText.slice(0, tokenStart)}@${mention.name} `);
    setCommentMentions((current) => current.some((item) => item.id === mention.id) ? current : [...current, mention].slice(0, 10));
    setMentionSuggestions([]);
  };

  const startChat = async (post: FeedPost) => {
    const response = await fetch('/api/feed/dm/start', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ postId: post.id }) });
    if (response.status === 401) { saveFeedReturnContext(); window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`); return; }
    const result = await response.json() as { conversation?: { threadId: string }; error?: string };
    if (!response.ok || !result.conversation) { setActionMessage(result.error ?? 'This business could not be reached right now.'); return; }
    saveFeedReturnContext();
    window.location.assign(`/inbox?threadId=${encodeURIComponent(result.conversation.threadId)}`);
  };

  const addToCart = async (post: FeedPost) => {
    const quantity = productQuantities[post.id] ?? 1;
    const response = await fetch('/api/feed/cart/add', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ itemId: post.id, quantity }) });
    if (response.status === 401) { window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`); return; }
    const result = await response.json() as { error?: string };
    setActionMessage(response.ok ? 'Added to your cart.' : result.error ?? 'This item could not be added to your cart.');
  };

  const cardActions = (post: FeedPost): readonly string[] => {
    const normalized = post.cardType?.replaceAll('_', '-') ?? 'user-post';
    return isSupportedSocialCardType(normalized)
      ? getSocialCardActions(normalized as SocialCardType)
      : getSocialCardActions('user-post');
  };

  const typeOptions: readonly PickerOption[] = [
    { value: 'all', label: 'All content' }, { value: 'user-post', label: 'Posts' },
    { value: 'product', label: 'Products' }, { value: 'service', label: 'Services' },
    { value: 'job', label: 'Jobs' }, { value: 'event', label: 'Events' }, { value: 'article', label: 'Articles' },
  ];
  const sourceOptions: readonly PickerOption[] = [
    { value: 'all', label: 'Everyone' }, { value: 'users', label: 'People' },
    { value: 'businesses', label: 'Businesses' }, { value: 'verified', label: 'Verified' },
  ];
  const locationOptions: readonly PickerOption[] = [
    { value: '', label: 'All locations' },
    ...Array.from(new Set([...posts.flatMap((post) => [post.locationLabel, post.landmark]), location]
      .filter((value): value is string => typeof value === 'string' && Boolean(value.trim()))))
      .sort((left, right) => left.localeCompare(right))
      .map((value) => ({ value, label: value })),
  ];
  const selectedContentLabel = typeOptions.find((option) => option.value === type)?.label ?? 'All content';
  const selectedSourceLabel = sourceOptions.find((option) => option.value === source)?.label ?? 'Everyone';
  const selectedLocationLabel = locationOptions.find((option) => option.value === location)?.label ?? 'All locations';

  const loadMore = useCallback(async () => {
    if (!nextCursor || loading || loadingMoreRef.current) return;
    loadingMoreRef.current = true; setLoadingMore(true);
    try {
      const params = new URLSearchParams({ limit: '10', view, cursor: nextCursor });
      if (category !== 'all') params.set('category', category);
      if (type !== 'all') params.set('type', type);
      if (source !== 'all') params.set('source', source);
      if (location.trim()) params.set('location', location.trim());
      if (latitude !== undefined) params.set('lat', String(latitude));
      if (longitude !== undefined) params.set('lng', String(longitude));
      if (minPrice) params.set('minPrice', minPrice);
      if (maxPrice) params.set('maxPrice', maxPrice);
      const response = await fetch(`/api/feed?${params.toString()}`);
      const payload = await response.json() as { posts?: FeedPost[]; nextCursor?: string | null; error?: string };
      if (!response.ok) throw new Error(payload.error ?? 'More posts could not be loaded.');
      setPosts((current) => [...current, ...(payload.posts ?? []).filter((post) => !current.some((item) => item.id === post.id))]);
      setNextCursor(payload.nextCursor ?? null);
    } catch (cause) { setActionMessage(cause instanceof Error ? cause.message : 'More posts could not be loaded.'); }
    finally { loadingMoreRef.current = false; setLoadingMore(false); }
  }, [category, loading, latitude, location, longitude, maxPrice, minPrice, nextCursor, source, type, view]);

  useEffect(() => {
    const target = loadMoreRef.current;
    if (!target || !nextCursor || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => { if (entries.some((entry) => entry.isIntersecting)) void loadMore(); }, { rootMargin: '500px 0px' });
    observer.observe(target);
    return () => observer.disconnect();
  }, [loadMore, nextCursor]);

  const formatPostTime = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return 'Recently';
    return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(date);
  };

  useEffect(() => {
    let active = true;
    fetch('/api/registry/categories')
      .then(async (response) => {
        if (!response.ok) throw new Error('Unable to load feed categories');
        return response.json();
      })
      .then((payload) => {
        if (active) setCategories(payload.categories ?? []);
      })
      .catch(() => {
        if (active) setCategories([]);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    const params = new URLSearchParams({ limit: '10' });
    params.set('view', view);
    if (category !== 'all') params.set('category', category);
    if (type !== 'all') params.set('type', type);
    if (source !== 'all') params.set('source', source);
    if (location.trim()) params.set('location', location.trim());
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);
    fetch(`/api/feed?${params.toString()}`)
      .then(async (response) => {
        if (!response.ok) throw new Error((await response.json()).error ?? 'Unable to load the feed');
        return response.json() as Promise<{ posts?: FeedPost[]; nextCursor?: string | null; requiresLogin?: boolean }>;
      })
      .then((payload) => {
        if (active) { setPosts(payload.posts ?? []); setNextCursor(payload.nextCursor ?? null); setNeedsLogin(Boolean(payload.requiresLogin)); }
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : 'Unable to load the feed');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [category, view, type, source, location, latitude, longitude, minPrice, maxPrice, retryToken]);

  useEffect(() => {
    if (loading || posts.length === 0) return;
    const rawContext = window.sessionStorage.getItem('bidhaalink-feed-return');
    if (!rawContext) return;
    try {
      const context = JSON.parse(rawContext) as { scrollY?: unknown; feedScrollTop?: unknown };
      const { scrollY, feedScrollTop } = context;
      if (typeof scrollY !== 'number' || !Number.isFinite(scrollY) || scrollY < 0
        || typeof feedScrollTop !== 'number' || !Number.isFinite(feedScrollTop) || feedScrollTop < 0) {
        window.sessionStorage.removeItem('bidhaalink-feed-return');
        return;
      }
      const frame = window.requestAnimationFrame(() => {
        window.scrollTo(0, scrollY);
        if (feedStreamRef.current) feedStreamRef.current.scrollTop = feedScrollTop;
        window.sessionStorage.removeItem('bidhaalink-feed-return');
      });
      return () => window.cancelAnimationFrame(frame);
    } catch {
      window.sessionStorage.removeItem('bidhaalink-feed-return');
    }
  }, [loading, posts.length]);

  useEffect(() => {
    const match = commentText.match(/(?:^|\s)@([^\s@]{1,60})$/u);
    const searchTerm = match?.[1];
    if (activePanel !== 'comments' || !searchTerm) {
      setMentionSuggestions([]);
      setMentionLoading(false);
      return;
    }
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setMentionLoading(true);
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(searchTerm)}`, { cache: 'no-store', signal: controller.signal });
        const payload: unknown = await response.json();
        if (!response.ok || typeof payload !== 'object' || payload === null || !('results' in payload)
          || typeof payload.results !== 'object' || payload.results === null || !('people' in payload.results) || !Array.isArray(payload.results.people)) {
          setMentionSuggestions([]);
          return;
        }
        const suggestions: MentionSuggestion[] = payload.results.people.flatMap((person: unknown): MentionSuggestion[] => {
          if (typeof person !== 'object' || person === null || !('id' in person) || typeof person.id !== 'string'
            || !('name' in person) || typeof person.name !== 'string' || !person.name.trim()) return [];
          return [{ id: person.id, name: person.name.trim() }];
        }).filter((person) => !commentMentions.some((mention) => mention.id === person.id)).slice(0, 5);
        setMentionSuggestions(suggestions);
      } catch (cause) {
        if (!(cause instanceof DOMException && cause.name === 'AbortError')) setMentionSuggestions([]);
      } finally {
        if (!controller.signal.aborted) setMentionLoading(false);
      }
    }, 250);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [activePanel, commentMentions, commentText]);

  const flattenEchoReplies = (root: FeedComment): readonly EchoReply[] => {
    const flattened: EchoReply[] = [];
    const visit = (parent: FeedComment, depth: number) => {
      for (const reply of parent.replies ?? []) {
        flattened.push({
          comment: reply,
          ...(depth > 0 ? { replyToName: parent.authorUsername ?? parent.authorName } : {}),
        });
        visit(reply, depth + 1);
      }
    };
    visit(root, 0);
    return flattened;
  };

  const renderEchoPod = (comment: FeedComment, rootId: string, replyToName?: string) => {
    const imageUrls = (comment.mediaUrls ?? []).filter((url) => /\.(?:gif|jpe?g|png|webp)$/iu.test(url.split('?')[0] ?? ''));
    return (
      <article
        key={comment.id}
        id={`echo-${comment.id}`}
        className={replyToName === undefined && comment.id === rootId ? 'feed-comment-node echo-comment-pod' : 'feed-comment-node echo-reply-pod'}
        data-depth={comment.id === rootId ? 0 : 1}
      >
        <header className="echo-comment-heading">
          <FeedAvatar src={comment.authorAvatarUrl ?? null} name={comment.authorName ?? 'BidhaaLink member'}/>
          <div className="echo-comment-byline">
            <strong>{comment.authorUsername ? `@${comment.authorUsername}` : comment.authorName ?? 'BidhaaLink member'}</strong>
            {comment.authorVerified && <span className="echo-verified-badge">Verified</span>}
            <time dateTime={comment.createdAt} title={formatPostTime(comment.createdAt)}>{comment.pending ? 'Sending…' : formatEchoTime(comment.createdAt)}</time>
          </div>
        </header>
        {editingCommentId === comment.id ? (
          <form className="feed-comment-edit" onSubmit={(event) => void saveCommentEdit(event, comment)}>
            <label><span className="sr-only">Edit echo</span><textarea value={commentEditText} onChange={(event) => setCommentEditText(event.target.value)} maxLength={2000} required /></label>
            <div><button type="button" disabled={comment.actionPending} onClick={() => { setEditingCommentId(null); setCommentEditText(''); }}>Cancel</button><button type="submit" className="auth-primary" disabled={comment.actionPending || !commentEditText.trim()}>Save</button></div>
          </form>
        ) : <p className="echo-comment-text">
          {replyToName && !comment.deletedAt && <span className="echo-mention">@{replyToName}</span>}
          {comment.deletedAt ? 'This comment was deleted.' : comment.content}
        </p>}
        {!comment.deletedAt && imageUrls.length > 0 && <div className="feed-comment-media" aria-label="Echo images">{imageUrls.map((url, index) => <img key={url} src={url} alt={`Image attached by ${comment.authorName ?? 'member'}, ${index + 1}`} loading="lazy" decoding="async" />)}</div>}
        {!comment.deletedAt && (
          <div className="echo-action-pills">
            <button className="echo-like-pill" type="button" aria-label={comment.viewerLiked ? 'Unlike echo' : 'Like echo'} aria-pressed={Boolean(comment.viewerLiked)} disabled={comment.pending || comment.likePending || comment.actionPending} onClick={() => void likeComment(comment)}><FeedIcon name="heart"/><span>{new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(comment.likeCount ?? 0)}</span></button>
            <button className="echo-reply-pill" type="button" disabled={comment.pending || comment.actionPending} onClick={() => beginEchoReply(comment, rootId)}><FeedIcon name="message"/><span>Reply</span></button>
            {!comment.pending && !comment.actionPending && editingCommentId !== comment.id && (
              <details className="feed-comment-more echo-comment-menu" onClick={(event) => { if (event.target instanceof Element && event.target.closest('button')) event.currentTarget.open = false; }}>
                <summary aria-label="More echo actions"><FeedIcon name="more"/></summary>
                <div role="group" aria-label="Echo actions">
                  <header><strong>Echo actions</strong><button type="button" aria-label="Close echo actions" onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}><FeedIcon name="close"/></button></header>
                  {comment.viewerOwns ? <>
                    <button type="button" onClick={() => { setEditingCommentId(comment.id); setCommentEditText(comment.content); setCommentError(''); setConfirmDeleteCommentId(null); }}>Edit</button>
                    <button type="button" onClick={() => setConfirmDeleteCommentId(comment.id)}>Delete</button>
                  </> : <button type="button" onClick={() => { setSelectedComment(comment); setCommentReportError(''); setReportReason('spam'); setReportNotes(''); setActivePanel('comment-report'); }}>Report comment</button>}
                </div>
              </details>
            )}
          </div>
        )}
        {confirmDeleteCommentId === comment.id && <div className="feed-comment-delete-confirm" role="group" aria-label="Confirm echo deletion"><span>Delete this echo?</span><button type="button" onClick={() => setConfirmDeleteCommentId(null)}>Cancel</button><button type="button" className="feed-comment-delete-button" disabled={comment.actionPending} onClick={() => void deleteComment(comment)}>Delete</button></div>}
      </article>
    );
  };

  const sortedEchoes = [...comments].sort((left, right) => commentSort === 'hot'
    ? (right.likeCount ?? 0) - (left.likeCount ?? 0) || Date.parse(right.createdAt) - Date.parse(left.createdAt)
    : Date.parse(right.createdAt) - Date.parse(left.createdAt));
  const echoCount = Math.max(selectedPost?.counts?.comments ?? 0, comments.reduce((total, comment) => total + 1 + flattenEchoReplies(comment).length, 0));

  return (
    <section className="feed-page" aria-labelledby="feed-title">
      <nav className="feed-mobile-top-actions" aria-label="Social feed shortcuts">
        <a href="/" aria-label="Link home"><FeedIcon name="link"/><span>Link</span></a>
        <a href="/jobs" aria-label="Jobs"><FeedIcon name="jobs"/><span>Jobs</span></a>
        <a href="/inbox" aria-label="Messages"><FeedIcon name="messages"/><span>Messages</span></a>
        <a href="/notifications" aria-label="Notifications"><FeedIcon name="notifications"/><span>Notifications</span></a>
      </nav>
      <header className="feed-heading">
        <div className="feed-heading-copy">
          <p className="eyebrow"><span className="feed-live-dot" aria-hidden="true" /> BIDHAALINK SOCIAL</p>
          <h1 id="feed-title">Your feed</h1>
        </div>
      </header>

      <div className="feed-layout" data-panel-open={activePanel ? 'true' : undefined} data-panel-side="right" data-panel-vertical="top">
        <div className="feed-main-column">
          <div className="feed-controls-card">
            <div className="feed-category-row">
              <button className="feed-refresh-button" type="button" aria-label="Refresh feed" onClick={() => setRetryToken((value) => value + 1)}><FeedIcon name="refresh"/></button>
            </div>
          </div>
          <details className="feed-filter-details feed-filter-host" ref={feedFilterRef} onKeyDown={(event) => { if (event.key === 'Escape') closeFeedFilters(); }}>
            <summary aria-label="Toggle feed filters"><FeedIcon name="options"/><span className="feed-filter-label">Filters</span>{(type !== 'all' || source !== 'all' || location || minPrice || maxPrice) && <i className="feed-filter-dot"/>}</summary>
            <div className="feed-filter-popover">
              <header><strong>Feed filters</strong><button type="button" aria-label="Close feed filters" onClick={closeFeedFilters}><FeedIcon name="close"/></button></header>
              <div className="feed-filter-row"><Picker label="Content type" triggerLabel={selectedContentLabel} showPopoverHeading={false} value={type} options={typeOptions} onChange={setType}/></div>
              <div className="feed-filter-row"><Picker label="Posted by" triggerLabel={selectedSourceLabel} showPopoverHeading={false} value={source} options={sourceOptions} onChange={setSource}/></div>
              <div className="feed-filter-row feed-location-filter">
                <Picker label="Town or city" triggerLabel={selectedLocationLabel} showPopoverHeading={false} value={locationOptions.some((option) => option.value === location) ? location : ''} options={locationOptions} onChange={setLocation}/>
              </div>
              <fieldset><legend>Product price (KSh)</legend><label>Minimum<input type="number" min="0" max="10000000000" inputMode="numeric" value={minPrice} onChange={(event) => setMinPrice(event.target.value)}/></label><label>Maximum<input type="number" min="0" max="10000000000" inputMode="numeric" value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)}/></label></fieldset>
            </div>
          </details>

          {loading && <div className="feed-state feed-loading" role="status"><span className="feed-spinner" aria-hidden="true" />Loading posts…</div>}
          {!loading && error && <div className="feed-state feed-error" role="alert"><strong>We couldn’t load the feed.</strong><span>{error}</span><button type="button" onClick={() => setRetryToken((value) => value + 1)}>Retry</button></div>}
          {actionMessage && <p className="feed-interaction-status" role="status">{actionMessage}</p>}
          {!loading && !error && posts.length === 0 && (
            <div className="feed-empty" role="status">
              <div className="feed-empty-art" aria-hidden="true"><FeedIcon name="sparkle"/></div>
              <h2>{needsLogin ? 'Sign in to see posts from people you follow' : view === 'nearby' && !location ? 'Choose a town or county to find nearby posts' : 'No posts to show yet'}</h2>
              <p>{needsLogin ? 'You can browse all public posts without an account.' : 'Explore businesses and check back soon.'}</p>
              {needsLogin && <a href="/login" className="feed-empty-action">Sign in to continue <FeedIcon name="arrow"/></a>}
            </div>
          )}
          {!loading && !error && posts.length > 0 && (
            <div ref={feedStreamRef} className="feed-stream" aria-label="Public social feed">
              {posts.map((post, postIndex) => (
                <article className="feed-card" data-card-type={post.cardType ?? 'user-post'} key={post.id}>
                  <div className="feed-post-seller">
                    <header className="feed-card-author">
                      <a className="feed-avatar-link" href={getFeedAuthorHref(post)} aria-label={`View ${post.authorName} profile`} onClick={(event) => { event.preventDefault(); saveAndNavigate(getFeedAuthorHref(post)); }}><FeedAvatar src={post.authorAvatarUrl ?? null} name={post.authorName}/></a>
                      <div className="feed-author-meta"><button className="feed-author-link" type="button" onClick={() => saveAndNavigate(getFeedAuthorHref(post))}><strong>{post.authorName}</strong></button>{post.authorVerified && <span className="feed-verified" aria-label="Verified business">Verified</span>}<span className="feed-post-time">{formatPostTime(post.createdAt)}{(post.locationLabel || post.landmark) ? ` · ${post.landmark ?? post.locationLabel}` : ''}</span></div>
                    </header>
                    <div className="feed-commerce-actions">
                      {post.cardType === 'product' && <><button type="button" onClick={() => void startChat(post)}><FeedIcon name="comment"/><span>Let’s talk</span></button><div className="feed-quantity"><button type="button" aria-label="Decrease quantity" onClick={() => setProductQuantities((current) => ({ ...current, [post.id]: Math.max(1, (current[post.id] ?? 1) - 1) }))}>−</button><span aria-live="polite">{productQuantities[post.id] ?? 1}</span><button type="button" aria-label="Increase quantity" onClick={() => setProductQuantities((current) => ({ ...current, [post.id]: Math.min(99, (current[post.id] ?? 1) + 1) }))}>+</button></div><button type="button" onClick={() => void addToCart(post)}><FeedIcon name="cart"/><span>Add to cart</span></button><button type="button" onClick={() => void showSimilarProducts(post)}>Similar</button></>}
                      {post.cardType === 'service' && <><button type="button" onClick={() => void startChat(post)}><FeedIcon name="comment"/><span>Let’s talk</span></button>{post.category === 'health' && <a href={`/health/book/${encodeURIComponent(post.businessId ?? post.authorId)}`}>Book appointment</a>}</>}
                      {post.cardType === 'job' && <><a href="/jobs">Apply</a><button type="button" onClick={() => void startChat(post)}>Let’s talk</button></>}
                      {post.cardType === 'event' && <><a href="/events">RSVP</a><button type="button" onClick={() => void startChat(post)}>Let’s talk</button></>}
                      {post.cardType === 'property' && <><a href={`/feed/${encodeURIComponent(post.id)}`}>View property</a><button type="button" onClick={() => void startChat(post)}>Let’s talk</button></>}
                      {post.cardType === 'article' && <><a href={`/feed/${encodeURIComponent(post.id)}`}>Read</a><button type="button" onClick={() => void startChat(post)}>Let’s talk</button></>}
                      {(post.cardType === 'scholarship' || post.cardType === 'course') && <><a href="/jobs">Apply</a><button type="button" onClick={() => void startChat(post)}>Let’s talk</button></>}
                      {post.cardType === 'produce' && <><button type="button" onClick={() => void startChat(post)}>Let’s talk</button><button type="button" disabled>Call unavailable</button></>}
                      {post.cardType === 'equipment' && <><button type="button" onClick={() => void addToCart(post)}><FeedIcon name="cart"/><span>Add to cart</span></button><button type="button" onClick={() => void startChat(post)}>Let’s talk</button></>}
                    </div>
                    <div
                      className="feed-post-info"
                      data-expanded={descriptionOpen === post.id ? 'true' : undefined}
                    >
                      {post.title && <h2>{post.cardType === 'product' ? <a className="feed-product-title-link" href={createSocialFeedCardLinks(post.id, post.authorId).detailHref} onClick={(event) => { event.preventDefault(); saveAndNavigate(createSocialFeedCardLinks(post.id, post.authorId).detailHref); }}>{post.title}</a> : post.title}</h2>}
                      {post.price !== undefined && post.currency === 'KES' && <strong className="feed-product-price">KSh {new Intl.NumberFormat('en-KE').format(post.price)}</strong>}
                      {post.cardType === 'product' && post.category === 'health' && <span className="feed-health-note">Contact the facility before visiting.</span>}
                      <FeedDescription
                        postId={post.id}
                        body={post.body}
                        expanded={descriptionOpen === post.id}
                        onToggle={() => setDescriptionOpen((current) => current === post.id ? null : post.id)}
                      />
                      <div className="feed-post-tags">{post.category && <span className="feed-category-chip">{categories.find((item) => item.slug === post.category)?.name ?? post.category}</span>}{post.isDemo && <span className="feed-demo-chip">Demo</span>}</div>
                    </div>
                  </div>
                  <FeedMedia
                    post={post}
                    preload={postIndex === 0}
                    onDoubleLike={() => void likePost(post)}
                    onView={() => {
                      const startedAt = Date.now();
                      void fetch(`/api/feed/posts/${encodeURIComponent(post.id)}/view`, {
                        method: 'POST',
                        headers: { 'content-type': 'application/json' },
                        body: JSON.stringify({ durationMs: Date.now() - startedAt }),
                      }).catch(() => undefined);
                    }}
                  >
                  <div className="feed-card-actions" role="group" aria-label="Post actions">
                {(['like', 'comment', 'share', 'favourite', 'save'] as const).filter((action) => (
                  cardActions(post).includes(action)
                  && (action !== 'comment' || post.allowComments !== false)
                  && (action !== 'save' || post.allowSaves !== false)
                )).map((action) => action === 'like' ? (
                  <FeedReactionButton
                    key={action}
                    post={post}
                    onReact={(reaction) => void setPostReaction(post, reaction)}
                    onShowReactions={() => void showReactions(post)}
                  />
                ) : (
                  <button
                    type="button"
                    key={action}
                    aria-pressed={action === 'save' ? Boolean(post.viewer?.saved) : action === 'favourite' ? Boolean(post.viewer?.favourited) : undefined}
                    aria-label={action === 'favourite' && post.viewer?.favourited ? 'Remove favourite from post' : `${action === 'comment' ? 'Comment on' : action === 'share' ? 'Share' : action === 'favourite' ? 'Favourite' : 'Save'} post`}
                    data-action={action}
                    onClick={action === 'save' ? () => void openSavePicker(post) : action === 'favourite' ? () => void favouritePost(post) : action === 'share' ? () => void sharePost(post) : () => void showComments(post)}
                  >
                    <FeedIcon name={action === 'favourite' ? 'favorite-bloom' : action === 'comment' ? 'comment-bloom' : action === 'share' ? 'share' : 'save-leaf'}/>
                    <span className="feed-action-label">{action === 'favourite' ? 'Favourite' : action === 'save' ? 'Save' : action.charAt(0).toUpperCase() + action.slice(1)}</span>
                    {((action === 'comment' ? post.counts?.comments : action === 'share' ? post.counts?.shares : action === 'save' ? post.counts?.saves : 0) ?? 0) > 0 && <span className="feed-action-count">{new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(action === 'comment' ? post.counts?.comments ?? 0 : action === 'share' ? post.counts?.shares ?? 0 : post.counts?.saves ?? 0)}</span>}
                  </button>
                ))}
                <button className="feed-refresh-mobile-action" type="button" aria-label="Refresh feed" onClick={() => setRetryToken((value) => value + 1)}><FeedIcon name="refresh"/></button>
                <details className="feed-post-more" onClick={(event) => { if (event.target instanceof Element && event.target.closest('button')) event.currentTarget.open = false; }}>
                  <summary aria-label="More post actions"><FeedIcon name="more"/><span>More</span></summary>
                  <div className="feed-post-more-menu" role="group" aria-label="More post actions">
                    <header><strong>Post actions</strong><button type="button" aria-label="Close post actions" onClick={(event) => event.currentTarget.closest('details')?.removeAttribute('open')}><FeedIcon name="close"/></button></header>
                    {(post.mediaUrl || post.mediaUrls?.length) && <button className="feed-more-menu-action" type="button" onClick={() => void downloadPostMedia(post)}><FeedIcon name="download"/>Download media</button>}
                    {post.viewer?.owns ? <><button className="feed-more-menu-action" type="button" onClick={() => saveAndNavigate(`/create?edit=${encodeURIComponent(post.id)}`)}>Edit post</button>{post.visibility !== 'private' && <button className="feed-more-menu-action" type="button" onClick={() => void hidePostFromPublic(post)}>Hide from public profile</button>}<button className="feed-more-menu-action" type="button" onClick={() => void deletePost(post)}>Delete post</button></> : <><button className="feed-more-menu-action" type="button" aria-pressed={Boolean(post.viewer?.favourited)} onClick={() => void favouritePost(post)}>Interested</button><button className="feed-more-menu-action" type="button" onClick={() => void hidePost(post)}>Not interested</button><button className="feed-more-menu-action" type="button" onClick={() => { setSelectedPost(post); setActivePanel('report'); }}>Report post</button><button className="feed-more-menu-action" type="button" onClick={() => void moderateAuthor(post, 'mute')}>Mute author</button><button className="feed-more-menu-action" type="button" onClick={() => void moderateAuthor(post, 'block')}>Block author</button></>}
                  </div>
                </details>
                {!post.viewer?.owns && <button className="feed-follow-author" type="button" aria-label={post.viewer?.following ? `Unfollow ${post.authorName}` : `Follow ${post.authorName}`} aria-pressed={Boolean(post.viewer?.following)} disabled={followingPendingIds.has(post.authorId)} onClick={() => void toggleAuthorFollowing(post)}>{post.viewer?.following ? 'Following' : 'Follow'}</button>}
              </div>
                  </FeedMedia>
                </article>
              ))}
              <div ref={loadMoreRef} className="feed-load-more" aria-live="polite">{loadingMore ? 'Loading more posts…' : nextCursor ? <button type="button" onClick={() => void loadMore()}>Load more</button> : 'You’re all caught up.'}</div>
            </div>
          )}
        </div>
        {activePanel === 'reactions' && selectedPost && <aside className="feed-context-panel" role="dialog" aria-modal="false" aria-labelledby="feed-reactions-title"><header><div><p>People who reacted to</p><h2 id="feed-reactions-title">{selectedPost.title ?? selectedPost.authorName}</h2></div><button type="button" aria-label="Close reactions" onClick={() => setActivePanel(null)}>Close</button></header><div className="feed-comments-list">{reactionLoading && <p role="status">Loading reactions…</p>}{reactionError && <div role="alert"><p>{reactionError}</p><button type="button" onClick={() => void showReactions(selectedPost)}>Retry</button></div>}{reactionSummary && <><div className="feed-reaction-breakdown" aria-label="Reaction breakdown">{SOCIAL_REACTIONS.filter((reaction) => reactionSummary.counts[reaction] > 0).map((reaction) => <span key={reaction}><FeedIcon name={REACTION_PRESENTATION[reaction].icon}/>{REACTION_PRESENTATION[reaction].label} {reactionSummary.counts[reaction]}</span>)}</div>{reactionSummary.people.length === 0 ? <p>No active member reactions are available to show.</p> : <>{reactionSummary.total > reactionSummary.people.length && <p>Showing the {reactionSummary.people.length} most recent active members.</p>}{reactionSummary.people.map((person, index) => <article className="feed-reaction-person" key={`${person.displayName}-${index}`}><span className="feed-avatar" aria-hidden="true">{person.displayName.trim().slice(0, 1).toUpperCase() || 'B'}</span><strong>{person.displayName}</strong><span><FeedIcon name={REACTION_PRESENTATION[person.reaction].icon}/>{REACTION_PRESENTATION[person.reaction].label}</span></article>)}</>}</>}</div></aside>}
        {activePanel === 'similar' && selectedPost && <aside className="feed-context-panel" role="dialog" aria-modal="false" aria-labelledby="feed-similar-title"><header><div><p>More in {categories.find((item) => item.slug === selectedPost.category)?.name ?? selectedPost.category}</p><h2 id="feed-similar-title">Similar products</h2></div><button type="button" aria-label="Close similar products" onClick={() => setActivePanel(null)}>Close</button></header>{similarLoading && <p role="status">Loading similar products…</p>}{similarError && <p role="alert">{similarError}</p>}{!similarLoading && !similarError && similarItems.length === 0 && <p>No similar public products are available right now.</p>}<div className="feed-comments-list">{similarItems.map((item) => <article key={item.id}><h3>{item.title ?? item.authorName}</h3>{item.price !== undefined && item.currency === 'KES' && <strong>KSh {new Intl.NumberFormat('en-KE').format(item.price)}</strong>}<p>{item.body}</p><a href={`/feed/${encodeURIComponent(item.id)}`}>View product</a></article>)}</div></aside>}
        {activePanel === 'comments' && selectedPost && (
          <aside className="feed-context-panel feed-comments-panel" role="dialog" aria-modal="true" aria-labelledby="feed-comments-title">
            <header className="echoes-header">
              <button className="feed-comments-close" type="button" aria-label="Back to feed" onClick={() => setActivePanel(null)}><FeedIcon name="arrow" className="echo-back-icon"/></button>
              <h2 id="feed-comments-title">Echoes</h2>
              <span className="echo-count-badge" aria-label={`${echoCount} echoes`}>{new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(echoCount)} echoes</span>
              <button className="echo-close-button" type="button" aria-label="Close Echoes" onClick={() => setActivePanel(null)}><FeedIcon name="close"/></button>
            </header>
            <div className="echoes-sort-pills" role="group" aria-label="Sort echoes">
              <button type="button" aria-pressed={commentSort === 'hot'} onClick={() => setCommentSort('hot')}><FeedIcon name="flame"/>Hot</button>
              <button type="button" aria-pressed={commentSort === 'fresh'} onClick={() => setCommentSort('fresh')}><FeedIcon name="clock"/>Fresh</button>
            </div>
            {commentError && <p className="echo-error" role="alert">{commentError}</p>}
            <div className="feed-comments-list feed-thread-log echoes-list" role="log" aria-live="polite">
              {commentsLoading ? <p role="status">Loading echoes…</p> : comments.length === 0 && commentError ? <div className="echo-load-error"><span>Echoes could not be loaded.</span><button type="button" onClick={() => void showComments(selectedPost)}>Retry</button></div> : comments.length === 0 ? <p className="echo-empty"><FeedIcon name="sparkle"/>Quiet in here. Drop the first echo.</p> : sortedEchoes.map((comment) => {
                const replies = flattenEchoReplies(comment);
                const expanded = expandedEchoIds.has(comment.id);
                const visibleReplies = expanded ? replies : [];
                return (
                  <div className="echo-thread" key={comment.id}>
                    {renderEchoPod(comment, comment.id)}
                    {visibleReplies.length > 0 && <div className="feed-comment-replies">{visibleReplies.map(({ comment: reply, replyToName }) => renderEchoPod(reply, comment.id, replyToName))}</div>}
                    {replies.length > 0 && <button className="echo-view-replies" type="button" aria-expanded={expanded} onClick={() => setExpandedEchoIds((current) => {
                      const next = new Set(current);
                      if (next.has(comment.id)) next.delete(comment.id);
                      else next.add(comment.id);
                      return next;
                    })}>{expanded ? 'Hide replies' : `View ${replies.length} ${replies.length === 1 ? 'reply' : 'replies'}`}</button>}
                  </div>
                );
              })}
            </div>
            <form className="feed-comment-form echoes-composer" onSubmit={(event) => void sendComment(event)}>
              {replyTo && (
                <div className="echo-reply-context">
                  <span>Replying to <strong>{replyTo.authorUsername ? `@${replyTo.authorUsername}` : replyTo.authorName ?? 'member'}</strong></span>
                  <button type="button" aria-label="Cancel reply" onClick={() => { setReplyTo(null); setReplyRootId(null); setCommentText(''); setCommentMentions([]); }}><FeedIcon name="close"/></button>
                </div>
              )}
              <div className="feed-comment-compose echo-composer-island">
                <details className="echo-extra-attachments">
                  <summary aria-label="More attachment options"><FeedIcon name="plus"/></summary>
                  <div><FeedMediaUpload format="file" mediaUrls={commentMediaUrls} onChange={setCommentMediaUrls} onBusyChange={setCommentUploading} nextPath="/" purpose="comment" maxFiles={4} disabled={commentUploading} showAttachments={false}/></div>
                </details>
                <label>
                  <span className="sr-only">{replyTo ? 'Write a reply' : 'Write a comment'}</span>
                  <textarea
                    ref={commentInputRef}
                    value={commentText}
                    onChange={(event) => {
                      const value = event.target.value;
                      setCommentText(value);
                      setCommentMentions((current) => current.filter((mention) => value.includes(`@${mention.name}`)));
                    }}
                    maxLength={2000}
                    placeholder="Add to the echo..."
                  />
                </label>
                <button className="echo-emoji-toggle" type="button" aria-label="Open emoji picker" aria-expanded={emojiPickerOpen} onClick={() => setEmojiPickerOpen((open) => !open)}><FeedIcon name="smile"/></button>
                <div className="echo-image-upload">
                  <FeedMediaUpload format="photo" mediaUrls={commentMediaUrls} onChange={setCommentMediaUrls} onBusyChange={setCommentUploading} nextPath="/" purpose="comment" maxFiles={4} disabled={commentUploading}/>
                </div>
                <button
                  type="submit"
                  className="feed-comment-submit"
                  aria-label={replyTo ? 'Post reply' : 'Post comment'}
                  disabled={commentUploading || (!commentText.trim() && commentMediaUrls.length === 0)}
                >
                  <FeedIcon name="send"/>
                </button>
              </div>
              {emojiPickerOpen && <div className="echo-emoji-picker" role="group" aria-label="Choose an emoji">{ECHO_EMOJIS.map((emoji) => <button key={emoji} type="button" aria-label={`Insert ${emoji} emoji`} onClick={() => {
                const input = commentInputRef.current;
                const start = input?.selectionStart ?? commentText.length;
                const end = input?.selectionEnd ?? start;
                setCommentText((current) => `${current.slice(0, start)}${emoji}${current.slice(end)}`);
                setEmojiPickerOpen(false);
                window.requestAnimationFrame(() => {
                  input?.focus();
                  input?.setSelectionRange(start + emoji.length, start + emoji.length);
                });
              }}>{emoji}</button>)}</div>}
              {(mentionLoading || mentionSuggestions.length > 0) && (
                <div className="feed-mention-suggestions" role="group" aria-label="Mention suggestions">
                  {mentionLoading && <p role="status">Finding people…</p>}
                  {mentionSuggestions.map((mention) => (
                    <button key={mention.id} type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => selectCommentMention(mention)} aria-label={`Mention ${mention.name}`}>
                      @{mention.name}
                    </button>
                  ))}
                </div>
              )}
              {commentMentions.length > 0 && <p className="feed-mention-summary">Mentioning {commentMentions.map((mention) => `@${mention.name}`).join(', ')}</p>}
            </form>
          </aside>
        )}
        {activePanel === 'share' && selectedPost && <aside className="feed-context-panel feed-share-panel" role="dialog" aria-modal="false" aria-labelledby="feed-share-title"><header><div><p>{selectedPost.authorName}</p><h2 id="feed-share-title">Share post</h2></div><button type="button" aria-label="Close share options" onClick={() => setActivePanel(null)}>Close</button></header><div className="feed-share-options" role="group" aria-label="Share destinations"><button type="button" onClick={() => void recordShare(selectedPost, 'feed')}><FeedIcon name="share"/><span>Repost to your feed</span></button>{selectedPost.allowShares !== false && <><button type="button" onClick={() => void recordShare(selectedPost, 'copy_link')}><FeedIcon name="share"/><span>Copy link</span></button><button type="button" onClick={() => void recordShare(selectedPost, 'whatsapp')}><FeedIcon name="message"/><span>WhatsApp</span></button><button type="button" onClick={() => void recordShare(selectedPost, 'sms')}><FeedIcon name="message"/><span>SMS</span></button><button type="button" onClick={() => void recordShare(selectedPost, 'email')}><FeedIcon name="mail"/><span>Email</span></button><button type="button" onClick={() => void recordShare(selectedPost, 'facebook')}><FeedIcon name="share"/><span>Facebook</span></button><button type="button" onClick={() => void recordShare(selectedPost, 'twitter')}><FeedIcon name="share"/><span>Twitter</span></button>{typeof navigator !== 'undefined' && 'share' in navigator && <button type="button" onClick={() => void recordShare(selectedPost, 'external')}><FeedIcon name="share"/><span>More apps</span></button>}</>}</div></aside>}
        {activePanel === 'report' && selectedPost && <aside className="feed-context-panel" role="dialog" aria-modal="false" aria-labelledby="feed-report-title"><header><div><p>Keep the community safe</p><h2 id="feed-report-title">Report this post</h2></div><button type="button" aria-label="Close report form" onClick={() => setActivePanel(null)}>Close</button></header><form onSubmit={(event) => void submitReport(event)}><label>Reason<Picker label="Report reason" value={reportReason} options={[{ value: 'spam', label: 'Spam' }, { value: 'harassment', label: 'Harassment' }, { value: 'misinformation', label: 'Misleading information' }, { value: 'violence', label: 'Violence' }, { value: 'nudity', label: 'Nudity' }, { value: 'hate', label: 'Hateful content' }, { value: 'other', label: 'Other' }]} onChange={(value) => setReportReason(value ?? 'other')}/></label><label>Additional details <span className="auth-optional">optional</span><textarea value={reportNotes} onChange={(event) => setReportNotes(event.target.value)} maxLength={1000}/></label><p>Reports are reviewed by BidhaaLink moderators. The post author will not see who sent this report.</p><button className="auth-primary" type="submit">Send report</button></form></aside>}
        {activePanel === 'save' && selectedPost && <aside className="feed-context-panel feed-save-panel" role="dialog" aria-modal="false" aria-labelledby="feed-save-title">
          <header><div><p>{selectedPost.authorName}</p><h2 id="feed-save-title">{selectedPost.viewer?.saved ? 'Saved collections' : 'Save post'}</h2></div><button type="button" aria-label="Close saved collections" onClick={() => setActivePanel(null)}>Close</button></header>
          {saveCollectionsLoading ? <p role="status">Loading saved collections…</p> : <>
            {saveError && <div role="alert"><p>{saveError}</p><button type="button" onClick={() => void openSavePicker(selectedPost)} disabled={savePending}>Retry</button></div>}
            {!saveError && <fieldset className="feed-save-collection-list" disabled={savePending}>
              <legend>Choose collections</legend>
              {saveCollections.map((collection) => <label key={collection.id}>
                <input type="checkbox" checked={selectedSaveCollectionIds.includes(collection.id)} disabled={collection.isDefault && collection.name === 'All'} onChange={(event) => setSelectedSaveCollectionIds((current) => event.target.checked ? [...new Set([...current, collection.id])] : current.filter((id) => id !== collection.id))}/>
                <span>{collection.name}{collection.isDefault && collection.name === 'All' ? ' (always included)' : ''}</span>
              </label>)}
            </fieldset>}
            <form className="feed-save-create-form" onSubmit={(event) => void createSaveCollection(event)}>
              <label htmlFor="feed-save-collection-name">Create a collection</label>
              <div><input id="feed-save-collection-name" value={newSaveCollectionName} onChange={(event) => setNewSaveCollectionName(event.target.value)} maxLength={40} autoComplete="off" disabled={saveCollectionCreating || savePending}/><button type="submit" disabled={saveCollectionCreating || savePending || !newSaveCollectionName.trim()}>{saveCollectionCreating ? 'Adding…' : 'Add'}</button></div>
            </form>
            <div className="feed-save-actions">
              {selectedPost.viewer?.saved && <button type="button" className="feed-save-remove" onClick={() => void removePostFromSaved(selectedPost)} disabled={savePending}>{savePending ? 'Saving…' : 'Remove from saved'}</button>}
              <button type="button" className="auth-primary" onClick={() => void savePost(selectedPost, selectedSaveCollectionIds)} disabled={savePending || saveCollectionsLoading || Boolean(saveError)}>{savePending ? 'Saving…' : selectedPost.viewer?.saved ? 'Save changes' : 'Save post'}</button>
            </div>
          </>}
        </aside>}
        {activePanel === 'comment-report' && selectedComment && <aside className="feed-context-panel" role="dialog" aria-modal="false" aria-labelledby="feed-comment-report-title">
          <header><div><p>Keep the community safe</p><h2 id="feed-comment-report-title">Report this comment</h2></div><button type="button" aria-label="Close comment report form" onClick={() => { setActivePanel(null); setSelectedComment(null); }}>Close</button></header>
          <p className="feed-comment-report-preview">{selectedComment.content}</p>
          {commentReportError && <p role="alert">{commentReportError}</p>}
          <form onSubmit={(event) => void submitCommentReport(event)}>
            <label>Reason<Picker label="Report reason" value={reportReason} options={[{ value: 'spam', label: 'Spam' }, { value: 'harassment', label: 'Harassment' }, { value: 'misinformation', label: 'Misleading information' }, { value: 'violence', label: 'Violence' }, { value: 'nudity', label: 'Nudity' }, { value: 'hate', label: 'Hate' }, { value: 'other', label: 'Other' }]} onChange={(value) => setReportReason(value ?? 'other')}/></label>
            <label>Additional details <span className="auth-optional">optional</span><textarea value={reportNotes} onChange={(event) => setReportNotes(event.target.value)} maxLength={1000}/></label>
            <p>The comment author will not see who sent this report.</p>
            <button className="auth-primary" type="submit" disabled={commentReportPending}>{commentReportPending ? 'Sending…' : 'Send report'}</button>
          </form>
        </aside>}
      </div>
    </section>
  );
}

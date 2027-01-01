'use client';

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import Link from 'next/link';
import FeedIcon from '../FeedIcon';
import { uploadSocialAsset } from '../social-upload';

type PostFormat = 'text' | 'photo' | 'video' | 'audio' | 'file' | 'article';
type ProfilePost = {
  readonly id: string;
  readonly format: PostFormat;
  readonly title: string | null;
  readonly body: string;
  readonly mediaUrl: string | null;
  readonly mediaUrls: readonly string[];
  readonly mediaAlt: string | null;
  readonly visibility: 'public' | 'authorized' | 'private';
  readonly createdAt: string;
};
type ProfileStory = {
  readonly id: string;
  readonly mediaUrl: string | null;
  readonly text: string | null;
  readonly duration: number;
  readonly createdAt: string;
  readonly expiresAt: string;
};
type PublicProfile = {
  readonly id: string;
  readonly username: string;
  readonly fullName: string;
  readonly avatarUrl: string | null;
  readonly bio: string;
  readonly email: string | null;
  readonly phone: string | null;
  readonly showEmail?: boolean;
  readonly showPhone?: boolean;
  readonly location: string | null;
  readonly viewerOwns: boolean;
  readonly viewerAuthenticated: boolean;
  readonly viewerFollowing: boolean;
  readonly postCount: number;
  readonly followerCount: number;
  readonly followingCount: number;
  readonly listingCount: number;
  readonly likesCount: number;
};
type ProfileBusiness = {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly location: string;
  readonly availability: string;
  readonly verification: string;
  readonly isPublished: boolean;
};
type SavedPost = {
  readonly id: string;
  readonly title: string | null;
  readonly body: string;
  readonly authorName: string;
  readonly categoryName: string;
};
type FavouriteBusiness = {
  readonly id: string;
  readonly entityId: string;
  readonly category: string;
  readonly label: string;
};
type Connection = {
  readonly id: string;
  readonly name: string;
  readonly username: string | null;
  readonly avatarUrl: string | null;
  readonly type: 'person' | 'business';
  readonly category?: string;
  readonly viewerFollowing?: boolean;
};
type ProfileResult = {
  readonly profile: PublicProfile;
  readonly posts: readonly ProfilePost[];
  readonly stories?: readonly ProfileStory[];
  readonly businesses?: readonly ProfileBusiness[];
  readonly nextPostCursor?: string | null;
};
type ConnectionType = 'followers' | 'following' | 'mutual_followers' | 'mutual_following';
type PostFilter = 'all' | 'photos' | 'videos' | 'files';
type ProfileTab = 'business' | 'posts' | 'uploads' | 'stories' | 'vault' | 'saved' | 'connections' | 'settings';

function validMediaUrls(post: ProfilePost): string[] {
  return [...new Set([...post.mediaUrls, ...(post.mediaUrl ? [post.mediaUrl] : [])])].filter((value) => {
    try { return new URL(value).protocol === 'https:'; } catch { return false; }
  });
}

function connectionHref(person: Connection): string {
  return person.type === 'business'
    ? `/businesses/${encodeURIComponent(person.category ?? 'businesses')}/${encodeURIComponent(person.id)}`
    : `/profile/${encodeURIComponent(person.id)}`;
}

function videoDuration(file: File): Promise<number> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const video = document.createElement('video');
    video.preload = 'metadata';
    video.onloadedmetadata = () => { URL.revokeObjectURL(url); resolve(video.duration); };
    video.onerror = () => { URL.revokeObjectURL(url); reject(new Error('This video could not be opened.')); };
    video.src = url;
  });
}

function postMatchesFilter(post: ProfilePost, filter: PostFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'photos') return post.format === 'photo';
  if (filter === 'videos') return post.format === 'video';
  return post.format === 'audio' || post.format === 'file';
}

export default function ProfileExperience({ params }: { readonly params: Promise<{ id: string }> }) {
  const [id, setId] = useState('');
  const [result, setResult] = useState<ProfileResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  const [postCursor, setPostCursor] = useState<string | null>(null);
  const [postLoading, setPostLoading] = useState(false);
  const [postError, setPostError] = useState('');
  const [view, setView] = useState<'grid' | 'feed'>('grid');
  const [postFilter, setPostFilter] = useState<PostFilter>('all');
  const [connectionType, setConnectionType] = useState<ConnectionType | null>(null);
  const [connections, setConnections] = useState<readonly Connection[]>([]);
  const [connectionCursor, setConnectionCursor] = useState<string | null>(null);
  const [connectionLoading, setConnectionLoading] = useState(false);
  const [connectionError, setConnectionError] = useState('');
  const [connectionSearch, setConnectionSearch] = useState('');
  const [connectionFollowing, setConnectionFollowing] = useState<Record<string, boolean>>({});
  const [connectionFollowBusy, setConnectionFollowBusy] = useState<string | null>(null);
  const [following, setFollowing] = useState(false);
  const [followPending, setFollowPending] = useState(false);
  const [followError, setFollowError] = useState('');
  const [profileTab, setProfileTab] = useState<ProfileTab>('business');
  const [shareMessage, setShareMessage] = useState('');
  const [visibilityBusyId, setVisibilityBusyId] = useState<string | null>(null);
  const [visibilityError, setVisibilityError] = useState('');
  const [storyComposerOpen, setStoryComposerOpen] = useState(false);
  const [storyText, setStoryText] = useState('');
  const [storyFile, setStoryFile] = useState<File | null>(null);
  const [storyBusy, setStoryBusy] = useState(false);
  const [storyError, setStoryError] = useState('');
  const [storyMessage, setStoryMessage] = useState('');
  const [selectedStory, setSelectedStory] = useState<ProfileStory | null>(null);
  const [contactEditorOpen, setContactEditorOpen] = useState(false);
  const [contactSaving, setContactSaving] = useState(false);
  const [contactError, setContactError] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [showEmail, setShowEmail] = useState(false);
  const [showPhone, setShowPhone] = useState(false);
  const [savedPosts, setSavedPosts] = useState<readonly SavedPost[]>([]);
  const [favoritePosts, setFavoritePosts] = useState<readonly SavedPost[]>([]);
  const [favoriteBusinesses, setFavoriteBusinesses] = useState<readonly FavouriteBusiness[]>([]);
  const [savedLoading, setSavedLoading] = useState(false);
  const [savedError, setSavedError] = useState('');
  const [deletePost, setDeletePost] = useState<ProfilePost | null>(null);
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [completionDismissed, setCompletionDismissed] = useState(false);
  const storyFileRef = useRef<HTMLInputElement>(null);
  const contactDialogRef = useRef<HTMLFormElement>(null);

  useEffect(() => { void params.then((value) => setId(value.id)); }, [params]);

  useEffect(() => {
    if (!contactEditorOpen) return;
    contactDialogRef.current?.querySelector<HTMLButtonElement>('.profile-dialog-close')?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !contactSaving) setContactEditorOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [contactEditorOpen, contactSaving]);

  function containContactDialogFocus(event: ReactKeyboardEvent<HTMLFormElement>) {
    if (event.key !== 'Tab') return;
    const elements = event.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], input:not(:disabled)');
    const first = elements[0];
    const last = elements[elements.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  useEffect(() => {
    if (!id) return;
    let active = true;
    setLoading(true);
    setError('');
    setPostCursor(null);
    setPostError('');
    void fetch(`/api/profiles/user/${encodeURIComponent(id)}`, { cache: 'no-store' }).then(async (response) => {
      const data = await response.json() as ProfileResult & { error?: string };
      if (!response.ok || !data.profile || !Array.isArray(data.posts)) throw new Error(data.error ?? 'Profile could not be loaded.');
      if (active) {
        setResult(data);
        setFollowing(data.profile.viewerFollowing);
        setShowEmail(data.profile.showEmail ?? false);
        setShowPhone(data.profile.showPhone ?? false);
        setPostCursor(data.nextPostCursor ?? null);
      }
    }).catch((cause: unknown) => {
      if (active) setError(cause instanceof Error ? cause.message : 'Profile could not be loaded.');
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id, retry]);

  useEffect(() => {
    if (!id || !connectionType) return;
    let active = true;
    setConnectionLoading(true);
    setConnectionError('');
    setConnections([]);
    setConnectionCursor(null);
    const query = new URLSearchParams({ type: connectionType });
    void fetch(`/api/profiles/user/${encodeURIComponent(id)}/connections?${query}`, { cache: 'no-store' }).then(async (response) => {
      const data = await response.json() as { people?: Connection[]; nextCursor?: string | null; error?: string };
      if (!response.ok || !Array.isArray(data.people)) throw new Error(data.error ?? 'Connections could not be loaded.');
      if (active) {
        setConnections(data.people);
        setConnectionFollowing(Object.fromEntries(data.people.map((person) => [person.id, person.viewerFollowing ?? (connectionType === 'following' || connectionType === 'mutual_following')])));
        setConnectionCursor(data.nextCursor ?? null);
      }
    }).catch((cause: unknown) => {
      if (active) setConnectionError(cause instanceof Error ? cause.message : 'Connections could not be loaded.');
    }).finally(() => { if (active) setConnectionLoading(false); });
    return () => { active = false; };
  }, [connectionType, id]);

  useEffect(() => {
    if (profileTab !== 'saved' || !result?.profile.viewerOwns) return;
    let active = true;
    setSavedLoading(true);
    setSavedError('');
    void Promise.all([
      fetch('/api/feed/saved', { cache: 'no-store' }).then(async (response) => {
        const data = await response.json() as { items?: { post: { id: string; title: string | null; body: string; authorName: string; categoryName: string } }[]; error?: string };
        if (!response.ok || !Array.isArray(data.items)) throw new Error(data.error ?? 'Saved posts could not be loaded.');
        return data.items.map(({ post }) => ({ id: post.id, title: post.title, body: post.body, authorName: post.authorName, categoryName: post.categoryName }));
      }),
      fetch('/api/feed/favourites', { cache: 'no-store' }).then(async (response) => {
        const data = await response.json() as { favourites?: { post: { id: string; title: string | null; body: string; authorName: string; categoryName: string } }[]; error?: string };
        if (!response.ok || !Array.isArray(data.favourites)) throw new Error(data.error ?? 'Favourite posts could not be loaded.');
        return data.favourites.map(({ post }) => ({ id: post.id, title: post.title, body: post.body, authorName: post.authorName, categoryName: post.categoryName }));
      }),
      fetch('/api/favourites?entityType=business', { cache: 'no-store' }).then(async (response) => {
        const data = await response.json() as { favourites?: { id: string; entityId: string; category: string; customLabel: string | null }[]; error?: string };
        if (!response.ok || !Array.isArray(data.favourites)) throw new Error(data.error ?? 'Favourite businesses could not be loaded.');
        return data.favourites.map((favourite) => ({ id: favourite.id, entityId: favourite.entityId, category: favourite.category, label: favourite.customLabel ?? 'Saved business' }));
      }),
    ]).then(([saved, favorites, businesses]) => {
      if (!active) return;
      setSavedPosts(saved);
      setFavoritePosts(favorites);
      setFavoriteBusinesses(businesses);
    }).catch((cause: unknown) => {
      if (active) setSavedError(cause instanceof Error ? cause.message : 'Saved items could not be loaded.');
    }).finally(() => { if (active) setSavedLoading(false); });
    return () => { active = false; };
  }, [profileTab, result?.profile.viewerOwns]);

  async function loadMoreConnections() {
    if (!connectionType || !connectionCursor || connectionLoading) return;
    setConnectionLoading(true);
    setConnectionError('');
    try {
      const query = new URLSearchParams({ type: connectionType, cursor: connectionCursor });
      const response = await fetch(`/api/profiles/user/${encodeURIComponent(id)}/connections?${query}`, { cache: 'no-store' });
      const data = await response.json() as { people?: Connection[]; nextCursor?: string | null; error?: string };
      if (!response.ok || !Array.isArray(data.people)) throw new Error(data.error ?? 'Connections could not be loaded.');
      setConnections((current) => [...current, ...data.people!]);
      setConnectionFollowing((current) => ({
        ...current,
        ...Object.fromEntries(data.people!.map((person) => [person.id, person.viewerFollowing ?? (connectionType === 'following' || connectionType === 'mutual_following')])),
      }));
      setConnectionCursor(data.nextCursor ?? null);
    } catch (cause) {
      setConnectionError(cause instanceof Error ? cause.message : 'Connections could not be loaded.');
    } finally { setConnectionLoading(false); }
  }

  async function loadMorePosts() {
    if (!postCursor || postLoading) return;
    setPostLoading(true);
    setPostError('');
    try {
      const query = new URLSearchParams({ cursor: postCursor });
      const response = await fetch(`/api/profiles/user/${encodeURIComponent(id)}?${query}`, { cache: 'no-store' });
      const data = await response.json() as { posts?: ProfilePost[]; nextPostCursor?: string | null; error?: string };
      if (!response.ok || !Array.isArray(data.posts)) throw new Error(data.error ?? 'More posts could not be loaded.');
      setResult((current) => current ? { ...current, posts: [...current.posts, ...data.posts!] } : current);
      setPostCursor(data.nextPostCursor ?? null);
    } catch (cause) {
      setPostError(cause instanceof Error ? cause.message : 'More posts could not be loaded.');
    } finally { setPostLoading(false); }
  }

  async function toggleFollowing() {
    if (!result || result.profile.viewerOwns || followPending) return;
    setFollowPending(true);
    setFollowError('');
    try {
      const response = await fetch(`/api/feed/follow${following ? `?followingId=${encodeURIComponent(result.profile.id)}` : ''}`, {
        method: following ? 'DELETE' : 'POST',
        ...(!following ? { headers: { 'content-type': 'application/json' }, body: JSON.stringify({ followingId: result.profile.id }) } : {}),
      });
      if (response.status === 401) {
        window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`);
        return;
      }
      const data = await response.json() as { following?: boolean; error?: string };
      if (!response.ok || typeof data.following !== 'boolean') throw new Error(data.error ?? 'Follow status could not be updated.');
      setFollowing(data.following);
      setResult((current) => current ? { ...current, profile: { ...current.profile, viewerFollowing: data.following!, followerCount: Math.max(0, current.profile.followerCount + (data.following ? 1 : -1)) } } : current);
    } catch (cause) {
      setFollowError(cause instanceof Error ? cause.message : 'Follow status could not be updated.');
    } finally { setFollowPending(false); }
  }

  async function toggleConnectionFollowing(person: Connection) {
    if (!profile.viewerAuthenticated || connectionFollowBusy) {
      if (!profile.viewerAuthenticated) window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`);
      return;
    }
    const isFollowing = connectionFollowing[person.id] ?? false;
    setConnectionFollowBusy(person.id);
    setConnectionError('');
    try {
      const response = await fetch(`/api/feed/follow${isFollowing ? `?followingId=${encodeURIComponent(person.id)}` : ''}`, {
        method: isFollowing ? 'DELETE' : 'POST',
        ...(!isFollowing ? { headers: { 'content-type': 'application/json' }, body: JSON.stringify({ followingId: person.id }) } : {}),
      });
      if (response.status === 401) {
        window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`);
        return;
      }
      const data = await response.json() as { following?: boolean; error?: string };
      if (!response.ok || typeof data.following !== 'boolean') throw new Error(data.error ?? 'Follow status could not be updated.');
      setConnectionFollowing((current) => ({ ...current, [person.id]: data.following! }));
    } catch (cause) {
      setConnectionError(cause instanceof Error ? cause.message : 'Follow status could not be updated.');
    } finally {
      setConnectionFollowBusy(null);
    }
  }

  async function shareProfile() {
    const url = `${window.location.origin}/u/${encodeURIComponent(profile.username)}`;
    setShareMessage('');
    try {
      if (navigator.share) {
        await navigator.share({ title: `${profile.fullName} on BidhaaLink`, url });
      } else {
        await navigator.clipboard.writeText(url);
        setShareMessage('Profile link copied.');
      }
    } catch (cause) {
      if (cause instanceof Error && cause.name === 'AbortError') return;
      setShareMessage('Profile link could not be shared. Try again.');
    }
  }

  async function togglePostVisibility(post: ProfilePost) {
    if (!result?.profile.viewerOwns || visibilityBusyId) return;
    const visibility = post.visibility === 'private' ? 'public' : 'private';
    setVisibilityBusyId(post.id);
    setVisibilityError('');
    try {
      const response = await fetch(`/api/feed/posts/${encodeURIComponent(post.id)}`, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ visibility }),
      });
      const data = await response.json() as { error?: string };
      if (response.status === 401) {
        window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`);
        return;
      }
      if (!response.ok) throw new Error(data.error ?? 'Post visibility could not be updated.');
      setResult((current) => current ? { ...current, posts: current.posts.map((item) => item.id === post.id ? { ...item, visibility } : item) } : current);
    } catch (cause) {
      setVisibilityError(cause instanceof Error ? cause.message : 'Post visibility could not be updated.');
    } finally { setVisibilityBusyId(null); }
  }

  async function saveContactVisibility(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!result?.profile.viewerOwns || contactSaving) return;
    setContactSaving(true);
    setContactError('');
    setContactMessage('');
    try {
      const response = await fetch('/api/account/profile', {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ showEmail, showPhone }),
      });
      const data = await response.json() as { profile?: { email: string | null; phoneE164: string | null; showEmail: boolean; showPhone: boolean }; error?: string };
      if (!response.ok || !data.profile) throw new Error(data.error ?? 'Contact visibility could not be saved.');
      setResult((current) => current ? { ...current, profile: { ...current.profile, email: data.profile!.email, phone: data.profile!.phoneE164, showEmail: data.profile!.showEmail, showPhone: data.profile!.showPhone } } : current);
      setContactMessage('Contact visibility saved.');
      setContactEditorOpen(false);
    } catch (cause) {
      setContactError(cause instanceof Error ? cause.message : 'Contact visibility could not be saved.');
    } finally { setContactSaving(false); }
  }

  async function confirmDeletePost() {
    if (!deletePost || deleteBusy) return;
    setDeleteBusy(true);
    setDeleteError('');
    try {
      const response = await fetch(`/api/feed/posts/${encodeURIComponent(deletePost.id)}`, { method: 'DELETE' });
      const data = await response.json() as { error?: string };
      if (response.status === 401) {
        window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`);
        return;
      }
      if (!response.ok) throw new Error(data.error ?? 'Post could not be deleted.');
      setResult((current) => current ? { ...current, posts: current.posts.filter((post) => post.id !== deletePost.id), profile: { ...current.profile, postCount: Math.max(0, current.profile.postCount - 1) } } : current);
      setDeletePost(null);
    } catch (cause) {
      setDeleteError(cause instanceof Error ? cause.message : 'Post could not be deleted.');
    } finally { setDeleteBusy(false); }
  }

  async function createStory(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (storyBusy || !result?.profile.viewerOwns) return;
    if (!storyText.trim() && !storyFile) {
      setStoryError('Write a short update or add a photo or video.');
      return;
    }
    setStoryBusy(true);
    setStoryError('');
    setStoryMessage('');
    try {
      let mediaUrl: string | undefined;
      let duration = 5;
      if (storyFile) {
        const extension = storyFile.name.split('.').at(-1)?.toLowerCase() ?? '';
        const image = ['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(extension) && storyFile.type.startsWith('image/');
        const video = ['mp4', 'webm', 'mov'].includes(extension) && storyFile.type.startsWith('video/');
        if (!image && !video) throw new Error('Choose a JPEG, PNG, WebP, GIF, MP4, WebM or MOV story.');
        if (storyFile.size > (video ? 100 : 20) * 1024 * 1024) throw new Error(`Stories can be up to ${video ? '100 MB' : '20 MB'}.`);
        if (video) {
          const seconds = await videoDuration(storyFile);
          if (!Number.isFinite(seconds) || seconds <= 0 || seconds > 30) throw new Error('Story videos can be up to 30 seconds.');
          duration = Math.max(3, Math.ceil(seconds));
        }
        const signResponse = await fetch('/api/feed/media/sign', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ contentType: storyFile.type, fileName: storyFile.name, size: storyFile.size }),
        });
        const signed = await signResponse.json() as { uploadUrl?: string; apiKey?: string; signature?: string; resourceType?: 'image' | 'video' | 'raw'; publicId?: string; parameters?: Record<string, string>; error?: string };
        if (signResponse.status === 401) { window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`); return; }
        if (!signResponse.ok || !signed.uploadUrl || !signed.apiKey || !signed.signature || !signed.publicId || !signed.parameters || signed.resourceType !== (video ? 'video' : 'image')) throw new Error(signed.error ?? 'Story upload could not be prepared.');
        const uploadedId = await uploadSocialAsset({ uploadUrl: signed.uploadUrl, file: storyFile, apiKey: signed.apiKey, signature: signed.signature, parameters: signed.parameters });
        if (uploadedId !== signed.publicId) throw new Error('Story media could not be verified.');
        const confirmResponse = await fetch('/api/feed/media/confirm', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ publicId: uploadedId, resourceType: signed.resourceType }),
        });
        const confirmed = await confirmResponse.json() as { mediaUrl?: string; error?: string };
        if (!confirmResponse.ok || !confirmed.mediaUrl) throw new Error(confirmed.error ?? 'Story media could not be verified.');
        mediaUrl = confirmed.mediaUrl;
      }
      const response = await fetch('/api/feed/stories', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...(mediaUrl ? { mediaUrl } : {}), text: storyText.trim(), duration }),
      });
      const data = await response.json() as { story?: ProfileStory; error?: string };
      if (response.status === 401) { window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname)}`); return; }
      if (!response.ok || !data.story) throw new Error(data.error ?? 'Story could not be shared.');
      setResult((current) => current ? { ...current, stories: [data.story!, ...(current.stories ?? [])] } : current);
      setStoryText('');
      setStoryFile(null);
      if (storyFileRef.current) storyFileRef.current.value = '';
      setStoryMessage('Your story is live for 24 hours.');
      setStoryComposerOpen(false);
    } catch (cause) {
      setStoryError(cause instanceof Error ? cause.message : 'Story could not be shared.');
    } finally { setStoryBusy(false); }
  }

  if (loading) return <section className="customer-profile-page profile-loading"><p role="status">Loading profile…</p></section>;
  if (error) return <section className="customer-profile-page profile-error"><p role="alert">{error}</p><button type="button" onClick={() => setRetry((value) => value + 1)}>Try again</button></section>;
  if (!result) return <section className="customer-profile-page profile-error"><p role="status">This profile is not available.</p></section>;

  const { profile } = result;
  const stories = result.stories ?? [];
  const visiblePosts = result.posts
    .filter((post) => post.visibility !== 'private' || profile.viewerOwns)
    .filter((post) => profileTab !== 'vault' || post.visibility === 'private')
    .filter((post) => profileTab !== 'uploads' || post.format !== 'text' && post.format !== 'article')
    .filter((post) => postMatchesFilter(post, postFilter));
  const connectionTitle = connectionType === 'followers' ? 'Followers' : connectionType === 'following' ? 'Following' : connectionType === 'mutual_followers' ? 'Shared followers' : 'Shared following';
  const connectionTypeLabel = (person: Connection) => person.type === 'business' ? `${person.category ?? 'Business'} business` : `@${person.username}`;
  const filteredConnections = connections.filter((person) => `${person.name} ${person.username ?? ''} ${person.category ?? ''}`.toLowerCase().includes(connectionSearch.trim().toLowerCase()));
  const completionItems = [
    { complete: Boolean(profile.avatarUrl), label: 'a profile photo' },
    { complete: Boolean(profile.bio.trim()), label: 'a short bio' },
    { complete: Boolean(profile.location), label: 'your location' },
    { complete: profile.listingCount > 0, label: 'your first business listing' },
  ];
  const missingCompletionItems = completionItems.filter((item) => !item.complete);
  const profileCompletion = completionItems.length - missingCompletionItems.length;
  const completionMessage = missingCompletionItems.length
    ? `Add ${missingCompletionItems.map((item) => item.label).join(', ')} to help people find you.`
    : 'Your profile is ready for people to discover.';
  const profileTabs: readonly { id: ProfileTab; label: string; icon: 'grid' | 'image' | 'link' | 'file' | 'lock' | 'bookmark' | 'followers' | 'settings' }[] = [
    { id: 'business', label: 'Business', icon: 'link' },
    { id: 'posts', label: 'Posts', icon: 'grid' },
    { id: 'uploads', label: 'Uploads', icon: 'file' },
    { id: 'stories', label: 'Stories', icon: 'image' },
    ...(profile.viewerOwns ? [{ id: 'vault' as const, label: 'Private / Vault', icon: 'lock' as const }] : []),
    ...(profile.viewerOwns ? [{ id: 'saved' as const, label: 'Saved / Favorites', icon: 'bookmark' as const }] : []),
    { id: 'connections', label: 'Connections', icon: 'followers' },
    ...(profile.viewerOwns ? [{ id: 'settings' as const, label: 'Settings & Privacy', icon: 'settings' as const }] : []),
  ];

  return <section className="customer-profile-page profile-experience" aria-labelledby="customer-profile-title">
    <header className="profile-hero">
      <nav className="profile-top-actions" aria-label="Profile actions">
        <button type="button" onClick={() => { setProfileTab('connections'); setConnectionType('followers'); }}><FeedIcon name="followers"/><span>Connections</span></button>
        <Link href={`/u/${encodeURIComponent(profile.username)}`} aria-label="View public profile"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg><span>Public view</span></Link>
        {profile.viewerOwns && <Link href="/settings" aria-label="More profile settings"><FeedIcon name="more"/><span>More</span></Link>}
      </nav>
      <div className="profile-marquee" aria-label={profile.viewerOwns ? 'Your BidhaaLink space' : 'BidhaaLink profile'}>
        <div className="profile-marquee-track" aria-hidden="true"><span>YOUR BIDHAALINK SPACE&nbsp;&nbsp;·&nbsp;&nbsp;</span><span>YOUR BIDHAALINK SPACE&nbsp;&nbsp;·&nbsp;&nbsp;</span></div>
      </div>
      <div className="profile-hero-main profile-hero-centered">
        <div className="profile-avatar-wrap">
          <span className="customer-profile-avatar profile-avatar" aria-hidden="true">{profile.avatarUrl ? <img src={profile.avatarUrl} alt="" width="104" height="104" fetchPriority="high" decoding="async"/> : profile.fullName.slice(0, 1).toUpperCase()}</span>
          {profile.viewerOwns && <Link className="profile-avatar-edit" href="/settings#profile-photo" aria-label="Change profile photo"><FeedIcon name="camera"/></Link>}
        </div>
        <div className="profile-identity">
          <h1 id="customer-profile-title">{profile.fullName}</h1>
          <p className="profile-handle">@{profile.username}</p>
          {profile.bio && <p className="profile-bio">{profile.bio}</p>}
          {profile.location && <p className="profile-location"><FeedIcon name="location"/>{profile.location}</p>}
        </div>
        <div className="profile-hero-actions">
          {profile.viewerOwns
            ? <Link className="profile-secondary-action" href="/settings"><FeedIcon name="settings"/>Edit profile</Link>
            : <button className="profile-primary-action" type="button" aria-pressed={following} disabled={followPending} onClick={() => void toggleFollowing()}><FeedIcon name={following ? 'following' : 'follow'}/>{followPending ? 'Updating…' : following ? 'Following' : 'Follow'}</button>}
          <button className="profile-share-action" type="button" onClick={() => void shareProfile()}><FeedIcon name="share"/>Share profile</button>
          {profile.viewerOwns && <Link className="profile-create-compact" href="/create"><FeedIcon name="plus"/>Add / Upload</Link>}
          {followError && <p role="alert">{followError}</p>}
          {shareMessage && <p role="status">{shareMessage}</p>}
        </div>
      </div>
      <section className="profile-contact-block" aria-labelledby="profile-contact-heading">
        <div className="profile-contact-heading"><h2 id="profile-contact-heading">Contact</h2>{profile.viewerOwns && <button type="button" onClick={() => { setShowEmail(profile.showEmail ?? false); setShowPhone(profile.showPhone ?? false); setContactError(''); setContactMessage(''); setContactEditorOpen(true); }}>Edit</button>}</div>
        <div className="profile-contact-list" aria-label="Public contact details">
          {profile.email && (!profile.viewerOwns || showEmail) && <a href={`mailto:${profile.email}`}><FeedIcon name="mail"/><span>Email</span></a>}
          {profile.phone && (!profile.viewerOwns || showPhone) && <a href={`tel:${profile.phone}`}><FeedIcon name="phone"/><span>Phone</span></a>}
          {profile.phone && (!profile.viewerOwns || showPhone) && <a href={`https://wa.me/${profile.phone.replace(/\D/gu, '')}`} target="_blank" rel="noopener noreferrer"><FeedIcon name="message"/><span>WhatsApp</span></a>}
          {(!profile.email || profile.viewerOwns && !showEmail) && (!profile.phone || profile.viewerOwns && !showPhone) && <p>{profile.viewerOwns ? 'Choose which contact details to show on your public profile.' : 'No public contact details.'}</p>}
        </div>
        {contactMessage && <p className="profile-inline-success" role="status">{contactMessage}</p>}
      </section>
      <div className="profile-stats" aria-label="Profile activity">
        <button type="button" onClick={() => { setProfileTab('connections'); setConnectionType('followers'); }}><strong>{profile.followerCount || 'New'}</strong><span>Followers</span></button>
        <button type="button" onClick={() => { setProfileTab('connections'); setConnectionType('following'); }}><strong>{profile.followingCount || 'New'}</strong><span>Following</span></button>
        <div><strong>{profile.postCount}</strong><span>Posts</span></div>
        <button type="button" onClick={() => setProfileTab('business')}><strong>{profile.listingCount || 'New'}</strong><span>Listings</span></button>
        <div><strong>{profile.likesCount || 'New'}</strong><span>Likes</span></div>
      </div>
      {profile.viewerOwns && !completionDismissed && <div className="profile-completion" aria-label={`Profile completion ${profileCompletion} of 4`}>
        <span className="profile-completion-ring" style={{ '--completion': `${profileCompletion * 25}%` } as React.CSSProperties}>{profileCompletion}/4</span>
        <span><strong>Profile completion</strong><small>{completionMessage}</small></span>
        <button type="button" aria-label="Dismiss profile completion" onClick={() => setCompletionDismissed(true)}><FeedIcon name="close"/></button>
      </div>}
    </header>

    {contactEditorOpen && <div className="profile-dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget && !contactSaving) setContactEditorOpen(false); }}>
      <form ref={contactDialogRef} className="profile-dialog" role="dialog" aria-modal="true" aria-labelledby="profile-contact-dialog-title" onKeyDown={containContactDialogFocus} onSubmit={(event) => void saveContactVisibility(event)}>
        <button className="profile-dialog-close" type="button" aria-label="Close contact settings" onClick={() => setContactEditorOpen(false)}><FeedIcon name="close"/></button>
        <p className="profile-kicker">Public profile</p><h2 id="profile-contact-dialog-title">Contact visibility</h2>
        <p>Choose which saved contact details visitors can see. Your phone setting also controls WhatsApp visibility.</p>
        <label><span><strong>Show email</strong><small>{profile.email ?? 'Add an email from Account settings first.'}</small></span><input type="checkbox" checked={showEmail} disabled={!profile.email} onChange={(event) => setShowEmail(event.target.checked)}/></label>
        <label><span><strong>Show phone and WhatsApp</strong><small>{profile.phone ?? 'Add a phone number from Account settings first.'}</small></span><input type="checkbox" checked={showPhone} disabled={!profile.phone} onChange={(event) => setShowPhone(event.target.checked)}/></label>
        {contactError && <p className="profile-dialog-error" role="alert">{contactError}</p>}
        <div className="profile-dialog-actions"><Link href="/settings#contact-privacy-settings">Manage contact privacy</Link><button type="button" onClick={() => setContactEditorOpen(false)}>Cancel</button><button type="submit" disabled={contactSaving}>{contactSaving ? 'Saving…' : 'Save visibility'}</button></div>
      </form>
    </div>}

    <nav className="profile-content-tabs" role="tablist" aria-label="Profile content">
      {profileTabs.map((tab) => <button key={tab.id} type="button" role="tab" id={`profile-tab-${tab.id}`} aria-selected={profileTab === tab.id} aria-controls={`profile-panel-${tab.id}`} onClick={() => { setProfileTab(tab.id); if (tab.id === 'connections' && !connectionType) setConnectionType('followers'); }}><FeedIcon name={tab.icon}/><span>{tab.label}</span></button>)}
    </nav>

    <section className="profile-stories-section" id="profile-panel-stories" role="tabpanel" aria-labelledby="profile-tab-stories" hidden={profileTab !== 'stories'}>
      <div className="profile-section-heading"><div><p className="profile-kicker">Little moments, here for a day</p><h2 id="profile-stories-title">Stories</h2></div>{profile.viewerOwns && <button className="profile-story-add" type="button" onClick={() => { setStoryComposerOpen((open) => !open); setStoryError(''); }}><FeedIcon name="plus"/><span>Add story</span></button>}</div>
      <div className="profile-story-rail">
        {profile.viewerOwns && <button className="profile-story-add-card" type="button" onClick={() => setStoryComposerOpen(true)}><span className="profile-story-add-avatar"><FeedIcon name="plus"/></span><span>Your story</span></button>}
        {stories.map((story) => <button className="profile-story-item" type="button" key={story.id} onClick={() => setSelectedStory(story)}>
          <span className="profile-story-ring"><span className="profile-story-avatar">{profile.avatarUrl ? <img src={profile.avatarUrl} alt="" width="56" height="56" loading="lazy" decoding="async"/> : profile.fullName.slice(0, 1).toUpperCase()}</span></span>
          <span>{profile.viewerOwns ? 'Your update' : profile.fullName.split(' ')[0]}</span>
        </button>)}
        {!profile.viewerOwns && stories.length === 0 && <p className="profile-story-empty">No recent stories.</p>}
      </div>
      {storyComposerOpen && profile.viewerOwns && <form className="profile-story-composer" onSubmit={(event) => void createStory(event)}>
        <label htmlFor="profile-story-copy">Share a short moment <span className="auth-optional">optional with media</span><textarea id="profile-story-copy" maxLength={240} value={storyText} onChange={(event) => setStoryText(event.target.value)} placeholder="A small update for your community" /></label>
        <div className="profile-story-composer-controls"><label className="profile-story-file"><FeedIcon name="image"/><span>{storyFile ? storyFile.name : 'Add photo or short video'}</span><input ref={storyFileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime,.mov" onChange={(event) => setStoryFile(event.target.files?.[0] ?? null)} /></label>{storyFile && <button type="button" onClick={() => { setStoryFile(null); if (storyFileRef.current) storyFileRef.current.value = ''; }}>Remove</button>}<button className="profile-primary-action" type="submit" disabled={storyBusy}>{storyBusy ? 'Sharing…' : 'Share story'}</button><button type="button" onClick={() => setStoryComposerOpen(false)}>Cancel</button></div>
        <small>Photo up to 20 MB. Video up to 30 seconds and 100 MB. Stories expire after 24 hours.</small>
        {storyError && <p role="alert">{storyError}</p>}
      </form>}
      {storyMessage && <p className="profile-story-success" role="status">{storyMessage}</p>}
    </section>

    <section className="profile-connections-section" id="profile-panel-connections" role="tabpanel" aria-labelledby="profile-tab-connections" hidden={profileTab !== 'connections'}>
      <div className="profile-section-heading"><div><p className="profile-kicker">People and places</p><h2 id="profile-connections-title">Connections</h2></div></div>
      <nav className="profile-connection-tabs" aria-label="Connection lists">
        <button type="button" aria-pressed={connectionType === 'followers'} onClick={() => setConnectionType((current) => current === 'followers' ? null : 'followers')}><FeedIcon name="followers"/>Followers</button>
        <button type="button" aria-pressed={connectionType === 'following'} onClick={() => setConnectionType((current) => current === 'following' ? null : 'following')}><FeedIcon name="following"/>Following</button>
        {profile.viewerAuthenticated && !profile.viewerOwns && <>
          <button type="button" aria-pressed={connectionType === 'mutual_followers'} onClick={() => setConnectionType((current) => current === 'mutual_followers' ? null : 'mutual_followers')}><FeedIcon name="mutual"/>Shared followers</button>
          <button type="button" aria-pressed={connectionType === 'mutual_following'} onClick={() => setConnectionType((current) => current === 'mutual_following' ? null : 'mutual_following')}><FeedIcon name="mutual"/>Shared following</button>
        </>}
      </nav>
      {connectionType && <section className="profile-connection-list" aria-label={connectionTitle}>
        <h3>{connectionTitle}</h3>
        <label className="profile-connection-search"><FeedIcon name="search"/><span className="sr-only">Search connections</span><input type="search" value={connectionSearch} onChange={(event) => setConnectionSearch(event.target.value)} placeholder="Search connections" /></label>
        {connectionLoading && <p role="status">Loading connections…</p>}
        {connectionError && <p role="alert">{connectionError}</p>}
        {!connectionLoading && !connectionError && connections.length === 0 && <p>{connectionType.startsWith('mutual') ? 'No shared connections yet.' : 'No connections to show yet.'}</p>}
        {!connectionLoading && connections.length > 0 && filteredConnections.length === 0 && <p>No connections match your search.</p>}
        {filteredConnections.map((person) => <div className="profile-connection-person" key={`${person.type}:${person.id}`}>
          <Link className="profile-connection-link" href={connectionHref(person)}>
            <span className="profile-connection-avatar">{person.avatarUrl ? <img src={person.avatarUrl} alt="" width="42" height="42" loading="lazy" decoding="async"/> : person.type === 'business' ? <FeedIcon name="link"/> : person.name.slice(0, 1).toUpperCase()}</span>
            <span className="profile-connection-details"><strong>{person.name}</strong><small>{connectionTypeLabel(person)}</small></span>
          </Link>
          {profile.viewerAuthenticated && <button className="profile-connection-follow" type="button" aria-pressed={connectionFollowing[person.id] ?? person.viewerFollowing ?? false} disabled={connectionFollowBusy !== null} onClick={() => void toggleConnectionFollowing(person)}>{connectionFollowBusy === person.id ? 'Updating…' : connectionFollowing[person.id] ?? person.viewerFollowing ? 'Following' : 'Follow'}</button>}
        </div>)}
        {connectionCursor && <button className="profile-load-more" type="button" disabled={connectionLoading} onClick={() => void loadMoreConnections()}>{connectionLoading ? 'Loading…' : 'Show more'}</button>}
      </section>}
    </section>

    <section className="profile-posts-section" id="profile-panel-posts" role="tabpanel" aria-labelledby="profile-tab-posts" hidden={profileTab !== 'posts' && profileTab !== 'uploads' && profileTab !== 'vault'}>
      <div className="profile-section-heading profile-posts-heading"><div><p className="profile-kicker">{profile.viewerOwns ? 'Your moments and finds' : 'From this profile'}</p><h2 id="profile-posts-title">{profileTab === 'vault' ? 'Private / Vault' : profileTab === 'uploads' ? 'Uploads' : 'Posts'}</h2></div>{profile.viewerOwns && <Link className="profile-create-compact" href="/create"><FeedIcon name="plus"/>Create post</Link>}</div>
      <div className="profile-post-controls">
        <nav className="profile-post-filters" aria-label="Filter profile posts">{([{ id: 'all', label: 'All' }, { id: 'photos', label: 'Photos' }, { id: 'videos', label: 'Videos' }, { id: 'files', label: 'Audio & files' }] as const).map((filter) => <button type="button" key={filter.id} aria-pressed={postFilter === filter.id} onClick={() => setPostFilter(filter.id)}>{filter.label}</button>)}</nav>
        <div className="profile-post-views" role="group" aria-label="Post layout"><button type="button" aria-label="Grid view" aria-pressed={view === 'grid'} onClick={() => setView('grid')}><FeedIcon name="grid"/></button><button type="button" aria-label="Feed view" aria-pressed={view === 'feed'} onClick={() => setView('feed')}><FeedIcon name="list"/></button></div>
      </div>
      {postError && <p className="profile-inline-error" role="alert">{postError}</p>}
      {visiblePosts.length === 0 && !loading
        ? <p className="profile-post-empty">{result.posts.length ? 'No posts in this view yet.' : profile.viewerOwns ? 'Your profile is ready. Share your first post when you’re ready.' : 'No posts are available to show.'}</p>
        : <div className={view === 'grid' ? 'profile-post-grid' : 'profile-post-feed'}>
          {visiblePosts.map((post) => {
            const mediaUrls = validMediaUrls(post);
            const firstMedia = mediaUrls[0];
            const isVideo = post.format === 'video';
            const isAudio = post.format === 'audio';
            const isFile = post.format === 'file';
            return <article className={`profile-post-card ${view === 'feed' ? 'is-feed-view' : 'is-grid-view'}`} key={post.id}>
              {post.visibility === 'private' && profile.viewerOwns && <span className="profile-post-private"><FeedIcon name="lock"/>Only you</span>}
              {post.title && <h3>{post.title}</h3>}
              {firstMedia && isVideo
                ? <video className="profile-post-media" src={firstMedia} controls playsInline muted={view === 'grid'} preload="none" aria-label={post.mediaAlt ?? 'Profile video'} />
                : firstMedia && isAudio
                  ? <audio className="profile-post-audio" src={firstMedia} controls preload="none" aria-label={post.title ?? 'Profile audio'} />
                  : firstMedia && isFile
                    ? <a className="profile-post-file" href={firstMedia} target="_blank" rel="noopener noreferrer"><FeedIcon name="file"/>Open attached file</a>
                    : firstMedia
                      ? <img className="profile-post-media" src={firstMedia} alt={post.mediaAlt ?? ''} loading="lazy" decoding="async" />
                      : <div className="profile-post-text-art"><FeedIcon name="sparkle"/><p>{post.body}</p></div>}
              {mediaUrls.length > 1 && <span className="profile-post-media-count">{mediaUrls.length} items</span>}
              {view === 'feed' && post.body && firstMedia && <p className="profile-post-caption">{post.body}</p>}
              <time dateTime={post.createdAt}>{new Intl.DateTimeFormat('en-KE', { dateStyle: 'medium' }).format(new Date(post.createdAt))}</time>
              {profile.viewerOwns && <details className="profile-post-menu">
                <summary aria-label={`Post options for ${post.title ?? 'post'}`}><FeedIcon name="more"/></summary>
                <div role="menu" aria-label="Post actions">
                  <Link role="menuitem" href={`/create?edit=${encodeURIComponent(post.id)}`}>Edit post</Link>
                  <button role="menuitem" type="button" disabled={visibilityBusyId === post.id} onClick={() => void togglePostVisibility(post)}>{visibilityBusyId === post.id ? 'Saving…' : post.visibility === 'private' ? 'Make public' : 'Hide post'}</button>
                  <button role="menuitem" type="button" onClick={() => { setDeleteError(''); setDeletePost(post); }}>Delete post</button>
                </div>
              </details>}
            </article>;
          })}
        </div>}
      {postCursor && <button className="profile-load-more" type="button" disabled={postLoading} onClick={() => void loadMorePosts()}>{postLoading ? 'Loading…' : 'Load more posts'}</button>}
      {visibilityError && <p className="profile-inline-error" role="alert">{visibilityError}</p>}
    </section>

    {deletePost && <div className="profile-dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget && !deleteBusy) setDeletePost(null); }}>
      <section className="profile-dialog profile-delete-dialog" role="dialog" aria-modal="true" aria-labelledby="profile-delete-title">
        <p className="profile-kicker">Post management</p><h2 id="profile-delete-title">Delete this post?</h2>
        <p>This will remove the post from your profile and archive it.</p>
        {deleteError && <p className="profile-dialog-error" role="alert">{deleteError}</p>}
        <div className="profile-dialog-actions"><button type="button" disabled={deleteBusy} onClick={() => setDeletePost(null)}>Cancel</button><button type="button" className="profile-destructive-action" disabled={deleteBusy} onClick={() => void confirmDeletePost()}>{deleteBusy ? 'Deleting…' : 'Delete post'}</button></div>
      </section>
    </div>}

    <section className="profile-hub-panel profile-business-panel" id="profile-panel-business" role="tabpanel" aria-labelledby="profile-tab-business" hidden={profileTab !== 'business'}>
      <div className="profile-section-heading"><div><p className="profile-kicker">Business / Marketplace</p><h2>{profile.viewerOwns ? 'Your listings' : 'Businesses from this profile'}</h2></div>{profile.viewerOwns && <Link className="profile-secondary-action" href="/dashboard">Manage workspace<FeedIcon name="arrow"/></Link>}</div>
      {result.businesses?.length ? <div className="profile-business-grid">{result.businesses.map((business) => <article className="profile-business-card" key={business.id}>
        <span className="profile-business-icon"><FeedIcon name="link"/></span><div><h3>{business.name}</h3><p>{business.category.replace(/[-_]/gu, ' ')} · {business.location}</p><small>{business.isPublished ? 'Published' : 'Not listed'} · {business.availability.replace(/_/gu, ' ')}</small></div>
        <Link href={`/businesses/${encodeURIComponent(business.category)}/${encodeURIComponent(business.id)}`}>View listing</Link>
      </article>)}</div> : <div className="profile-hub-empty"><p>{profile.viewerOwns ? 'No business listings are connected to this profile yet.' : 'No public business listings are available.'}</p>{profile.viewerOwns && <Link href="/business/register">Register a business<FeedIcon name="arrow"/></Link>}</div>}
      <Link className="profile-hub-secondary" href="/businesses">Visit BidhaaLink Marketplace<FeedIcon name="arrow"/></Link>
    </section>

    <section className="profile-hub-panel profile-saved-panel" id="profile-panel-saved" role="tabpanel" aria-labelledby="profile-tab-saved" hidden={profileTab !== 'saved'}>
      <div className="profile-section-heading"><div><p className="profile-kicker">Your library</p><h2>Saved &amp; Favorites</h2></div></div>
      {savedLoading ? <p role="status">Loading saved items…</p> : savedError ? <p role="alert">{savedError}</p> : <>
        <section className="profile-saved-group" aria-labelledby="saved-posts-heading"><h3 id="saved-posts-heading">Saved posts</h3>
          {savedPosts.length ? <div className="profile-saved-grid">{savedPosts.map((post) => <Link className="profile-saved-card" href={`/feed/${encodeURIComponent(post.id)}`} key={`saved:${post.id}`}><small>{post.categoryName} · {post.authorName}</small><strong>{post.title ?? post.body.slice(0, 100) ?? 'Post'}</strong></Link>)}</div> : <p>No saved posts yet.</p>}
        </section>
        <section className="profile-saved-group" aria-labelledby="favorite-posts-heading"><h3 id="favorite-posts-heading">Favorite posts</h3>
          {favoritePosts.length ? <div className="profile-saved-grid">{favoritePosts.map((post) => <Link className="profile-saved-card" href={`/feed/${encodeURIComponent(post.id)}`} key={`favorite:${post.id}`}><small>{post.categoryName} · {post.authorName}</small><strong>{post.title ?? post.body.slice(0, 100) ?? 'Post'}</strong></Link>)}</div> : <p>No favorite posts yet.</p>}
        </section>
        <section className="profile-saved-group" aria-labelledby="favorite-businesses-heading"><h3 id="favorite-businesses-heading">Favorite businesses</h3>
          {favoriteBusinesses.length ? <div className="profile-hub-links">{favoriteBusinesses.map((business) => <Link href={`/businesses/${encodeURIComponent(business.category)}/${encodeURIComponent(business.entityId)}`} key={business.id}>{business.label}<FeedIcon name="arrow"/></Link>)}</div> : <p>No favorite businesses yet.</p>}
        </section>
      </>}
    </section>

    <section className="profile-hub-panel profile-settings-panel" id="profile-panel-settings" role="tabpanel" aria-labelledby="profile-tab-settings" hidden={profileTab !== 'settings'}>
      <div className="profile-section-heading"><div><p className="profile-kicker">Your account</p><h2>Settings &amp; Privacy</h2></div></div>
      <div className="profile-settings-links">
        <Link href="/settings#manage-account-settings">Account details<FeedIcon name="arrow"/></Link>
        <Link href="/settings#public-profile-settings">Profile and avatar<FeedIcon name="arrow"/></Link>
        <Link href="/settings#contact-privacy-settings">Contact privacy<FeedIcon name="arrow"/></Link>
        <Link href="/settings#location-privacy-settings">Location privacy<FeedIcon name="arrow"/></Link>
        <Link href="/settings#blocked-accounts-settings">Blocked accounts<FeedIcon name="arrow"/></Link>
        <Link href="/settings#muted-accounts-settings">Muted accounts<FeedIcon name="arrow"/></Link>
        <Link href="/settings#support-settings">Support and help<FeedIcon name="arrow"/></Link>
        <Link href="/settings#about-settings">Policies and about<FeedIcon name="arrow"/></Link>
        <Link href="/settings#login-settings">Login and log out<FeedIcon name="arrow"/></Link>
      </div>
    </section>

    {selectedStory && <div className="profile-story-viewer" role="dialog" aria-modal="true" aria-label="Story" onClick={() => setSelectedStory(null)}>
      <div className="profile-story-viewer-card" onClick={(event) => event.stopPropagation()}>
        <button className="profile-story-close" type="button" aria-label="Close story" onClick={() => setSelectedStory(null)}><FeedIcon name="close"/></button>
        {selectedStory.mediaUrl && /\.(?:mp4|webm|mov)(?:$|\?)/iu.test(selectedStory.mediaUrl)
          ? <video src={selectedStory.mediaUrl} controls playsInline autoPlay preload="metadata" />
          : selectedStory.mediaUrl && <img src={selectedStory.mediaUrl} alt="Story from this profile" />}
        {selectedStory.text && <p>{selectedStory.text}</p>}
        <small>Shared {new Intl.DateTimeFormat('en-KE', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(selectedStory.createdAt))}</small>
      </div>
    </div>}
  </section>;
}

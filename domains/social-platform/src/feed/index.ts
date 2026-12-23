export type SocialAuthorKind = 'user' | 'business' | 'institution';
export type SocialPostFormat = 'text' | 'photo' | 'video' | 'audio' | 'file' | 'article';
export type SocialPostVisibility = 'public' | 'authorized' | 'private';
export type SocialPostStatus = 'draft' | 'published' | 'archived';
export type SocialCardType =
  | 'user-post'
  | 'product'
  | 'service'
  | 'job'
  | 'event'
  | 'property'
  | 'article'
  | 'scholarship'
  | 'course'
  | 'produce'
  | 'equipment'
  | 'reel'
  | 'live'
  | 'story';

export interface SocialFeedActor {
  readonly subjectId: string;
  readonly role: 'user' | 'business' | 'institution';
  readonly authorized: boolean;
}

export interface SocialFeedPostInput {
  readonly id: string;
  readonly authorName: string;
  readonly authorKind: SocialAuthorKind;
  readonly cardType?: SocialCardType;
  readonly format: SocialPostFormat;
  readonly category: string;
  readonly body: string;
  readonly title?: string;
  readonly mediaUrl?: string;
  readonly mediaAlt?: string;
  readonly visibility?: SocialPostVisibility;
  readonly status?: SocialPostStatus;
  readonly locationLabel?: string;
  readonly landmark?: string;
}

export interface SocialFeedPost extends SocialFeedPostInput {
  readonly authorId: string;
  readonly authorVerified: boolean;
  readonly visibility: SocialPostVisibility;
  readonly status: SocialPostStatus;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export function createSocialFeedPost(
  actor: SocialFeedActor,
  input: SocialFeedPostInput,
): SocialFeedPost {
  if (!actor.authorized) {
    throw new Error('Unauthorized: a trusted author identity is required');
  }
  if (!input.authorName.trim()) {
    throw new Error('Author name is required');
  }
  if (!input.body.trim()) {
    throw new Error('Post body is required');
  }
  if (!input.category.trim()) {
    throw new Error('Post category is required');
  }

  const now = new Date(0).toISOString();
  return {
    ...input,
    authorId: actor.subjectId,
    authorVerified: actor.role !== 'user',
    visibility: input.visibility ?? 'public',
    status: input.status ?? 'draft',
    createdAt: now,
    updatedAt: now,
  };
}

export function filterPublicSocialFeed<T extends { status: string; visibility: string }>(
  posts: readonly T[],
): T[] {
  return posts.filter((post) => post.status === 'published' && post.visibility === 'public');
}

export function filterSocialFeedByCategory<
  T extends { status: string; visibility: string; category: string },
>(
  posts: readonly T[],
  category: string,
): T[] {
  return filterPublicSocialFeed(posts).filter(
    (post) => category === 'all' || post.category === category,
  );
}

export function isCalmFeedBatchSize(limit: number): boolean {
  return Number.isInteger(limit) && limit >= 1 && limit <= 50;
}

export function isSafeSocialFeedRoute(href: string): boolean {
  return href.startsWith('/') && !href.startsWith('//') &&
    !href.includes('\\') && !href.includes('\n');
}

export function createSocialFeedCardLinks(
  postId: string,
  authorId: string,
  business?: { readonly id: string; readonly category: string },
): {
  readonly profileHref: string;
  readonly detailHref: string;
} {
  if (!postId.trim() || !authorId.trim()) {
    throw new TypeError('Post and author identifiers are required');
  }
  if (business && (!business.id.trim() || !business.category.trim())) {
    throw new TypeError('Business identifier and category are required');
  }
  return Object.freeze({
    profileHref: business
      ? business.category === 'health'
        ? `/health/facility/${encodeURIComponent(business.id)}`
        : `/businesses/${encodeURIComponent(business.category)}/${encodeURIComponent(business.id)}`
      : `/profile/${encodeURIComponent(authorId)}`,
    detailHref: `/feed/${encodeURIComponent(postId)}`,
  });
}

export function buildSocialFeedReturnContext(href: string, scrollY: number): {
  readonly href: string;
  readonly scrollY: number;
} {
  if (!isSafeSocialFeedRoute(href)) {
    throw new TypeError('Feed return href must be a safe rooted route');
  }
  if (!Number.isFinite(scrollY) || scrollY < 0) {
    throw new TypeError('Valid scroll position is required');
  }
  return Object.freeze({ href, scrollY });
}

export function getNearestSocialFeedSnapPoint(scrollTop: number, snapPoints: readonly number[]): number {
  if (!Number.isFinite(scrollTop) || scrollTop < 0
    || snapPoints.some((point) => !Number.isFinite(point) || point < 0)) {
    throw new TypeError('Feed scroll positions must be finite non-negative numbers');
  }
  return snapPoints.reduce((nearest, point) => (
    Math.abs(point - scrollTop) < Math.abs(nearest - scrollTop) ? point : nearest
  ), snapPoints[0] ?? scrollTop);
}

const SOCIAL_CARD_TYPES = new Set<SocialCardType>([
  'user-post',
  'product',
  'service',
  'job',
  'event',
  'property',
  'article',
  'scholarship',
  'course',
  'produce',
  'equipment',
  'reel',
  'live',
  'story',
]);

export function isSupportedSocialCardType(value: string): value is SocialCardType {
  return SOCIAL_CARD_TYPES.has(value as SocialCardType);
}

export function getSocialCardActions(cardType: SocialCardType): readonly string[] {
  const social = ['like', 'comment', 'share', 'favourite', 'save', 'more'];
  if (cardType === 'product' || cardType === 'equipment') return Object.freeze([...social, 'cart', 'talk']);
  if (cardType === 'service') return Object.freeze([...social, 'book', 'talk']);
  if (cardType === 'job' || cardType === 'scholarship' || cardType === 'course') return Object.freeze([...social, 'apply', 'talk']);
  if (cardType === 'event') return Object.freeze([...social, 'buy', 'talk', 'rsvp']);
  if (cardType === 'property') return Object.freeze([...social, 'view', 'talk']);
  if (cardType === 'article') return Object.freeze([...social, 'read', 'talk']);
  if (cardType === 'produce') return Object.freeze([...social, 'talk', 'call']);
  return Object.freeze(social);
}

export function getSocialCardMenuActions(): readonly string[] {
  return Object.freeze([
    'not-interested',
    'report',
    'block',
    'mute',
    'follow',
    'unfollow',
  ]);
}

const CATEGORY_CONTENT_TYPES: Readonly<Record<string, readonly string[]>> = Object.freeze({
  health: Object.freeze(['HealthTip', 'FacilityAnnouncement', 'FreeServiceAnnouncement', 'HealthWarning', 'HealthCamp', 'MedicalVideo', 'ServicePromotion', 'ProductPromotion']),
  'education-training': Object.freeze(['CourseAnnouncement', 'InstitutionNews', 'StudentAchievement', 'GraduationAnnouncement', 'ScholarshipAnnouncement', 'EventAnnouncement', 'CoursePromotion', 'AttachmentAnnouncement', 'JobAnnouncement']),
  agriculture: Object.freeze(['HarvestUpdate', 'FarmStory', 'InputPromotion', 'MarketPrice', 'WeatherAlert', 'DiseaseAlert', 'EquipmentForSale', 'ProduceForSale', 'TrainingEvent']),
  beauty: Object.freeze(['ProductPost', 'ServicePost', 'Transformation', 'Tutorial', 'Review']),
  hospitality: Object.freeze(['PropertyShowcase', 'RoomPromotion', 'SpecialOffer', 'EventAnnouncement']),
  travel: Object.freeze(['DestinationShowcase', 'PackagePromotion', 'TravelTip', 'CustomerStory', 'EventAnnouncement']),
  'real-estate': Object.freeze(['NewListing', 'PriceDrop', 'OpenHouse', 'MarketUpdate', 'PropertyTour', 'SuccessStory']),
  'events-entertainment': Object.freeze(['EventAnnouncement', 'LineupReveal', 'BehindTheScenes', 'TicketSaleAlert', 'EventRecap']),
  'fintech-financial-services': Object.freeze(['ProductAnnouncement', 'FinancialTip', 'MarketUpdate', 'RateUpdate', 'RegulatoryNotice']),
  'automotive-transport': Object.freeze(['VehicleForSale', 'RentalOffer', 'MaintenanceTip', 'RouteAnnouncement', 'ServicePromotion']),
  'clothing-footwear': Object.freeze(['ProductPost', 'Promotion', 'BehindTheScenes', 'Tutorial', 'Review']),
  'food-dining': Object.freeze(['ProductPost', 'Promotion', 'BehindTheScenes', 'Tutorial', 'Review']),
  'furniture-home-decor': Object.freeze(['ProductPost', 'Promotion', 'BehindTheScenes', 'Tutorial', 'Review']),
  'home-appliances-kitchenware': Object.freeze(['ProductPost', 'Promotion', 'BehindTheScenes', 'Tutorial', 'Review']),
  'hardware-construction': Object.freeze(['ProductPost', 'Promotion', 'BehindTheScenes', 'Tutorial', 'Review']),
  'technology-electronics': Object.freeze(['ProductPost', 'Promotion', 'BehindTheScenes', 'Tutorial', 'Review']),
  'sports-fitness': Object.freeze(['ProductPost', 'Promotion', 'BehindTheScenes', 'Tutorial', 'Review']),
  'professional-services': Object.freeze(['ServicePost', 'Availability', 'Transformation', 'Testimonial', 'Promotion']),
  'media-marketing-creative': Object.freeze(['ServicePost', 'Availability', 'Transformation', 'Testimonial', 'Promotion']),
  'home-improvement-services': Object.freeze(['ServicePost', 'Availability', 'Transformation', 'Testimonial', 'Promotion']),
});

export function getCategoryContentTypes(category: string): readonly string[] {
  return CATEGORY_CONTENT_TYPES[category] ?? Object.freeze([]);
}

export function getSocialFeedKpiTargets(): Readonly<{
  timeInFeedMinutesPerDay: { target: string };
  likeRatePercent: { target: string };
  commerce: Readonly<Record<string, { target: string }>>;
  content: Readonly<Record<string, { target: string }>>;
  quality: Readonly<Record<string, { target: string }>>;
  favourites: Readonly<Record<string, { target: string }>>;
  liveMeasured: false;
  notes: 'Production telemetry is not configured';
}> {
  return Object.freeze({
    timeInFeedMinutesPerDay: Object.freeze({ target: '>= 8' }),
    likeRatePercent: Object.freeze({ target: '>= 5' }),
    commerce: Object.freeze({
      addToCartRate: Object.freeze({ target: '>= 5%' }),
      bookRate: Object.freeze({ target: '>= 3%' }),
      applyRate: Object.freeze({ target: '>= 2%' }),
      talkRate: Object.freeze({ target: '>= 4%' }),
      conversionRate: Object.freeze({ target: '>= 1%' }),
      crossCategoryClickRate: Object.freeze({ target: '>= 25%' }),
    }),
    content: Object.freeze({
      categoriesPerDay: Object.freeze({ target: '>= 10' }),
      listedBusinessesPostingRate: Object.freeze({ target: '>= 40%' }),
      registeredUsersPostingRate: Object.freeze({ target: '>= 10%' }),
    }),
    quality: Object.freeze({
      reportRate: Object.freeze({ target: '<= 0.5%' }),
      moderationResponseHours: Object.freeze({ target: '<= 24' }),
      falsePositiveModerationRate: Object.freeze({ target: '<= 5%' }),
    }),
    favourites: Object.freeze({
      favouritesFromFeedRate: Object.freeze({ target: '>= 20%' }),
      favouriteToHandoffRate: Object.freeze({ target: '>= 30%' }),
    }),
    liveMeasured: false,
    notes: 'Production telemetry is not configured',
  });
}

export type SocialFeedView = 'for_you' | 'following' | 'nearby' | 'trending';

export function isValidFeedView(value: string): value is SocialFeedView {
  return value === 'for_you' || value === 'following' || value === 'nearby' || value === 'trending';
}

export function normalizeFeedView(value?: string): SocialFeedView {
  return value && isValidFeedView(value) ? value : 'for_you';
}

export function encodeFeedCursor(publishedAt: string, id: string): string {
  if (!publishedAt.trim() || !id.trim()) {
    throw new TypeError('Cursor timestamp and id are required');
  }
  return btoa(JSON.stringify({ publishedAt, id }))
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replace(/=+$/, '');
}

export function decodeFeedCursor(cursor: string): { readonly publishedAt: string; readonly id: string } {
  try {
    const normalized = cursor.replaceAll('-', '+').replaceAll('_', '/');
    const padded = normalized.padEnd(normalized.length + ((4 - normalized.length % 4) % 4), '=');
    const value = JSON.parse(atob(padded)) as {
      publishedAt?: unknown;
      id?: unknown;
    };
    if (typeof value.publishedAt !== 'string' || typeof value.id !== 'string') {
      throw new Error('Invalid cursor');
    }
    return Object.freeze({ publishedAt: value.publishedAt, id: value.id });
  } catch {
    throw new TypeError('Feed cursor is invalid');
  }
}

export function normalizeComposerPublishState(value: string): 'draft' | 'published' {
  if (value === 'draft') return 'draft';
  if (value === 'publish' || value === 'schedule') return 'published';
  throw new TypeError('Invalid publish state');
}

export function validateUserPostDraft(input: {
  readonly body: string;
  readonly category: string;
  readonly privacy: string;
  readonly format: string;
  readonly mediaCount?: number;
}): void {
  const mediaCount = input.mediaCount ?? 0;
  if (!Number.isSafeInteger(mediaCount) || mediaCount < 0 || mediaCount > 10) {
    throw new TypeError('Post media must include up to ten files');
  }
  if (!input.body.trim() && mediaCount === 0) throw new TypeError('Post text or media is required');
  if (!['public', 'followers', 'friends', 'private'].includes(input.privacy)) {
    throw new TypeError('Invalid post privacy');
  }
  if (!['text', 'photo', 'video', 'audio', 'file', 'article', 'reel', 'story', 'poll'].includes(input.format)) {
    throw new TypeError('Invalid post format');
  }
}

export function getBusinessContentTypes(): readonly string[] {
  return Object.freeze([
    'business-post',
    'product',
    'service',
    'job',
    'event',
    'article',
    'property',
    'scholarship',
    'course',
    'attachment',
    'produce',
    'equipment',
  ]);
}

export function validateBusinessListing(contentType: string, fields: Readonly<Record<string, unknown>>): true {
  if (!getBusinessContentTypes().includes(contentType)) {
    throw new TypeError('Unsupported business content type');
  }
  if (typeof fields.name !== 'string' || !fields.name.trim()) {
    throw new TypeError('Listing name is required');
  }
  if (contentType === 'product') {
    if (typeof fields.price !== 'number' || fields.price < 0) {
      throw new TypeError('Product price must be zero or greater');
    }
  }
  return true;
}

export function getMatchingContentTypes(): readonly string[] {
  return Object.freeze(['job', 'scholarship', 'attachment', 'produce', 'equipment']);
}

export function getBusinessPublishOptions(): readonly string[] {
  return Object.freeze([
    'publish-now',
    'schedule',
    'boost',
    'pin',
    'cross-post',
    'cross-post-story',
  ]);
}

export function toggleReaction(active: boolean, reaction: string): string | null {
  if (!reaction.trim()) throw new TypeError('Reaction is required');
  return active ? null : reaction;
}

export const SOCIAL_REACTIONS = Object.freeze([
  'like',
  'love',
  'support',
  'celebrate',
  'insightful',
  'curious',
] as const);

export type SocialReaction = typeof SOCIAL_REACTIONS[number];

export function isSocialReaction(value: unknown): value is SocialReaction {
  return typeof value === 'string' && SOCIAL_REACTIONS.some((reaction) => reaction === value);
}

export function validateComment(content: string, parentCommentId: string | null, mediaCount = 0): true {
  if (!Number.isSafeInteger(mediaCount) || mediaCount < 0 || mediaCount > 4) {
    throw new TypeError('Comment media must include up to four images');
  }
  if (!content.trim() && mediaCount === 0) throw new TypeError('Comment content or media is required');
  if (parentCommentId !== null && !parentCommentId.trim()) {
    throw new TypeError('Invalid reply target');
  }
  return true;
}

export function validateCommentMentions(userIds: readonly string[]): true {
  if (userIds.length > 10 || userIds.some((userId) => !userId.trim() || userId.length > 200) || new Set(userIds).size !== userIds.length) {
    throw new TypeError('Comment mentions must contain up to ten unique accounts');
  }
  return true;
}

export function getShareChannels(): readonly string[] {
  return Object.freeze(['feed','story','dm','whatsapp','sms','email','external','copy_link','facebook','twitter']);
}

export const DEFAULT_FEED_SAVE_COLLECTIONS = Object.freeze([
  Object.freeze({ name: 'All', isDefault: true }),
  Object.freeze({ name: 'Health', isDefault: true }),
  Object.freeze({ name: 'Education', isDefault: true }),
  Object.freeze({ name: 'Products', isDefault: true }),
  Object.freeze({ name: 'Places', isDefault: true }),
]);

export function normalizeFeedSaveCollectionName(value: string): string {
  const name = value.trim().replace(/\s+/g, ' ');
  if (!name || name.length > 40 || DEFAULT_FEED_SAVE_COLLECTIONS.some((collection) => collection.name.toLowerCase() === name.toLowerCase())) {
    throw new TypeError('Collection name must be 1-40 characters and cannot reuse a default collection');
  }
  return name;
}

export function getModerationReasons(): readonly string[] {
  return Object.freeze(['spam','harassment','misinformation','violence','nudity','hate','other']);
}

export function validateCartItem(input: { itemId: string; quantity: number; price: number }): true {
  if (!input.itemId.trim()) throw new TypeError('Cart item id is required');
  if (!Number.isSafeInteger(input.quantity) || input.quantity < 1) throw new TypeError('Cart quantity must be at least 1');
  if (!Number.isFinite(input.price) || input.price < 0) throw new TypeError('Cart price must be valid');
  return true;
}

export function validateCommerceEvent(event: string): true {
  const allowed = new Set([
    'feed.cart.item.added',
    'feed.cart.item.removed',
    'feed.cart.checkout.completed',
    'feed.dm.started',
    'feed.booking.created',
    'feed.application.created',
    'feed.ticket.purchased',
    'feed.viewing.requested',
  ]);
  if (!allowed.has(event)) throw new TypeError('Invalid feed commerce event');
  return true;
}

export function isStoryExpired(expiresAt: string, now = new Date().toISOString()): boolean {
  return Date.parse(expiresAt) <= Date.parse(now);
}

export function validateReelDuration(durationSeconds: number): true {
  if (!Number.isFinite(durationSeconds) || durationSeconds < 0 || durationSeconds > 60) {
    throw new RangeError('Reel duration must not exceed 60 seconds');
  }
  return true;
}

export function getFeedSearchTabs(): readonly string[] {
  return Object.freeze(['Top','Accounts','Posts','Products','Services','Jobs','Events','Articles','Properties','Scholarships','Courses','Produce','Equipment']);
}

export function normalizeFeedFilters(input: Readonly<{ category?: string; type?: string }>): Readonly<{ category: string; type: string }> {
  return Object.freeze({
    category: input.category?.trim() || 'all',
    type: input.type?.trim() || 'all',
  });
}

export function getFeedProfileTabs(category: string): readonly string[] {
  if (category === 'education') return Object.freeze(['Posts','Courses','Scholarships','Events','Reviews']);
  return Object.freeze(['Posts','Services','Products','Events','Reviews']);
}

export function getFeedModerationActions(): readonly string[] {
  return Object.freeze(['report','block','mute','not-interested']);
}

export function getEducationFeedTypes(): readonly string[] {
  return Object.freeze([
    'CourseAnnouncement','InstitutionNews','StudentAchievement','GraduationAnnouncement',
    'ScholarshipAnnouncement','EventAnnouncement','CoursePromotion','AttachmentAnnouncement','JobAnnouncement',
  ]);
}

export function getFeedAnalyticsTargets(): Readonly<{
  liveMeasured: false;
  feedLoadFirstPageMs: { target: string };
  infiniteScrollFps: { target: string };
  cacheHitRatePercent: { target: string };
}> {
  return Object.freeze({
    liveMeasured: false,
    feedLoadFirstPageMs: Object.freeze({ target: '<= 500' }),
    infiniteScrollFps: Object.freeze({ target: '>= 60' }),
    cacheHitRatePercent: Object.freeze({ target: '>= 60' }),
  });
}

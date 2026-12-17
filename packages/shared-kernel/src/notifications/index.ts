export type NotificationCategory = 'system' | 'social' | 'message' | 'health' | 'education' | 'commerce' | 'jobs' | 'events' | 'matching' | 'emergency' | 'payment';
export type NotificationType = NotificationCategory | NotificationSubtype;
export type NotificationSubtype =
  | 'welcome' | 'security_alert' | 'password_changed' | 'mfa_enabled'
  | 'like' | 'comment' | 'follow' | 'mention' | 'share' | 'new_message'
  | 'appointment_reminder' | 'appointment_confirmed' | 'lab_result_ready' | 'prescription_ready' | 'vaccination_due'
  | 'admission_offer' | 'exam_reminder' | 'results_ready' | 'fee_due' | 'scholarship_match' | 'attachment_match' | 'job_match'
  | 'order_confirmed' | 'order_shipped' | 'order_delivered' | 'payment_received' | 'refund_processed'
  | 'application_received' | 'shortlisted' | 'interview_scheduled' | 'offer'
  | 'rsvp_confirmed' | 'event_reminder' | 'event_changed'
  | 'requirement_match' | 'price_drop' | 'new_business'
  | 'sos_triggered' | 'ambulance_dispatched'
  | 'payment_due' | 'subscription_renewal';
export type NotificationPriority = 'critical' | 'high' | 'medium' | 'low';
export type NotificationChannel = 'in_app' | 'push' | 'sms' | 'email' | 'whatsapp' | 'voice';
export type NotificationDeliveryStatus = 'queued' | 'sent' | 'delivered' | 'opened' | 'failed';
export type NotificationDigestMode = 'none' | 'daily' | 'weekly';

export const NOTIFICATION_PRIORITIES = ['critical', 'high', 'medium', 'low'] as const;
export const NOTIFICATION_CHANNELS = ['in_app', 'push', 'sms', 'email', 'whatsapp', 'voice'] as const;
export const NOTIFICATION_DELIVERY_STATUSES = ['queued', 'sent', 'delivered', 'failed', 'opened'] as const;
export const NOTIFICATION_DIGEST_MODES = ['none', 'daily', 'weekly'] as const;
export const NOTIFICATION_SUBTYPES_BY_CATEGORY: Readonly<Record<NotificationCategory, readonly NotificationSubtype[]>> = Object.freeze({
  system: ['welcome', 'security_alert', 'password_changed', 'mfa_enabled'],
  social: ['like', 'comment', 'follow', 'mention', 'share'],
  message: ['new_message'],
  health: ['appointment_reminder', 'appointment_confirmed', 'lab_result_ready', 'prescription_ready', 'vaccination_due'],
  education: ['admission_offer', 'exam_reminder', 'results_ready', 'fee_due', 'scholarship_match', 'attachment_match', 'job_match'],
  commerce: ['order_confirmed', 'order_shipped', 'order_delivered', 'payment_received', 'refund_processed'],
  jobs: ['application_received', 'shortlisted', 'interview_scheduled', 'offer'],
  events: ['rsvp_confirmed', 'event_reminder', 'event_changed'],
  matching: ['requirement_match', 'price_drop', 'new_business'],
  emergency: ['sos_triggered', 'ambulance_dispatched'],
  payment: ['payment_due', 'subscription_renewal'],
});

export interface Notification {
  readonly notificationId: string;
  readonly userId: string;
  readonly type: NotificationType;
  readonly category: string;
  readonly title: string;
  readonly body: string;
  readonly deepLink: string;
  readonly priority: NotificationPriority;
  readonly icon: string;
  readonly metadata: Readonly<Record<string, unknown>>;
  readonly read: boolean;
  readonly readAt?: string;
  readonly createdAt: string;
}

export interface NotificationPreference {
  readonly userId: string;
  readonly type: NotificationType;
  readonly channel: NotificationChannel;
  readonly enabled: boolean;
  readonly quietHours?: { readonly start: string; readonly end: string };
  readonly digest: NotificationDigestMode;
}

export interface NotificationDelivery {
  readonly deliveryId: string;
  readonly notificationId: string;
  readonly channel: NotificationChannel;
  readonly status: NotificationDeliveryStatus;
  readonly queuedAt: string;
  readonly updatedAt: string;
  readonly error?: string;
}

export interface NotificationDigest {
  readonly digestId: string;
  readonly userId: string;
  readonly digest: 'daily' | 'weekly';
  readonly category?: string;
  readonly windowStart: string;
  readonly windowEnd: string;
  readonly notificationIds: readonly string[];
  readonly queuedAt: string;
}

export interface NotificationChannelAdapter {
  deliver(notification: Notification, channel: NotificationChannel): Promise<{ status: 'sent' | 'unconfigured' | 'failed'; error?: string }>;
}

export interface NotificationNotifyPayload {
  readonly category?: NotificationCategory;
  readonly title?: string;
  readonly body?: string;
  readonly deepLink?: string;
  readonly icon?: string;
  readonly metadata?: Readonly<Record<string, unknown>>;
  readonly [key: string]: unknown;
}

export interface NotificationNotifyInput {
  readonly type: NotificationType;
  readonly priority: NotificationPriority;
  readonly payload: NotificationNotifyPayload;
}

export interface NotificationListFilters {
  readonly category?: string;
  readonly type?: NotificationType;
  readonly unreadOnly?: boolean;
}

export type NotificationPreferenceInput = Omit<NotificationPreference, 'userId'> & { readonly userId?: string };

export type NotificationEventName = 'notification.created' | 'notification.delivered' | 'notification.opened';

export interface NotificationEvent {
  readonly event: NotificationEventName;
  readonly notificationId: string;
  readonly userId: string;
  readonly at: string;
  readonly channel?: NotificationChannel;
}

export interface NotificationHooksContract {
  readonly useNotifications: (userId: string, filters?: NotificationListFilters) => readonly Notification[];
  readonly useUnreadNotifications: (userId: string) => number;
  readonly useNotificationPreferences: (userId: string) => readonly NotificationPreference[];
  readonly useMarkRead: (notificationId: string, userId: string) => Notification;
}

export const NOTIFICATION_ROUTE_CONTRACT = Object.freeze({
  runtimeImplemented: false,
  routes: Object.freeze([
    Object.freeze({ method: 'GET', path: '/api/notifications' }),
    Object.freeze({ method: 'POST', path: '/api/notifications/read' }),
    Object.freeze({ method: 'POST', path: '/api/notifications/read-all' }),
    Object.freeze({ method: 'DELETE', path: '/api/notifications/:id' }),
    Object.freeze({ method: 'GET', path: '/api/notifications/preferences' }),
    Object.freeze({ method: 'PATCH', path: '/api/notifications/preferences' }),
  ]),
});

export const NOTIFICATION_EVENTS = Object.freeze(['notification.created', 'notification.delivered', 'notification.opened'] as const);

export class UnconfiguredNotificationChannelAdapter implements NotificationChannelAdapter {
  async deliver(_notification: Notification, _channel: NotificationChannel): Promise<{ status: 'unconfigured' }> {
    return { status: 'unconfigured' };
  }
}

export class NotificationStore {
  private readonly notifications = new Map<string, Notification>();
  private readonly preferences = new Map<string, NotificationPreference[]>();
  private readonly deliveries = new Map<string, NotificationDelivery>();
  private readonly digests = new Map<string, NotificationDigest>();
  private readonly dismissed = new Set<string>();
  private readonly events: NotificationEvent[] = [];

  create(
    input: (Omit<Notification, 'notificationId' | 'read' | 'readAt' | 'createdAt' | 'icon'> & { readonly icon?: string }),
    notificationId: string = crypto.randomUUID(),
    now = new Date().toISOString(),
  ): Notification {
    if (!input.userId.trim() || !input.category.trim() || !input.title.trim() || !input.body.trim() || !input.deepLink.trim()) {
      throw new TypeError('Notification user, category, title, body and deep link are required');
    }
    if (!NOTIFICATION_PRIORITIES.includes(input.priority)) {
      throw new TypeError('Invalid notification priority');
    }
    if (!Object.prototype.hasOwnProperty.call(NOTIFICATION_SUBTYPES_BY_CATEGORY, input.category)) {
      throw new TypeError('Invalid notification category');
    }
    if (!this.isValidNotificationType(input.category, input.type)) {
      throw new TypeError('Invalid notification type for category');
    }
    const notification: Notification = Object.freeze({ ...input, icon: input.icon ?? 'bell', notificationId, read: false, createdAt: now, metadata: Object.freeze({ ...input.metadata }) });
    this.notifications.set(notificationId, notification);
    return notification;
  }

  get(notificationId: string, requesterUserId: string): Notification | undefined {
    const notification = this.notifications.get(notificationId);
    return notification?.userId === requesterUserId ? notification : undefined;
  }

  list(userId: string, category?: string): readonly Notification[] {
    return Object.freeze([...this.notifications.values()].filter((notification) => notification.userId === userId && (!category || notification.category === category)));
  }

  getNotificationCenter(userId: string, category?: string): readonly Notification[] {
    return this.list(userId, category);
  }

  notify(
    userId: string,
    input: NotificationNotifyInput,
    notificationId: string = crypto.randomUUID(),
    now = new Date().toISOString(),
  ): Notification {
    if (!userId.trim()) throw new TypeError('Notification user is required');
    if (!input || typeof input.payload !== 'object') throw new TypeError('Notification payload is required');

    const payload = input.payload;
    const category = payload.category ?? this.categoryForType(input.type);
    if (!category) throw new TypeError('Notification category is required');
    const title = typeof payload.title === 'string' && payload.title.trim() ? payload.title : input.type.replaceAll('_', ' ');
    const body = typeof payload.body === 'string' && payload.body.trim() ? payload.body : title;
    const deepLink = typeof payload.deepLink === 'string' && payload.deepLink.trim() ? payload.deepLink : `/${category}`;
    const metadata = payload.metadata ? Object.freeze({ ...payload.metadata }) : Object.freeze({ ...payload });

    const notification = this.create({
      userId,
      type: input.type,
      category,
      title,
      body,
      deepLink,
      priority: input.priority,
      icon: typeof payload.icon === 'string' ? payload.icon : 'bell',
      metadata,
    }, notificationId, now);
    this.recordEvent('notification.created', notification, undefined, now);

    for (const channel of this.routeChannels(notification)) {
      if (this.shouldDeferForQuietHours(notification, channel, new Date(now))) continue;
      this.queueDelivery({ notificationId: notification.notificationId, channel }, crypto.randomUUID(), now);
    }
    return notification;
  }

  routeChannels(notification: Notification): readonly NotificationChannel[] {
    const channels: NotificationChannel[] = ['in_app'];
    if (notification.priority === 'critical' || notification.priority === 'high') channels.push('push');
    if (notification.priority === 'critical' && this.isPreferenceEnabled(notification, 'sms')) channels.push('sms');
    if (notification.priority === 'critical' && this.isPreferenceEnabled(notification, 'voice')) channels.push('voice');
    if (notification.priority === 'medium' || notification.priority === 'low') {
      for (const channel of NOTIFICATION_CHANNELS) {
        if (channel !== 'in_app' && this.isPreferenceEnabled(notification, channel)) channels.push(channel);
      }
    }
    return Object.freeze([...new Set(channels)].sort((a, b) => NOTIFICATION_CHANNELS.indexOf(a) - NOTIFICATION_CHANNELS.indexOf(b)));
  }

  listNotifications(userId: string, filters: NotificationListFilters = {}): readonly Notification[] {
    if (!userId.trim()) throw new TypeError('Notification user is required');
    if (filters.category !== undefined && typeof filters.category !== 'string') throw new TypeError('Invalid notification category filter');
    if (filters.type !== undefined && !this.isValidNotificationTypeValue(filters.type)) throw new TypeError('Invalid notification type filter');
    return Object.freeze([...this.notifications.values()].filter((notification) =>
      notification.userId === userId
      && !this.dismissed.has(notification.notificationId)
      && (!filters.category || notification.category === filters.category)
      && (!filters.type || notification.type === filters.type)
      && (!filters.unreadOnly || !notification.read)));
  }

  getUnreadCount(userId: string): number {
    if (!userId.trim()) throw new TypeError('Notification user is required');
    return this.listNotifications(userId, { unreadOnly: true }).length;
  }

  markAllRead(userId: string, now = new Date().toISOString()): readonly Notification[] {
    if (!userId.trim()) throw new TypeError('Notification user is required');
    const updated = this.listNotifications(userId, { unreadOnly: true }).map((notification) => this.markRead(notification.notificationId, userId, now));
    return Object.freeze(updated);
  }

  updatePreferences(userId: string, preferences: readonly NotificationPreferenceInput[]): readonly NotificationPreference[] {
    if (!userId.trim()) throw new TypeError('Notification user is required');
    if (!Array.isArray(preferences)) throw new TypeError('Notification preferences are required');
    for (const preference of preferences) {
      this.setPreference({ ...preference, userId });
    }
    return this.getPreferences(userId);
  }

  dismiss(notificationId: string, requesterUserId: string, now = new Date().toISOString()): Notification {
    const notification = this.notifications.get(notificationId);
    if (!notification || notification.userId !== requesterUserId) throw new TypeError('Unknown notification or unauthorized user');
    this.dismissed.add(notificationId);
    this.recordEvent('notification.opened', notification, undefined, now);
    return notification;
  }

  dismissNotification(notificationId: string, requesterUserId: string, now = new Date().toISOString()): Notification {
    return this.dismiss(notificationId, requesterUserId, now);
  }

  deleteNotification(notificationId: string, requesterUserId: string, now = new Date().toISOString()): Notification {
    return this.dismiss(notificationId, requesterUserId, now);
  }

  markRead(notificationId: string, requesterUserId: string, now = new Date().toISOString()): Notification {
    const notification = this.notifications.get(notificationId);
    if (!notification || notification.userId !== requesterUserId) {
      throw new TypeError('Unknown notification or unauthorized user');
    }
    const updated: Notification = Object.freeze({ ...notification, read: true, readAt: now, createdAt: notification.createdAt });
    this.notifications.set(notificationId, updated);
    this.recordEvent('notification.opened', updated, undefined, now);
    return updated;
  }

  setPreference(input: NotificationPreference): NotificationPreference {
    if (!input.userId.trim()) {
      throw new TypeError('Notification preference user is required');
    }
    if (!NOTIFICATION_CHANNELS.includes(input.channel)) {
      throw new TypeError('Invalid notification channel');
    }
    if (!NOTIFICATION_DIGEST_MODES.includes(input.digest)) {
      throw new TypeError('Invalid notification digest mode');
    }
    if (!this.isValidNotificationTypeValue(input.type)) {
      throw new TypeError('Invalid notification preference type');
    }
    if (input.quietHours !== undefined) {
      if (!this.isValidQuietTime(input.quietHours.start) || !this.isValidQuietTime(input.quietHours.end)) {
        throw new TypeError('Notification quiet hours require HH:mm start and end times');
      }
    }
    if (input.channel === 'voice' && input.type !== 'emergency' && input.type !== 'system' && input.type !== 'payment') {
      throw new TypeError('Voice channel is restricted to critical notification types');
    }
    const existing = this.preferences.get(input.userId) ?? [];
    this.preferences.set(input.userId, [...existing.filter((preference) => !(preference.type === input.type && preference.channel === input.channel)), Object.freeze({ ...input })]);
    return input;
  }

  getPreferences(userId: string): readonly NotificationPreference[] {
    return Object.freeze([...(this.preferences.get(userId) ?? [])]);
  }

  getDeliveriesForNotification(notificationId: string, requesterUserId?: string): readonly NotificationDelivery[] {
    const notification = this.notifications.get(notificationId);
    if (requesterUserId !== undefined && notification?.userId !== requesterUserId) return Object.freeze([]);
    return Object.freeze([...this.deliveries.values()].filter((delivery) => delivery.notificationId === notificationId));
  }

  getEvents(notificationId?: string, requesterUserId?: string): readonly NotificationEvent[] {
    return Object.freeze(this.events.filter((event) =>
      (!notificationId || event.notificationId === notificationId)
      && (!requesterUserId || event.userId === requesterUserId)));
  }

  private recordEvent(event: NotificationEventName, notification: Notification, channel?: NotificationChannel, at = new Date().toISOString()): NotificationEvent {
    const record: NotificationEvent = Object.freeze({ event, notificationId: notification.notificationId, userId: notification.userId, at, ...(channel ? { channel } : {}) });
    this.events.push(record);
    return record;
  }

  private categoryForType(type: NotificationType): NotificationCategory | undefined {
    if (Object.prototype.hasOwnProperty.call(NOTIFICATION_SUBTYPES_BY_CATEGORY, type)) return type as NotificationCategory;
    return (Object.entries(NOTIFICATION_SUBTYPES_BY_CATEGORY) as Array<[NotificationCategory, readonly NotificationSubtype[]]>)
      .find(([, subtypes]) => subtypes.includes(type as NotificationSubtype))?.[0];
  }

  queueDelivery(input: { readonly notificationId: string; readonly channel: NotificationChannel }, deliveryId = crypto.randomUUID(), now = new Date().toISOString()): NotificationDelivery {
    const notification = [...this.notifications.values()].find((item) => item.notificationId === input.notificationId);
    if (!notification) {
      throw new TypeError('Unknown notification');
    }
    if (!NOTIFICATION_CHANNELS.includes(input.channel)) {
      throw new TypeError('Invalid notification channel');
    }
    if (input.channel === 'voice' && notification.priority !== 'critical') {
      throw new TypeError('Voice channel is restricted to critical notifications');
    }
    if (input.channel !== 'in_app' && (notification.priority === 'medium' || notification.priority === 'low') && !this.isPreferenceEnabled(notification, input.channel)) {
      throw new TypeError('Medium or low priority delivery requires an opt-in preference');
    }
    const delivery: NotificationDelivery = Object.freeze({ deliveryId, notificationId: input.notificationId, channel: input.channel, status: 'queued', queuedAt: now, updatedAt: now });
    this.deliveries.set(deliveryId, delivery);
    return delivery;
  }

  private isValidNotificationType(category: string, type: NotificationType): boolean {
    if (Object.prototype.hasOwnProperty.call(NOTIFICATION_SUBTYPES_BY_CATEGORY, type)) return true;
    return NOTIFICATION_SUBTYPES_BY_CATEGORY[category as NotificationCategory]?.includes(type as NotificationSubtype) === true;
  }

  private isValidNotificationTypeValue(type: NotificationType): boolean {
    if (Object.prototype.hasOwnProperty.call(NOTIFICATION_SUBTYPES_BY_CATEGORY, type)) return true;
    return Object.values(NOTIFICATION_SUBTYPES_BY_CATEGORY).some((subtypes) => subtypes.includes(type as NotificationSubtype));
  }

  private isPreferenceEnabled(notification: Notification, channel: NotificationChannel): boolean {
    return (this.preferences.get(notification.userId) ?? []).some((preference) =>
      (preference.type === notification.type || preference.type === notification.category) && preference.channel === channel && preference.enabled);
  }

  private isValidQuietTime(value: string): boolean {
    return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
  }

  private quietMinutes(value: string): number {
    const [hours = 0, minutes = 0] = value.split(':').map(Number);
    return hours * 60 + minutes;
  }

  isInQuietHours(userId: string, channel: NotificationChannel, now = new Date(), notificationType?: NotificationType): boolean {
    const minute = now.getHours() * 60 + now.getMinutes();
    return (this.preferences.get(userId) ?? []).some((preference) => {
      if (!preference.enabled || preference.channel !== channel || !preference.quietHours) return false;
      if (notificationType !== undefined) {
        const subtypeCategory = (Object.entries(NOTIFICATION_SUBTYPES_BY_CATEGORY) as Array<[NotificationCategory, readonly NotificationSubtype[]]>)
          .find(([, subtypes]) => subtypes.includes(notificationType as NotificationSubtype))?.[0];
        if (preference.type !== notificationType && preference.type !== subtypeCategory) return false;
      }
      const start = this.quietMinutes(preference.quietHours.start);
      const end = this.quietMinutes(preference.quietHours.end);
      return start === end || (start < end ? minute >= start && minute < end : minute >= start || minute < end);
    });
  }

  shouldDeferForQuietHours(notification: Notification, channel: NotificationChannel, now = new Date()): boolean {
    if (notification.priority === 'critical') return false;
    return this.isInQuietHours(notification.userId, channel, now, notification.type);
  }

  private isValidDeliveryTransition(current: NotificationDeliveryStatus, next: NotificationDeliveryStatus): boolean {
    if (current === 'queued') return next === 'sent' || next === 'delivered' || next === 'opened' || next === 'failed';
    if (current === 'sent') return next === 'delivered' || next === 'opened' || next === 'failed';
    if (current === 'delivered') return next === 'opened' || next === 'failed';
    return false;
  }

  updateDelivery(deliveryId: string, status: NotificationDeliveryStatus, error?: string, now = new Date().toISOString()): NotificationDelivery {
    const current = this.deliveries.get(deliveryId);
    if (!current) {
      throw new TypeError('Unknown notification delivery');
    }
    if (!NOTIFICATION_DELIVERY_STATUSES.includes(status)) {
      throw new TypeError('Invalid notification delivery status');
    }
    if (!this.isValidDeliveryTransition(current.status, status)) {
      throw new TypeError(`Invalid notification delivery transition: ${current.status} -> ${status}`);
    }
    const delivery: NotificationDelivery = Object.freeze({ ...current, status, updatedAt: now, ...(error !== undefined ? { error } : {}) });
    this.deliveries.set(deliveryId, delivery);
    const notification = this.notifications.get(current.notificationId);
    if (notification && (status === 'delivered' || status === 'opened')) {
      this.recordEvent(status === 'opened' ? 'notification.opened' : 'notification.delivered', notification, current.channel, now);
    }
    return delivery;
  }

  getDelivery(deliveryId: string, requesterUserId?: string): NotificationDelivery | undefined {
    const delivery = this.deliveries.get(deliveryId);
    if (!delivery) return undefined;
    if (requesterUserId !== undefined) {
      const notification = this.notifications.get(delivery.notificationId);
      if (notification?.userId !== requesterUserId) return undefined;
    }
    return delivery;
  }

  createDigest(input: { readonly userId: string; readonly digest: 'daily' | 'weekly'; readonly category?: string; readonly windowStart: string; readonly windowEnd: string }, digestId = crypto.randomUUID(), now = new Date().toISOString()): NotificationDigest {
    if (!input.userId.trim()) throw new TypeError('Notification digest user is required');
    if (input.digest !== 'daily' && input.digest !== 'weekly') throw new TypeError('Invalid notification digest mode');
    const windowStart = Date.parse(input.windowStart);
    const windowEnd = Date.parse(input.windowEnd);
    if (!Number.isFinite(windowStart) || !Number.isFinite(windowEnd) || windowStart > windowEnd) {
      throw new TypeError('Notification digest requires a valid time window');
    }

    const preferences = this.preferences.get(input.userId) ?? [];
    const notificationIds = Object.freeze([...this.notifications.values()]
      .filter((notification) => notification.userId === input.userId)
      .filter((notification) => !input.category || notification.category === input.category)
      .filter((notification) => notification.priority !== 'critical' && notification.priority !== 'high')
      .filter((notification) => {
        const createdAt = Date.parse(notification.createdAt);
        return Number.isFinite(createdAt) && createdAt >= windowStart && createdAt <= windowEnd;
      })
      .filter((notification) => preferences.some((preference) =>
        (preference.type === notification.type || preference.type === notification.category) && preference.enabled && preference.digest === input.digest))
      .map((notification) => notification.notificationId));

    const digest: NotificationDigest = Object.freeze({
      digestId,
      userId: input.userId,
      digest: input.digest,
      ...(input.category ? { category: input.category } : {}),
      windowStart: input.windowStart,
      windowEnd: input.windowEnd,
      notificationIds,
      queuedAt: now,
    });
    this.digests.set(digestId, digest);
    return digest;
  }

  getDigest(digestId: string, requesterUserId: string): NotificationDigest | undefined {
    const digest = this.digests.get(digestId);
    return digest?.userId === requesterUserId ? digest : undefined;
  }

  notifyMatchedUsers(input: { readonly sourceType: 'job' | 'scholarship' | 'saved_item'; readonly sourceId: string; readonly category: string; readonly candidateUserIds: readonly string[]; readonly title: string; readonly body: string }, now = new Date().toISOString()): readonly Notification[] {
    if (!input.sourceId.trim() || input.candidateUserIds.length === 0) {
      throw new TypeError('Matching source and candidate users are required');
    }
    const type: NotificationType = input.sourceType === 'job' ? 'jobs' : input.sourceType === 'scholarship' ? 'education' : 'commerce';
    return Object.freeze(input.candidateUserIds.map((userId, index) => this.create({
      userId,
      type,
      category: input.category,
      title: input.title,
      body: input.body,
      deepLink: `/${input.sourceType}/${input.sourceId}`,
      priority: 'medium',
      icon: 'matching',
      metadata: { sourceType: input.sourceType, sourceId: input.sourceId, rank: index + 1 },
    }, crypto.randomUUID(), now)));
  }
}


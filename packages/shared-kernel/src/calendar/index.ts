export type CalendarEventStatus = 'confirmed' | 'tentative' | 'cancelled';
export type CalendarSyncProvider = 'google' | 'outlook' | 'apple';
export type CalendarSyncDirection = 'inbound' | 'outbound' | 'bidirectional';
export type CalendarSyncStatus = 'unconfigured' | 'connected' | 'syncing' | 'revoked';
export type HealthCalendarEventType = 'appointment' | 'follow-up' | 'vaccination' | 'lab-pickup' | 'surgery';
export type EducationCalendarEventType = 'class' | 'exam' | 'deadline' | 'event' | 'graduation';
export type CommerceCalendarEventType = 'order-delivery' | 'service-booking';
export type CalendarEventType = HealthCalendarEventType | EducationCalendarEventType | CommerceCalendarEventType;

export const CALENDAR_EVENT_TYPES: Readonly<Record<'health' | 'education' | 'commerce', readonly CalendarEventType[]>> = Object.freeze({
  health: Object.freeze(['appointment', 'follow-up', 'vaccination', 'lab-pickup', 'surgery'] as readonly HealthCalendarEventType[]),
  education: Object.freeze(['class', 'exam', 'deadline', 'event', 'graduation'] as readonly EducationCalendarEventType[]),
  commerce: Object.freeze(['order-delivery', 'service-booking'] as readonly CommerceCalendarEventType[]),
});

export interface CalendarEvent {
  readonly eventId: string;
  readonly userId: string;
  readonly title: string;
  readonly description: string;
  readonly category: string;
  readonly type?: CalendarEventType;
  readonly sourceType: string;
  readonly sourceId: string;
  readonly startAt: string;
  readonly endAt: string;
  readonly allDay: boolean;
  readonly locationId?: string;
  readonly locationText?: string;
  readonly recurrenceRule?: string;
  readonly reminders: readonly { readonly minutesBefore: number }[];
  readonly attendees: readonly string[];
  readonly status: CalendarEventStatus;
}

export interface CalendarSync {
  readonly syncId: string;
  readonly userId: string;
  readonly provider: CalendarSyncProvider;
  readonly providerAccountId: string;
  readonly providerCalendarId: string;
  readonly syncDirection: CalendarSyncDirection;
  readonly lastSyncedAt?: string;
  readonly status: CalendarSyncStatus;
}

export interface CalendarSyncAdapter {
  connect(userId: string, provider: CalendarSyncProvider): Promise<CalendarSync>;
}

export type CalendarView = 'day' | 'week' | 'month' | 'agenda';
export type CalendarReminderChannel = 'in_app' | 'push' | 'sms' | 'email' | 'whatsapp';

export interface CalendarListFilters {
  readonly view?: CalendarView;
  readonly date?: string;
  readonly dateFrom?: string;
  readonly dateTo?: string;
  readonly category?: string;
  readonly categories?: readonly string[];
}

export type CalendarEventUpdate = Partial<Pick<CalendarEvent,
  'title' | 'description' | 'category' | 'type' | 'sourceType' | 'sourceId' |
  'startAt' | 'endAt' | 'allDay' | 'locationId' | 'locationText' |
  'recurrenceRule' | 'reminders' | 'attendees' | 'status'>>;

export interface CalendarReminderSchedule {
  readonly eventId: string;
  readonly scheduledFor: string;
  readonly channels: readonly CalendarReminderChannel[];
}

export interface CalendarConflictResolution {
  readonly winner: 'platform' | 'external';
  readonly event: CalendarEvent;
}

export interface CalendarHooksContract {
  readonly useCalendar: (dateRange: { readonly dateFrom: string; readonly dateTo: string }) => readonly CalendarEvent[];
  readonly useCalendarEvents: (filters: CalendarListFilters) => readonly CalendarEvent[];
  readonly useCalendarSync: (userId: string) => readonly CalendarSync[];
  readonly useCreateEvent: (input: Omit<CalendarEvent, 'eventId' | 'status'>) => CalendarEvent;
  readonly useUpdateEvent: (eventId: string, requesterUserId: string, patch: CalendarEventUpdate) => CalendarEvent;
  readonly useDeleteEvent: (eventId: string, requesterUserId: string) => CalendarEvent;
}

export const CALENDAR_REMINDER_CHANNELS: readonly CalendarReminderChannel[] = Object.freeze([
  'in_app', 'push', 'sms', 'email', 'whatsapp',
]);

export const CALENDAR_EVENTS = Object.freeze([
  'calendar.event.created',
  'calendar.event.updated',
  'calendar.event.cancelled',
  'calendar.event.reminder_due',
] as const);

export type CalendarEventName = typeof CALENDAR_EVENTS[number];

export interface CalendarEventRecord {
  readonly event: CalendarEventName;
  readonly eventId: string;
  readonly userId: string;
  readonly at: string;
}

export const CALENDAR_ROUTE_CONTRACT = Object.freeze({
  runtimeImplemented: false,
  routes: Object.freeze([
    Object.freeze({ method: 'GET', path: '/api/calendar/events' }),
    Object.freeze({ method: 'POST', path: '/api/calendar/events' }),
    Object.freeze({ method: 'PATCH', path: '/api/calendar/events/:id' }),
    Object.freeze({ method: 'DELETE', path: '/api/calendar/events/:id' }),
    Object.freeze({ method: 'GET', path: '/api/calendar/export.ics' }),
    Object.freeze({ method: 'POST', path: '/api/calendar/sync/google' }),
    Object.freeze({ method: 'POST', path: '/api/calendar/sync/outlook' }),
    Object.freeze({ method: 'DELETE', path: '/api/calendar/sync/:id' }),
  ]),
});

export class UnconfiguredCalendarSyncAdapter implements CalendarSyncAdapter {
  async connect(userId: string, provider: CalendarSyncProvider): Promise<CalendarSync> {
    return {
      syncId: crypto.randomUUID(),
      userId,
      provider,
      providerAccountId: '',
      providerCalendarId: '',
      syncDirection: 'bidirectional',
      status: 'unconfigured',
    };
  }
}

export function escapeICSText(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
}

function formatICSDate(value: string): string {
  return new Date(value).toISOString().replace(/[-:]/g, '').replace(/\.000Z$/, 'Z');
}

export function exportCalendarEventICS(event: CalendarEvent): string {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//BidhaaLink//Shared Calendar//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${event.eventId}@bidhaalink.local`,
    `DTSTAMP:${formatICSDate(new Date().toISOString())}`,
    `DTSTART:${formatICSDate(event.startAt)}`,
    `DTEND:${formatICSDate(event.endAt)}`,
    `SUMMARY:${escapeICSText(event.title)}`,
    `DESCRIPTION:${escapeICSText(event.description)}`,
  ];
  if (event.locationText) lines.push(`LOCATION:${escapeICSText(event.locationText)}`);
  if (event.recurrenceRule) lines.push(`RRULE:${event.recurrenceRule}`);
  lines.push(`STATUS:${event.status.toUpperCase()}`);
  for (const reminder of event.reminders) {
    lines.push('BEGIN:VALARM', `TRIGGER:-PT${reminder.minutesBefore}M`, 'ACTION:DISPLAY', `DESCRIPTION:${escapeICSText(event.title)}`, 'END:VALARM');
  }
  lines.push('END:VEVENT', 'END:VCALENDAR');
  return `${lines.join('\r\n')}\r\n`;
}

export function exportCalendarICS(events: readonly CalendarEvent[]): string {
  if (events.length === 0) {
    return 'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//BidhaaLink//Shared Calendar//EN\r\nCALSCALE:GREGORIAN\r\nEND:VCALENDAR\r\n';
  }
  const exported = events.map((event) => exportCalendarEventICS(event)
    .replace(/^BEGIN:VCALENDAR\r\nVERSION:2\.0\r\nPRODID:-\/\/BidhaaLink\/\/Shared Calendar\/\/EN\r\nCALSCALE:GREGORIAN\r\n/, '')
    .replace(/END:VCALENDAR\r\n$/, ''));
  return `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//BidhaaLink//Shared Calendar//EN\r\nCALSCALE:GREGORIAN\r\n${exported.join('')}END:VCALENDAR\r\n`;
}

export function expandCalendarRecurrence(event: CalendarEvent, rangeTo?: string): readonly CalendarEvent[] {
  if (!event.recurrenceRule) return Object.freeze([event]);
  const parts = Object.fromEntries(event.recurrenceRule.split(';').map((part) => part.split('=')));
  const frequency = String(parts.FREQ ?? '').toUpperCase();
  if (!['DAILY', 'WEEKLY', 'MONTHLY'].includes(frequency)) return Object.freeze([event]);
  const count = Number.parseInt(parts.COUNT ?? '1', 10);
  const interval = Math.max(1, Number.parseInt(parts.INTERVAL ?? '1', 10) || 1);
  const until = parts.UNTIL ? Date.parse(parts.UNTIL) : (rangeTo ? Date.parse(rangeTo) : Number.POSITIVE_INFINITY);
  const start = new Date(event.startAt);
  const end = new Date(event.endAt);
  const duration = end.getTime() - start.getTime();
  const occurrences: CalendarEvent[] = [];
  for (let index = 0; index < (count > 0 ? count : 1); index += 1) {
    const occurrenceStart = new Date(start);
    if (frequency === 'DAILY') occurrenceStart.setUTCDate(start.getUTCDate() + (index * interval));
    if (frequency === 'WEEKLY') occurrenceStart.setUTCDate(start.getUTCDate() + (index * 7 * interval));
    if (frequency === 'MONTHLY') occurrenceStart.setUTCMonth(start.getUTCMonth() + (index * interval));
    if (occurrenceStart.getTime() > until) break;
    const occurrenceEnd = new Date(occurrenceStart.getTime() + duration);
    occurrences.push(Object.freeze({
      ...event,
      eventId: index === 0 ? event.eventId : `${event.eventId}:occurrence:${index + 1}`,
      startAt: occurrenceStart.toISOString(),
      endAt: occurrenceEnd.toISOString(),
    }));
  }
  return Object.freeze(occurrences);
}

export function resolvePlatformConflict(platformEvent: CalendarEvent, _externalEvent: CalendarEvent): CalendarConflictResolution {
  return Object.freeze({ winner: 'platform', event: platformEvent });
}

export class SharedCalendarStore {
  private readonly events = new Map<string, CalendarEvent>();
  private readonly syncs = new Map<string, CalendarSync>();
  private readonly reminderSchedules = new Map<string, CalendarReminderSchedule>();
  private readonly eventRecords = new Map<string, CalendarEventRecord[]>();

  createEvent(input: Omit<CalendarEvent, 'eventId' | 'status' | 'description' | 'allDay'> & { readonly description?: string; readonly allDay?: boolean }, eventId = crypto.randomUUID(), now = new Date().toISOString()): CalendarEvent {
    if (!input.userId.trim() || !input.title.trim() || !input.category.trim() || !input.sourceType.trim() || !input.sourceId.trim()) {
      throw new TypeError('Calendar event owner, title, category and source are required');
    }
    const start = Date.parse(input.startAt);
    const end = Date.parse(input.endAt);
    if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) {
      throw new TypeError('Calendar event must have a valid start and end time');
    }
    const allowedTypes = CALENDAR_EVENT_TYPES[input.category as 'health' | 'education' | 'commerce'];
    if (allowedTypes && !allowedTypes.includes(input.type ?? input.sourceType as CalendarEventType)) {
      throw new TypeError(`Invalid ${input.category} calendar event type`);
    }
    if (input.reminders.some((reminder) => !Number.isSafeInteger(reminder.minutesBefore) || reminder.minutesBefore < 0)) {
      throw new TypeError('Reminder lead time must be a non-negative integer');
    }
    const event: CalendarEvent = Object.freeze({
      ...input,
      eventId,
      description: input.description ?? '',
      allDay: input.allDay ?? false,
      type: input.type ?? input.sourceType as CalendarEventType,
      reminders: Object.freeze(input.reminders.map((reminder) => Object.freeze({ ...reminder }))),
      attendees: Object.freeze([...new Set(input.attendees)]),
      status: 'confirmed',
    });
    this.events.set(eventId, event);
    this.recordEvent('calendar.event.created', event, now);
    return event;
  }

  getEvent(eventId: string, requesterUserId: string): CalendarEvent | undefined {
    const event = this.events.get(eventId);
    if (!event || (event.userId !== requesterUserId && !event.attendees.includes(requesterUserId))) {
      return undefined;
    }
    return event;
  }

  listEvents(userId: string, category?: string): readonly CalendarEvent[] {
    return Object.freeze([...this.events.values()].filter((event) => (event.userId === userId || event.attendees.includes(userId)) && (!category || event.category === category)));
  }

  updateEvent(eventId: string, requesterUserId: string, patch: CalendarEventUpdate): CalendarEvent {
    const event = this.events.get(eventId);
    if (!event || event.userId !== requesterUserId) {
      throw new TypeError('Unknown event or unauthorized owner');
    }
    const candidate = Object.freeze({ ...event, ...patch, eventId, userId: event.userId });
    const start = Date.parse(candidate.startAt);
    const end = Date.parse(candidate.endAt);
    if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) {
      throw new TypeError('Calendar event must have a valid start and end time');
    }
    if (!candidate.title.trim() || !candidate.category.trim()) {
      throw new TypeError('Calendar event title and category are required');
    }
    if (candidate.reminders.some((reminder) => !Number.isSafeInteger(reminder.minutesBefore) || reminder.minutesBefore < 0)) {
      throw new TypeError('Reminder lead time must be a non-negative integer');
    }
    const allowedTypes = CALENDAR_EVENT_TYPES[candidate.category as 'health' | 'education' | 'commerce'];
    if (allowedTypes && !allowedTypes.includes(candidate.type as never)) {
      throw new TypeError(`Invalid ${candidate.category} calendar event type`);
    }
    const normalized = Object.freeze({
      ...candidate,
      reminders: Object.freeze(candidate.reminders.map((reminder) => Object.freeze({ ...reminder }))),
      attendees: Object.freeze([...new Set(candidate.attendees)]),
    });
    this.events.set(eventId, normalized);
    this.recordEvent('calendar.event.updated', normalized, new Date().toISOString());
    return normalized;
  }

  deleteEvent(eventId: string, requesterUserId: string): CalendarEvent {
    const event = this.events.get(eventId);
    if (!event || event.userId !== requesterUserId) {
      throw new TypeError('Unknown event or unauthorized owner');
    }
    const deleted = Object.freeze({ ...event, status: 'cancelled' as const });
    this.events.delete(eventId);
    this.recordEvent('calendar.event.cancelled', deleted, new Date().toISOString());
    return deleted;
  }

  listCalendarEvents(userId: string, filters: CalendarListFilters = {}): readonly CalendarEvent[] {
    let startBoundary: number | undefined;
    let endBoundary: number | undefined;

    if (filters.view === 'day' && filters.date) {
      const date = new Date(`${filters.date}T00:00:00.000Z`);
      startBoundary = date.getTime();
      endBoundary = startBoundary + (24 * 60 * 60 * 1000);
    } else if (filters.view === 'week' && filters.date) {
      const date = new Date(`${filters.date}T00:00:00.000Z`);
      const day = date.getUTCDay();
      startBoundary = date.getTime() - ((day === 0 ? 6 : day - 1) * 24 * 60 * 60 * 1000);
      endBoundary = startBoundary + (7 * 24 * 60 * 60 * 1000);
    } else if (filters.view === 'month' && filters.date) {
      const date = new Date(`${filters.date}T00:00:00.000Z`);
      startBoundary = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1);
      endBoundary = Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 1);
    } else if (filters.view === 'agenda') {
      if (filters.dateFrom) startBoundary = new Date(`${filters.dateFrom}T00:00:00.000Z`).getTime();
      if (filters.dateTo) {
        const dateTo = new Date(`${filters.dateTo}T00:00:00.000Z`);
        endBoundary = dateTo.getTime() + (24 * 60 * 60 * 1000);
      }
    } else if (filters.dateFrom || filters.dateTo) {
      if (filters.dateFrom) startBoundary = new Date(`${filters.dateFrom}T00:00:00.000Z`).getTime();
      if (filters.dateTo) endBoundary = new Date(`${filters.dateTo}T24:00:00.000Z`).getTime();
    }

    return Object.freeze([...this.events.values()].filter((event) => {
      if (event.userId !== userId && !event.attendees.includes(userId)) return false;
      if (filters.category && event.category !== filters.category) return false;
      if (filters.categories && !filters.categories.includes(event.category)) return false;
      const start = Date.parse(event.startAt);
      if (startBoundary !== undefined && start < startBoundary) return false;
      if (endBoundary !== undefined && start >= endBoundary) return false;
      return true;
    }));
  }

  scheduleEventReminders(event: CalendarEvent, now = new Date().toISOString()): readonly CalendarReminderSchedule[] {
    if (event.userId && !this.events.has(event.eventId)) throw new TypeError('Unknown calendar event');
    const start = Date.parse(event.startAt);
    if (!Number.isFinite(start)) throw new TypeError('Calendar event must have a valid start time');
    const schedules = event.reminders.map((reminder) => {
      const scheduled = Object.freeze({
        eventId: event.eventId,
        scheduledFor: new Date(start - (reminder.minutesBefore * 60 * 1000)).toISOString(),
        channels: Object.freeze([...CALENDAR_REMINDER_CHANNELS]),
      });
      this.reminderSchedules.set(`${event.eventId}:${reminder.minutesBefore}`, scheduled);
      return scheduled;
    });
    void now;
    return Object.freeze(schedules);
  }

  getEventRecords(eventId: string, requesterUserId: string): readonly CalendarEventRecord[] {
    const event = this.events.get(eventId);
    if (!event || event.userId !== requesterUserId) {
      throw new TypeError('Unknown event or unauthorized owner');
    }
    return Object.freeze([...(this.eventRecords.get(eventId) ?? [])]);
  }

  private recordEvent(eventName: CalendarEventName, event: CalendarEvent, at: string): void {
    if (!CALENDAR_EVENTS.includes(eventName)) throw new TypeError('Invalid calendar event name');
    const record = Object.freeze({ event: eventName, eventId: event.eventId, userId: event.userId, at });
    const existing = this.eventRecords.get(event.eventId) ?? [];
    this.eventRecords.set(event.eventId, [...existing, record]);
  }

  getReminderDueEvents(now: string): readonly CalendarEvent[] {
    const nowTime = Date.parse(now);
    if (!Number.isFinite(nowTime)) throw new TypeError('Reminder due time is invalid');
    const dueEventIds = new Set([...this.reminderSchedules.values()].filter((schedule) => Date.parse(schedule.scheduledFor) <= nowTime).map((schedule) => schedule.eventId));
    const dueEvents = [...this.events.values()].filter((event) => dueEventIds.has(event.eventId));
    for (const event of dueEvents) this.recordEvent('calendar.event.reminder_due', event, now);
    return Object.freeze(dueEvents);
  }

  resolveCalendarConflict(platformEvent: CalendarEvent, externalEvent: CalendarEvent): CalendarConflictResolution {
    return resolvePlatformConflict(platformEvent, externalEvent);
  }

  async requestCalendarSync(userId: string, provider: CalendarSyncProvider): Promise<CalendarSync> {
    const adapter = new UnconfiguredCalendarSyncAdapter();
    const sync = await adapter.connect(userId, provider);
    return this.recordSync(sync);
  }

  updateStatus(eventId: string, requesterUserId: string, status: CalendarEventStatus): CalendarEvent {
    const event = this.events.get(eventId);
    if (!event || event.userId !== requesterUserId) {
      throw new TypeError('Unknown event or unauthorized owner');
    }
    const updated: CalendarEvent = Object.freeze({ ...event, status });
    this.events.set(eventId, updated);
    this.recordEvent(status === 'cancelled' ? 'calendar.event.cancelled' : 'calendar.event.updated', updated, new Date().toISOString());
    return updated;
  }

  recordSync(sync: CalendarSync): CalendarSync {
    if (!sync.userId.trim()) {
      throw new TypeError('Calendar sync user is required');
    }
    if (!['google', 'outlook', 'apple'].includes(sync.provider)) {
      throw new TypeError('Invalid calendar sync provider');
    }
    if (!['inbound', 'outbound', 'bidirectional'].includes(sync.syncDirection)) {
      throw new TypeError('Invalid calendar sync direction');
    }
    const stored = Object.freeze({ ...sync });
    this.syncs.set(sync.syncId, stored);
    return stored;
  }

  getSync(syncId: string, requesterUserId: string): CalendarSync | undefined {
    const sync = this.syncs.get(syncId);
    return sync?.userId === requesterUserId ? sync : undefined;
  }

  revokeSync(syncId: string, requesterUserId: string, now = new Date().toISOString()): CalendarSync {
    const sync = this.syncs.get(syncId);
    if (!sync || sync.userId !== requesterUserId) {
      throw new TypeError('Unknown calendar sync or unauthorized user');
    }
    const revoked: CalendarSync = Object.freeze({ ...sync, status: 'revoked' });
    this.syncs.set(syncId, revoked);
    return revoked;
  }
}


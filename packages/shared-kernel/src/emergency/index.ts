export type EmergencyStatus = 'detected' | 'awaiting_sos_tap' | 'activated' | 'location_missing' | 'provider_unavailable';

export interface EmergencyContact {
  readonly contactId: string;
  readonly name: string;
  readonly phone: string;
  readonly channel: 'sms' | 'voice' | 'whatsapp';
}

export interface EmergencyLocation {
  readonly latitude: number;
  readonly longitude: number;
  readonly accuracyMeters?: number;
  readonly capturedAt: string;
}

export interface EmergencyErCandidate {
  readonly erId: string;
  readonly name: string;
  readonly latitude: number;
  readonly longitude: number;
  readonly available: boolean;
}

export interface EmergencyEvent {
  readonly emergencyId: string;
  readonly userId: string;
  readonly actorSubjectId: string;
  readonly status: EmergencyStatus;
  readonly sourceText: string;
  readonly location?: EmergencyLocation;
  readonly nearestErIds: readonly string[];
  readonly breakGlassId?: string;
  readonly auditLogId: string;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface EmergencyNotificationAdapter {
  notify(contact: EmergencyContact, event: EmergencyEvent): Promise<{ readonly status: 'queued' | 'unconfigured' | 'failed'; readonly error?: string }>;
}

export interface EmergencyDeliveryEvidence {
  readonly emergencyId: string;
  readonly contactId: string;
  readonly channel: EmergencyContact['channel'];
  readonly status: 'queued' | 'unconfigured' | 'failed';
  readonly error?: string;
  readonly recordedAt: string;
}

export class UnconfiguredEmergencyNotificationAdapter implements EmergencyNotificationAdapter {
  async notify(_contact: EmergencyContact, _event: EmergencyEvent): Promise<{ readonly status: 'unconfigured' }> {
    return Object.freeze({ status: 'unconfigured' });
  }
}

export interface EmergencyServiceDependencies {
  readonly notifications: EmergencyNotificationAdapter;
}

export class EmergencyResponseService {
  private readonly events = new Map<string, EmergencyEvent>();
  private readonly ers = new Map<string, EmergencyErCandidate>();
  private readonly contacts = new Map<string, readonly EmergencyContact[]>();
  private readonly deliveryEvidence = new Map<string, readonly EmergencyDeliveryEvidence[]>();
  private readonly notifications: EmergencyNotificationAdapter;

  constructor(dependencies: EmergencyServiceDependencies) {
    this.notifications = dependencies.notifications;
  }

  detectEmergency(sourceText: string): { readonly detected: boolean; readonly warning: 'Call local emergency services immediately' | null } {
    const normalized = sourceText.trim().toLowerCase();
    const emergencyTerms = /\b(chest pain|heart attack|stroke|severe bleeding|cannot breathe|unconscious|suffocating)\b/;
    const detected = emergencyTerms.test(normalized);
    return Object.freeze({ detected, warning: detected ? 'Call local emergency services immediately' : null });
  }

  registerEmergencyContacts(userId: string, contacts: readonly EmergencyContact[]): void {
    if (!userId.trim()) throw new TypeError('Emergency user is required');
    if (contacts.some((contact) => !contact.contactId.trim() || !contact.name.trim() || !contact.phone.trim())) {
      throw new TypeError('Emergency contact fields are required');
    }
    this.contacts.set(userId, Object.freeze([...contacts].map((contact) => Object.freeze({ ...contact }))));
  }

  registerEr(candidate: EmergencyErCandidate): EmergencyErCandidate {
    if (!candidate.erId.trim() || !candidate.name.trim()) throw new TypeError('ER id and name are required');
    if (!Number.isFinite(candidate.latitude) || !Number.isFinite(candidate.longitude)) throw new TypeError('ER coordinates are invalid');
    const saved = Object.freeze({ ...candidate });
    this.ers.set(saved.erId, saved);
    return saved;
  }

  async activate(input: {
    readonly emergencyId: string;
    readonly userId: string;
    readonly actorSubjectId: string;
    readonly sourceText: string;
    readonly sosTapped: boolean;
    readonly location?: EmergencyLocation;
    readonly sosConsentGranted?: boolean;
    readonly breakGlassId?: string;
    readonly breakGlassActorSubjectId?: string;
    readonly breakGlassActorRole?: 'provider' | 'reviewer';
    readonly consentScopeId?: string;
  }, now = new Date().toISOString(), auditLogId = crypto.randomUUID()): Promise<EmergencyEvent> {
    if (!input.userId.trim() || !input.actorSubjectId.trim() || input.userId !== input.actorSubjectId) {
      throw new TypeError('Emergency activation requires the authenticated user');
    }
    if (!input.emergencyId.trim()) throw new TypeError('Emergency id is required');
    if (!this.detectEmergency(input.sourceText).detected) {
      throw new TypeError('Source text is not classified as an emergency');
    }
    if (!input.sosTapped || input.sosConsentGranted === false) {
      throw new TypeError('Emergency activation requires an explicit SOS tap and SOS consent');
    }
    if (input.breakGlassActorSubjectId !== undefined || input.breakGlassActorRole !== undefined || input.consentScopeId !== undefined) {
      if (!input.breakGlassId?.trim() || !input.breakGlassActorSubjectId?.trim() || !input.consentScopeId?.trim()) {
        throw new TypeError('Break-glass emergency activation requires a break-glass id, actor and consent scope');
      }
      if (input.breakGlassActorRole !== 'provider') {
        throw new TypeError('Unauthorized break-glass emergency actor');
      }
      if (input.breakGlassActorSubjectId === input.userId) {
        throw new TypeError('Break-glass actor must not be the emergency subject');
      }
    }

    let status: EmergencyStatus = 'activated';
    if (!input.location) status = 'location_missing';

    const nearest = input.location ? [...this.ers.values()].filter((er) => er.available).map((er) => ({
      er,
      distanceKm: this.haversineKm(input.location!.latitude, input.location!.longitude, er.latitude, er.longitude),
    })).sort((left, right) => left.distanceKm - right.distanceKm).map((result) => result.er.erId) : [];

    const event = Object.freeze<EmergencyEvent>({
      emergencyId: input.emergencyId,
      userId: input.userId,
      actorSubjectId: input.actorSubjectId,
      status,
      sourceText: input.sourceText.trim(),
      ...(input.location ? { location: Object.freeze({ ...input.location }) } : {}),
      nearestErIds: Object.freeze(nearest),
      ...(input.breakGlassId ? { breakGlassId: input.breakGlassId } : {}),
      auditLogId,
      createdAt: now,
      updatedAt: now,
    });
    this.events.set(event.emergencyId, event);

    if (input.location) {
      const evidence: EmergencyDeliveryEvidence[] = [];
      for (const contact of this.contacts.get(input.userId) ?? []) {
        let delivery: Awaited<ReturnType<EmergencyNotificationAdapter['notify']>>;
        try {
          delivery = await this.notifications.notify(contact, event);
        } catch (error) {
          delivery = Object.freeze({ status: 'failed', error: error instanceof Error ? error.message : 'Notification delivery failed' });
        }
        evidence.push(Object.freeze({
          emergencyId: event.emergencyId,
          contactId: contact.contactId,
          channel: contact.channel,
          status: delivery.status,
          ...(delivery.error ? { error: delivery.error } : {}),
          recordedAt: now,
        }));
      }
      if (evidence.length) this.deliveryEvidence.set(event.emergencyId, Object.freeze(evidence));
      if (evidence.some((item) => item.status === 'unconfigured')) {
        const providerUnavailable = Object.freeze<EmergencyEvent>({ ...event, status: 'provider_unavailable', updatedAt: now });
        this.events.set(providerUnavailable.emergencyId, providerUnavailable);
        return providerUnavailable;
      }
    }
    return event;
  }

  getEmergency(emergencyId: string, requesterUserId: string): EmergencyEvent | undefined {
    if (!requesterUserId.trim()) return undefined;
    const event = this.events.get(emergencyId);
    return event?.userId === requesterUserId ? event : undefined;
  }

  getDeliveryEvidence(emergencyId: string, requesterUserId?: string): readonly EmergencyDeliveryEvidence[] {
    if (!emergencyId.trim()) return Object.freeze([]);
    const event = this.events.get(emergencyId);
    if (!event) return Object.freeze([]);
    if (requesterUserId !== undefined && event.userId !== requesterUserId) return Object.freeze([]);
    return this.deliveryEvidence.get(emergencyId) ?? Object.freeze([]);
  }

  listEmergencies(requesterUserId: string): readonly EmergencyEvent[] {
    if (!requesterUserId.trim()) return Object.freeze([]);
    return Object.freeze([...this.events.values()].filter((event) => event.userId === requesterUserId));
  }

  private haversineKm(latitude1: number, longitude1: number, latitude2: number, longitude2: number): number {
    if (!Number.isFinite(latitude1) || !Number.isFinite(longitude1) || !Number.isFinite(latitude2) || !Number.isFinite(longitude2)) {
      throw new TypeError('Emergency location coordinates are invalid');
    }
    const radians = (degrees: number) => degrees * Math.PI / 180;
    const earthRadiusKm = 6371;
    const latitudeDelta = radians(latitude2 - latitude1);
    const longitudeDelta = radians(longitude2 - longitude1);
    const first = radians(latitude1);
    const second = radians(latitude2);
    const haversine = Math.sin(latitudeDelta / 2) ** 2 + Math.cos(first) * Math.cos(second) * Math.sin(longitudeDelta / 2) ** 2;
    return earthRadiusKm * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
  }
}

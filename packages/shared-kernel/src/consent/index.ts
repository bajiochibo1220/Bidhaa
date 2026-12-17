export type ConsentDataClass = 'public' | 'internal' | 'personal' | 'sensitive';

export interface ConsentGrantInput {
  readonly subjectId: string;
  readonly purpose: string;
  readonly data: readonly string[];
  readonly recipient: string;
  readonly dataClassification: ConsentDataClass;
  readonly scope: 'one_time' | 'bounded' | 'ongoing';
  readonly expiresAt?: string;
}

export interface ConsentGrant extends ConsentGrantInput {
  readonly consentId: string;
  readonly grantedAt: string;
  readonly revokedAt?: string;
  readonly active: boolean;
}

export interface ConsentAuditEvent {
  readonly consentId: string;
  readonly subjectId: string;
  readonly action: 'granted' | 'revoked' | 'denied' | 'expired' | 'check' | 'break_glass_initiated' | 'break_glass_reviewed';
  readonly occurredAt: string;
  readonly reason?: string;
}

export type ConsentScopeStatus = 'active' | 'revoked' | 'expired';
export type ConsentChannel = 'in_app' | 'sms' | 'email' | 'api' | 'whatsapp' | 'push';

export interface ConsentScopeInput {
  readonly userId: string;
  readonly grantedTo: { readonly type: 'facility' | 'organization' | 'domain' | 'individual'; readonly id: string };
  readonly category: string;
  readonly facilityId?: string;
  readonly dataType: string;
  readonly purpose: string;
  readonly channel: ConsentChannel;
  readonly expiresAt?: string;
}

export interface ConsentScope extends ConsentScopeInput {
  readonly consentId: string;
  readonly grantedAt: string;
  readonly revokedAt?: string;
  readonly status: ConsentScopeStatus;
}

export interface BreakGlassAccessInput {
  readonly userId: string;
  readonly consentScopeId: string;
  readonly actorSubjectId: string;
  readonly actorRole: 'provider' | 'staff';
  readonly reason: string;
  readonly expiresAt: string;
}

export interface BreakGlassAccess extends BreakGlassAccessInput {
  readonly breakGlassId: string;
  readonly initiatedAt: string;
  readonly status: 'initiated' | 'reviewed';
  readonly reviewedAt?: string;
  readonly reviewerSubjectId?: string;
  readonly reviewDecision?: 'approved' | 'rejected';
  readonly reviewNotes?: string;
}

export class ConsentStore {
  private readonly grants = new Map<string, ConsentGrant>();
  private readonly scopes = new Map<string, ConsentScope>();
  private readonly breakGlassRecords = new Map<string, BreakGlassAccess>();
  private readonly audit: ConsentAuditEvent[] = [];

  grant(input: ConsentGrantInput, consentId = crypto.randomUUID(), now = new Date().toISOString()): ConsentGrant {
    if (!input.subjectId.trim() || !input.purpose.trim() || !input.recipient.trim() || input.data.length === 0) {
      throw new TypeError('Subject, purpose, recipient and data are required');
    }
    const grantedAt = Date.parse(now);
    if (!Number.isFinite(grantedAt)) throw new TypeError('Consent grant time is invalid');

    if (input.expiresAt) {
      const expiry = Date.parse(input.expiresAt);
      if (!Number.isFinite(expiry) || expiry <= grantedAt) {
        throw new TypeError('Consent expiry must be a valid future timestamp');
      }
    }

    const grant: ConsentGrant = Object.freeze({
      ...input,
      consentId,
      grantedAt: now,
      active: true,
    });

    this.grants.set(consentId, grant);
    this.audit.push(Object.freeze({
      consentId,
      subjectId: input.subjectId,
      action: 'granted',
      occurredAt: now,
    }));
    return grant;
  }

  revoke(consentId: string, now = new Date().toISOString(), reason?: string): ConsentGrant {
    const current = this.grants.get(consentId);
    if (!current) {
      throw new TypeError('Unknown consent grant');
    }

    const revoked: ConsentGrant = Object.freeze({
      ...current,
      active: false,
      revokedAt: now,
    });
    this.grants.set(consentId, revoked);
    this.audit.push(Object.freeze({
      consentId,
      subjectId: current.subjectId,
      action: 'revoked',
      occurredAt: now,
      ...(reason !== undefined ? { reason } : {}),
    }));
    return revoked;
  }

  isGranted(input: { subjectId: string; purpose: string; data: readonly string[]; recipient: string }, now = new Date()): boolean {
    return [...this.grants.values()].some((grant) => {
      if (!grant.active || grant.subjectId !== input.subjectId || grant.purpose !== input.purpose || grant.recipient !== input.recipient) {
        return false;
      }
      if (grant.revokedAt) {
        return false;
      }
      if (grant.expiresAt && Date.parse(grant.expiresAt) <= now.getTime()) {
        return false;
      }
      return input.data.every((field) => grant.data.includes(field));
    });
  }

  get(consentId: string): ConsentGrant | undefined {
    return this.grants.get(consentId);
  }

  list(subjectId: string): readonly ConsentGrant[] {
    return Object.freeze([...this.grants.values()].filter((grant) => grant.subjectId === subjectId));
  }

  getAuditEvents(subjectId: string): readonly ConsentAuditEvent[] {
    return Object.freeze(this.audit.filter((event) => event.subjectId === subjectId));
  }

  grantConsent(userId: string, scope: Omit<ConsentScopeInput, 'userId'>, consentId = crypto.randomUUID(), now = new Date().toISOString(), nowDate = new Date(now)): ConsentScope {
    return this.createScope({ ...scope, userId }, consentId, now, nowDate);
  }

  revokeConsent(consentId: string, userId: string, reason: string, now = new Date().toISOString(), nowDate = new Date(now)): ConsentScope {
    const scope = this.scopes.get(consentId);
    if (!scope) throw new TypeError('Unknown consent scope');
    if (scope.userId !== userId) throw new TypeError('Unauthorized consent revoke');
    if (scope.status === 'revoked') return scope;
    if (scope.status === 'expired' || (scope.expiresAt && Date.parse(scope.expiresAt) <= nowDate.getTime())) {
      throw new TypeError('Consent is expired');
    }
    return this.revokeScope(consentId, now, reason);
  }

  createScope(input: ConsentScopeInput, consentId = crypto.randomUUID(), now = new Date().toISOString(), nowDate = new Date(now)): ConsentScope {
    if (!input.userId.trim() || !input.category.trim() || !input.dataType.trim() || !input.purpose.trim() || !input.grantedTo.id.trim()) {
      throw new TypeError('User, recipient, category, data type and purpose are required');
    }
    if (!Number.isFinite(nowDate.getTime())) throw new TypeError('Consent grant time is invalid');
    if (input.expiresAt) {
      const expiry = Date.parse(input.expiresAt);
      if (!Number.isFinite(expiry) || expiry <= nowDate.getTime()) {
        throw new TypeError('Consent expiry must be a valid future timestamp');
      }
    }

    const scope: ConsentScope = Object.freeze({
      ...input,
      consentId,
      grantedAt: now,
      status: 'active',
    });
    this.scopes.set(consentId, scope);
    this.audit.push(Object.freeze({ consentId, subjectId: input.userId, action: 'granted', occurredAt: now }));
    return scope;
  }

  revokeScope(consentId: string, now = new Date().toISOString(), reason?: string): ConsentScope {
    const current = this.scopes.get(consentId);
    if (!current) {
      throw new TypeError('Unknown consent scope');
    }
    const revoked: ConsentScope = Object.freeze({
      ...current,
      status: 'revoked',
      revokedAt: now,
    });
    this.scopes.set(consentId, revoked);
    this.audit.push(Object.freeze({ consentId, subjectId: current.userId, action: 'revoked', occurredAt: now, ...(reason !== undefined ? { reason } : {}) }));
    return revoked;
  }

  getScope(consentId: string): ConsentScope | undefined {
    return this.scopes.get(consentId);
  }

  listScopes(userId: string): readonly ConsentScope[] {
    return Object.freeze([...this.scopes.values()].filter((scope) => scope.userId === userId));
  }

  checkConsent(userId: string, input: { readonly category: string; readonly facilityId?: string; readonly grantedToId?: string; readonly dataType: string; readonly purpose: string; readonly channel: ConsentChannel }, now = new Date()): Readonly<{ granted: boolean; reason: string }> {
    const matches = [...this.scopes.values()].filter((candidate) => candidate.userId === userId
      && candidate.category === input.category
      && candidate.dataType === input.dataType
      && candidate.purpose === input.purpose
      && candidate.channel === input.channel
      && (!input.grantedToId || candidate.grantedTo.id === input.grantedToId)
      && (!input.facilityId || candidate.facilityId === input.facilityId));
    const active = matches.find((scope) => scope.status === 'active'
      && (!scope.expiresAt || Date.parse(scope.expiresAt) > now.getTime()));
    if (active) {
      this.audit.push(Object.freeze({ consentId: active.consentId, subjectId: userId, action: 'check', occurredAt: now.toISOString() }));
      return Object.freeze({ granted: true, reason: 'Consent active' });
    }
    const expired = matches.filter((scope) => scope.status === 'active' && scope.expiresAt && Date.parse(scope.expiresAt) <= now.getTime());
    for (const scope of expired) {
      this.scopes.set(scope.consentId, Object.freeze({ ...scope, status: 'expired' }));
      this.audit.push(Object.freeze({ consentId: scope.consentId, subjectId: scope.userId, action: 'expired', occurredAt: now.toISOString() }));
    }
    if (expired.length > 0 || matches.some((scope) => scope.status === 'expired')) {
      return Object.freeze({ granted: false, reason: 'Consent expired' });
    }
    if (matches.some((scope) => scope.status === 'revoked')) {
      return Object.freeze({ granted: false, reason: 'Consent revoked' });
    }
    return Object.freeze({ granted: false, reason: 'No matching consent scope' });
  }

  listConsents(userId: string, filters: Partial<Pick<ConsentScopeInput, 'category' | 'facilityId' | 'dataType' | 'purpose' | 'channel'> > = {}, now = new Date()) {
    return Object.freeze([...this.scopes.values()].filter((scope) => {
      if (scope.userId !== userId || scope.status !== 'active') return false;
      if (scope.expiresAt && Date.parse(scope.expiresAt) <= now.getTime()) return false;
      return (!filters.category || scope.category === filters.category)
        && (!filters.facilityId || scope.facilityId === filters.facilityId)
        && (!filters.dataType || scope.dataType === filters.dataType)
        && (!filters.purpose || scope.purpose === filters.purpose)
        && (!filters.channel || scope.channel === filters.channel);
    }));
  }

  getAuditLog(userId: string): readonly ConsentAuditEvent[] {
    return this.getAuditEvents(userId);
  }

  getConsentCenterView(userId: string, now = new Date()) {
    return Object.freeze({
      active: this.listConsents(userId, {}, now),
      audit: this.getAuditLog(userId),
      breakGlass: this.listBreakGlassForUser(userId),
    });
  }

  getConsentCenterRows(userId: string, requesterUserId: string, filters: Partial<Pick<ConsentScopeInput, 'category' | 'facilityId' | 'dataType' | 'purpose' | 'channel'>> = {}, now = new Date()) {
    if (userId !== requesterUserId) throw new TypeError('Unauthorized consent view');
    return Object.freeze(this.listConsents(userId, filters, now).map((scope) => Object.freeze({
      consentId: scope.consentId,
      category: scope.category,
      facilityId: scope.facilityId ?? scope.grantedTo.id,
      dataType: scope.dataType,
      purpose: scope.purpose,
      expiresAt: scope.expiresAt,
      action: 'Revoke' as const,
    })));
  }

  explainRevokeImpact(consentId: string, userId: string): Readonly<{ plainLanguage: string; recipient: string; category: string; dataType: string }> {
    const scope = this.scopes.get(consentId);
    if (!scope || scope.userId !== userId) {
      throw new TypeError('Unknown consent scope or unauthorized user');
    }
    const recipient = scope.grantedTo.type === 'facility' ? 'the facility' : 'the organization or service';
    return Object.freeze({
      plainLanguage: `Revoking this consent means ${recipient} will not access ${scope.dataType} for ${scope.purpose} until you grant consent again.`,
      recipient: scope.grantedTo.id,
      category: scope.category,
      dataType: scope.dataType,
    });
  }

  revokeAllConsents(userId: string, requesterUserId: string, filters: Partial<Pick<ConsentScopeInput, 'category' | 'facilityId' | 'dataType' | 'purpose' | 'channel'>> = {}, reason = 'User revoked consents', now = new Date().toISOString(), nowDate = new Date(now)): readonly ConsentScope[] {
    if (userId !== requesterUserId) throw new TypeError('Unauthorized consent revoke');
    const revoked: ConsentScope[] = [];
    for (const scope of this.scopes.values()) {
      if (scope.userId !== userId || scope.status !== 'active') continue;
      if (filters.category && scope.category !== filters.category) continue;
      if (filters.facilityId && scope.facilityId !== filters.facilityId) continue;
      if (filters.dataType && scope.dataType !== filters.dataType) continue;
      if (filters.purpose && scope.purpose !== filters.purpose) continue;
      if (filters.channel && scope.channel !== filters.channel) continue;
      revoked.push(this.revokeScope(scope.consentId, now, reason));
    }
    return Object.freeze(revoked);
  }

  expireConsents(now = new Date(), nowIso = now.toISOString(), reason = 'Consent expiry reached'): readonly ConsentScope[] {
    const expired: ConsentScope[] = [];
    for (const scope of this.scopes.values()) {
      if (scope.status === 'active' && scope.expiresAt && Date.parse(scope.expiresAt) <= now.getTime()) {
        const record = Object.freeze({ ...scope, status: 'expired' as const });
        this.scopes.set(scope.consentId, record);
        this.audit.push(Object.freeze({ consentId: scope.consentId, subjectId: scope.userId, action: 'expired', occurredAt: nowIso, reason }));
        expired.push(record);
      }
    }
    return Object.freeze(expired);
  }

  isScopeGranted(input: {
    readonly consentId: string;
    readonly userId: string;
    readonly recipientId: string;
    readonly category: string;
    readonly dataType: string;
    readonly purpose: string;
    readonly channel: ConsentChannel;
  }, now = new Date(), nowIso = now.toISOString()): boolean {
    const scope = this.scopes.get(input.consentId);
    if (!scope || scope.status !== 'active' || scope.userId !== input.userId || scope.grantedTo.id !== input.recipientId) {
      return false;
    }
    if (scope.category !== input.category || scope.dataType !== input.dataType || scope.purpose !== input.purpose || scope.channel !== input.channel) {
      return false;
    }
    if (scope.expiresAt && Date.parse(scope.expiresAt) <= now.getTime()) {
      const expired = Object.freeze({ ...scope, status: 'expired' as const });
      this.scopes.set(scope.consentId, expired);
      this.audit.push(Object.freeze({ consentId: scope.consentId, subjectId: scope.userId, action: 'expired', occurredAt: nowIso }));
      return false;
    }
    return true;
  }

  initiateBreakGlass(input: BreakGlassAccessInput, breakGlassId = crypto.randomUUID(), now = new Date().toISOString(), nowDate = new Date(now)): BreakGlassAccess {
    if (input.actorRole !== 'provider') {
      throw new TypeError('Unauthorized break-glass actor');
    }
    if (!input.reason.trim() || !input.actorSubjectId.trim() || !input.userId.trim() || !input.consentScopeId.trim()) {
      throw new TypeError('Break-glass user, scope, actor and reason are required');
    }
    if (!this.scopes.has(input.consentScopeId)) {
      throw new TypeError('Unknown consent scope');
    }
    if (Date.parse(input.expiresAt) <= nowDate.getTime()) {
      throw new TypeError('Break-glass expiry must be in the future');
    }

    const access: BreakGlassAccess = Object.freeze({
      ...input,
      breakGlassId,
      initiatedAt: now,
      status: 'initiated',
    });
    this.breakGlassRecords.set(breakGlassId, access);
    this.audit.push(Object.freeze({ consentId: input.consentScopeId, subjectId: input.userId, action: 'break_glass_initiated', occurredAt: now, reason: input.reason }));
    return access;
  }

  reviewBreakGlass(input: {
    readonly breakGlassId: string;
    readonly reviewerSubjectId: string;
    readonly reviewerRole: 'reviewer' | 'provider';
    readonly decision: 'approved' | 'rejected';
    readonly notes?: string;
  }, now = new Date().toISOString()): BreakGlassAccess {
    if (input.reviewerRole !== 'reviewer') {
      throw new TypeError('Unauthorized break-glass reviewer');
    }
    const current = this.breakGlassRecords.get(input.breakGlassId);
    if (!current) {
      throw new TypeError('Unknown break-glass access');
    }
    const reviewed: BreakGlassAccess = Object.freeze({
      ...current,
      status: 'reviewed',
      reviewedAt: now,
      reviewerSubjectId: input.reviewerSubjectId,
      reviewDecision: input.decision,
      ...(input.notes !== undefined ? { reviewNotes: input.notes } : {}),
    });
    this.breakGlassRecords.set(input.breakGlassId, reviewed);
    this.audit.push(Object.freeze({ consentId: current.consentScopeId, subjectId: current.userId, action: 'break_glass_reviewed', occurredAt: now, reason: input.decision }));
    return reviewed;
  }

  getBreakGlassAccess(breakGlassId: string): BreakGlassAccess | undefined {
    return this.breakGlassRecords.get(breakGlassId);
  }

  listBreakGlassForUser(userId: string): readonly BreakGlassAccess[] {
    return Object.freeze([...this.breakGlassRecords.values()].filter((access) => access.userId === userId));
  }

  getBreakGlassLog(userId: string): readonly BreakGlassAccess[] {
    return this.listBreakGlassForUser(userId);
  }

  breakGlass(actorId: string, patientId: string, reason: string, now = new Date(), expiresAt = new Date(now.getTime() + 60 * 60 * 1000).toISOString()): BreakGlassAccess {
    const scope = [...this.scopes.values()].find((candidate) => candidate.userId === patientId && candidate.status === 'active');
    if (!scope) throw new TypeError('No active consent scope for break-glass patient');
    return this.initiateBreakGlass({
      userId: patientId,
      consentScopeId: scope.consentId,
      actorSubjectId: actorId,
      actorRole: 'provider',
      reason,
      expiresAt,
    }, crypto.randomUUID(), now.toISOString(), now);
  }

  listBreakGlassReviewQueue(): readonly BreakGlassAccess[] {
    return Object.freeze([...this.breakGlassRecords.values()].filter((access) => access.status === 'initiated'));
  }

  reviewBreakGlassAccess(accessId: string, reviewerId: string, decision: 'approved' | 'rejected', notes?: string, now = new Date().toISOString()) {
    return this.reviewBreakGlass({
      breakGlassId: accessId,
      reviewerSubjectId: reviewerId,
      reviewerRole: 'reviewer',
      decision,
      ...(notes !== undefined ? { notes } : {}),
    }, now);
  }
}

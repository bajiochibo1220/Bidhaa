export type TimeBankDurationUnit = 'hour' | 'day' | 'month' | 'year';
export type TimeBankPackageStatus = 'draft' | 'active' | 'inactive';
export type TimeBankPurchaseStatus = 'pending' | 'confirmed' | 'failed';
export type VisibilityEntitlementStatus = 'pending_payment' | 'active' | 'failed' | 'expired' | 'refunded';
export type TimeBankRefundStatus = 'pending' | 'confirmed' | 'failed';
export type TimeBankAction = 'package.register' | 'purchase' | 'refund' | 'entitlement.read' | 'purchase.list' | 'audit.read' | 'entitlement.expire';

export interface TimeBankAuthorizationRequest {
  readonly actorId: string;
  readonly action: TimeBankAction;
  readonly resourceId?: string;
}

export type TimeBankAuthorizationPolicy = (request: TimeBankAuthorizationRequest) => boolean;

export interface TimeBankPackage {
  readonly packageId: string;
  readonly name: string;
  readonly placementScope: string;
  readonly durationValue: number;
  readonly durationUnit: TimeBankDurationUnit;
  readonly durationSeconds: number;
  readonly priceAmountMinorUnits?: number;
  readonly currency?: string;
  readonly eligibleCategories: readonly string[];
  readonly termsVersion: string;
  readonly pricingApprovalRef?: string;
  readonly status: TimeBankPackageStatus;
  readonly createdBy: string;
}

export interface RegisterTimeBankPackageInput extends Omit<TimeBankPackage, 'createdBy'> {}

export interface TimeBankPurchaseInput {
  readonly purchaserId: string;
  readonly ownerId: string;
  readonly packageId: string;
  readonly contentId: string;
  readonly category: string;
  readonly idempotencyKey?: string;
}

export interface TimeBankPurchaseAttempt {
  readonly purchaseAttemptId: string;
  readonly idempotencyKey: string;
  readonly packageId: string;
  readonly purchaserId: string;
  readonly ownerId: string;
  readonly contentId: string;
  readonly category: string;
  readonly amountMinorUnits: number;
  readonly currency: string;
  readonly termsVersion: string;
  readonly status: TimeBankPurchaseStatus;
  readonly providerReference?: string;
  readonly createdAt: string;
  readonly confirmedAt?: string;
}

export interface VisibilityEntitlement {
  readonly entitlementId: string;
  readonly purchaseAttemptId: string;
  readonly packageId: string;
  readonly ownerId: string;
  readonly contentId: string;
  readonly category: string;
  readonly placementScope: string;
  readonly status: VisibilityEntitlementStatus;
  readonly label: 'Sponsored';
  readonly startsAt?: string;
  readonly endsAt?: string;
  readonly createdAt: string;
}

export interface TimeBankPaymentRequest {
  readonly purchaseAttemptId: string;
  readonly ownerId: string;
  readonly amountMinorUnits: number;
  readonly currency: string;
  readonly idempotencyKey: string;
}

export type TimeBankPaymentResult =
  | { readonly status: 'confirmed'; readonly providerReference: string }
  | { readonly status: 'declined'; readonly providerReference?: string }
  | { readonly status: 'unconfigured' };

export interface TimeBankPaymentGateway {
  charge(request: TimeBankPaymentRequest): Promise<TimeBankPaymentResult>;
  refund(request: TimeBankRefundPaymentRequest): Promise<TimeBankRefundPaymentResult>;
}

export class UnconfiguredTimeBankPaymentGateway implements TimeBankPaymentGateway {
  async charge(_request: TimeBankPaymentRequest): Promise<TimeBankPaymentResult> {
    return Object.freeze({ status: 'unconfigured' });
  }

  async refund(_request: TimeBankRefundPaymentRequest): Promise<TimeBankRefundPaymentResult> {
    return Object.freeze({ status: 'unconfigured' });
  }
}

export interface TimeBankRefundInput {
  readonly requesterId: string;
  readonly purchaseAttemptId: string;
  readonly reason: string;
  readonly idempotencyKey: string;
}

export interface TimeBankRefundPaymentRequest {
  readonly purchaseAttemptId: string;
  readonly originalProviderReference: string;
  readonly amountMinorUnits: number;
  readonly currency: string;
  readonly idempotencyKey: string;
}

export type TimeBankRefundPaymentResult =
  | { readonly status: 'confirmed'; readonly providerReference: string }
  | { readonly status: 'declined'; readonly providerReference?: string }
  | { readonly status: 'unconfigured' };

export interface TimeBankRefundRecord {
  readonly refundId: string;
  readonly purchaseAttemptId: string;
  readonly ownerId: string;
  readonly amountMinorUnits: number;
  readonly currency: string;
  readonly reason: string;
  readonly idempotencyKey: string;
  readonly status: TimeBankRefundStatus;
  readonly providerReference?: string;
  readonly createdAt: string;
  readonly confirmedAt?: string;
}

export type TimeBankEventType =
  | 'visibility.package.registered'
  | 'visibility.purchase.pending'
  | 'visibility.purchase.confirmed'
  | 'visibility.purchase.failed'
  | 'visibility.entitlement.expired'
  | 'visibility.refund.pending'
  | 'visibility.refund.confirmed'
  | 'visibility.refund.failed';

export interface TimeBankEvent {
  readonly eventId: string;
  readonly event: TimeBankEventType;
  readonly ownerId: string;
  readonly packageId: string;
  readonly occurredAt: string;
  readonly metadata: Readonly<Record<string, string>>;
}

export interface SponsoredPlacement {
  readonly id: string;
  readonly kind: 'organic' | 'sponsored';
  readonly label?: 'Sponsored';
}

export function splitSponsoredPlacements<T extends Pick<SponsoredPlacement, 'id' | 'kind'>>(
  placements: readonly T[],
): Readonly<{ organic: readonly T[]; sponsored: readonly (T & { readonly label: 'Sponsored' })[] }> {
  return Object.freeze({
    organic: Object.freeze(placements.filter((placement) => placement.kind === 'organic')),
    sponsored: Object.freeze(placements
      .filter((placement) => placement.kind === 'sponsored')
      .map((placement) => Object.freeze({ ...placement, label: 'Sponsored' as const }))),
  });
}

export class TimeBankStore {
  private readonly packages = new Map<string, TimeBankPackage>();
  private readonly purchaseAttempts = new Map<string, TimeBankPurchaseAttempt>();
  private readonly entitlements = new Map<string, VisibilityEntitlement>();
  private readonly refunds = new Map<string, TimeBankRefundRecord>();
  private readonly events: TimeBankEvent[] = [];
  private readonly paymentGateway: TimeBankPaymentGateway;
  private readonly authorizationPolicy: TimeBankAuthorizationPolicy;

  constructor(
    paymentGateway: TimeBankPaymentGateway = new UnconfiguredTimeBankPaymentGateway(),
    authorizationPolicy: TimeBankAuthorizationPolicy = () => false,
  ) {
    this.paymentGateway = paymentGateway;
    this.authorizationPolicy = authorizationPolicy;
  }

  registerPackage(input: RegisterTimeBankPackageInput, actorId: string, now = new Date().toISOString()): TimeBankPackage {
    this.assertAuthorized({ actorId, action: 'package.register' }, 'Only authorized pricing authority may register packages');
    if (!Number.isFinite(new Date(now).getTime())) throw new TypeError('Package registration time is invalid');
    if (!input.packageId.trim() || !input.name.trim() || !input.placementScope.trim() || !input.termsVersion.trim()) {
      throw new TypeError('Package id, name, placement scope and terms version are required');
    }
    if (!['hour', 'day', 'month', 'year'].includes(input.durationUnit)) {
      throw new TypeError('Package duration unit is invalid');
    }
    if (!Number.isSafeInteger(input.durationValue) || input.durationValue <= 0 ||
      !Number.isSafeInteger(input.durationSeconds) || input.durationSeconds <= 0) {
      throw new RangeError('Package duration must use positive, explicit units and seconds');
    }
    if (input.eligibleCategories.length === 0 || input.eligibleCategories.some((category) => !category.trim())) {
      throw new TypeError('Package must define eligible categories');
    }
    if (input.status === 'active' && (
      input.priceAmountMinorUnits === undefined ||
      !Number.isSafeInteger(input.priceAmountMinorUnits) ||
      input.priceAmountMinorUnits <= 0 ||
      !input.currency ||
      !/^[A-Z]{3}$/.test(input.currency) ||
      !input.pricingApprovalRef?.trim()
    )) {
      throw new TypeError('Active packages require an approved price, currency and pricing approval reference');
    }
    if (this.packages.has(input.packageId)) throw new TypeError('Time-Bank package already exists');
    const timeBankPackage = Object.freeze({
      ...input,
      eligibleCategories: Object.freeze([...input.eligibleCategories]),
      createdBy: actorId,
    });
    this.packages.set(timeBankPackage.packageId, timeBankPackage);
    this.events.push(this.createEvent('visibility.package.registered', actorId, timeBankPackage.packageId, now));
    return timeBankPackage;
  }

  listPackages(): readonly TimeBankPackage[] {
    return Object.freeze([...this.packages.values()].filter((item) => item.status === 'active'));
  }

  async purchase(input: TimeBankPurchaseInput, now = new Date().toISOString()): Promise<Readonly<{
    status: 'pending' | 'activated' | 'failed';
    purchaseAttempt: TimeBankPurchaseAttempt;
    entitlement: VisibilityEntitlement;
  }>> {
    if (!input.purchaserId.trim() || !input.ownerId.trim() || input.purchaserId !== input.ownerId) {
      throw new TypeError('Only an authorized owner may purchase a visibility entitlement');
    }
    this.assertAuthorized({ actorId: input.purchaserId, action: 'purchase', resourceId: input.contentId },
      'Only an authorized owner may purchase a visibility entitlement');
    if (!input.contentId.trim() || !input.category.trim()) throw new TypeError('Content and category are required');
    const timeBankPackage = this.packages.get(input.packageId);
    if (!timeBankPackage || timeBankPackage.status !== 'active') throw new TypeError('Active Time-Bank package not found');
    if (!timeBankPackage.eligibleCategories.includes(input.category)) {
      throw new TypeError('Package is not eligible for this category');
    }
    if (timeBankPackage.priceAmountMinorUnits === undefined || !timeBankPackage.currency) {
      throw new TypeError('Package price is not approved');
    }
    const idempotencyKey = input.idempotencyKey?.trim() || crypto.randomUUID();
    const createdAt = new Date(now);
    if (!Number.isFinite(createdAt.getTime())) throw new TypeError('Purchase time is invalid');
    const previousAttempt = [...this.purchaseAttempts.values()].find((attempt) => attempt.idempotencyKey === idempotencyKey);
    if (previousAttempt && (
      previousAttempt.purchaserId !== input.purchaserId ||
      previousAttempt.ownerId !== input.ownerId ||
      previousAttempt.packageId !== input.packageId ||
      previousAttempt.contentId !== input.contentId ||
      previousAttempt.category !== input.category
    )) {
      throw new TypeError('Idempotency key cannot be reused for a different purchase');
    }
    const previousEntitlement = previousAttempt
      ? [...this.entitlements.values()].find((entitlement) => entitlement.purchaseAttemptId === previousAttempt.purchaseAttemptId)
      : undefined;
    if (previousAttempt?.status === 'confirmed' && previousEntitlement) {
      return Object.freeze({ status: 'activated', purchaseAttempt: previousAttempt, entitlement: previousEntitlement });
    }
    if (previousAttempt?.status === 'failed' && previousEntitlement) {
      return Object.freeze({ status: 'failed', purchaseAttempt: previousAttempt, entitlement: previousEntitlement });
    }
    if (previousAttempt && !previousEntitlement) throw new Error('Pending purchase is missing its entitlement record');

    const purchaseAttemptId = previousAttempt?.purchaseAttemptId ?? crypto.randomUUID();
    const pendingEntitlementId = previousEntitlement?.entitlementId ?? crypto.randomUUID();
    const purchaseAttempt: TimeBankPurchaseAttempt = previousAttempt ?? Object.freeze({
      purchaseAttemptId,
      idempotencyKey,
      packageId: input.packageId,
      purchaserId: input.purchaserId,
      ownerId: input.ownerId,
      contentId: input.contentId,
      category: input.category,
      amountMinorUnits: timeBankPackage.priceAmountMinorUnits,
      currency: timeBankPackage.currency,
      termsVersion: timeBankPackage.termsVersion,
      status: 'pending',
      createdAt: createdAt.toISOString(),
    });
    const pendingEntitlement: VisibilityEntitlement = previousEntitlement ?? Object.freeze({
      entitlementId: pendingEntitlementId,
      purchaseAttemptId,
      packageId: timeBankPackage.packageId,
      ownerId: input.ownerId,
      contentId: input.contentId,
      category: input.category,
      placementScope: timeBankPackage.placementScope,
      status: 'pending_payment',
      label: 'Sponsored',
      createdAt: createdAt.toISOString(),
    });
    if (!previousAttempt) {
      this.purchaseAttempts.set(purchaseAttemptId, purchaseAttempt);
      this.entitlements.set(pendingEntitlementId, pendingEntitlement);
      this.events.push(this.createEvent('visibility.purchase.pending', input.ownerId, input.packageId, createdAt.toISOString(), {
        purchaseAttemptId,
        entitlementId: pendingEntitlementId,
        amountMinorUnits: String(timeBankPackage.priceAmountMinorUnits),
        currency: timeBankPackage.currency,
      }));
    }

    const payment = await this.paymentGateway.charge({
      purchaseAttemptId,
      ownerId: input.ownerId,
      amountMinorUnits: timeBankPackage.priceAmountMinorUnits,
      currency: timeBankPackage.currency,
      idempotencyKey,
    });
    if (payment.status === 'unconfigured') {
      return Object.freeze({ status: 'pending', purchaseAttempt, entitlement: pendingEntitlement });
    }
    if (payment.status === 'declined') {
      const failedAttempt = Object.freeze({ ...purchaseAttempt, status: 'failed' as const });
      const failedEntitlement = Object.freeze({ ...pendingEntitlement, status: 'failed' as const });
      this.purchaseAttempts.set(purchaseAttemptId, failedAttempt);
      this.entitlements.set(pendingEntitlement.entitlementId, failedEntitlement);
      this.events.push(this.createEvent('visibility.purchase.failed', input.ownerId, input.packageId, createdAt.toISOString(), {
        purchaseAttemptId,
        entitlementId: pendingEntitlement.entitlementId,
      }));
      return Object.freeze({ status: 'failed', purchaseAttempt: failedAttempt, entitlement: failedEntitlement });
    }
    if (!payment.providerReference.trim()) {
      return Object.freeze({ status: 'pending', purchaseAttempt, entitlement: pendingEntitlement });
    }

    const startsAt = createdAt;
    const endsAt = new Date(startsAt.getTime() + timeBankPackage.durationSeconds * 1000);
    if (!Number.isFinite(endsAt.getTime())) throw new RangeError('Entitlement expiry is outside the supported time range');
    const confirmedAt = createdAt.toISOString();
    const confirmedAttempt = Object.freeze({
      ...purchaseAttempt,
      status: 'confirmed' as const,
      providerReference: payment.providerReference.trim(),
      confirmedAt,
    });
    const activeEntitlement = Object.freeze({
      ...pendingEntitlement,
      status: 'active' as const,
      startsAt: startsAt.toISOString(),
      endsAt: endsAt.toISOString(),
    });
    this.purchaseAttempts.set(purchaseAttemptId, confirmedAttempt);
    this.entitlements.set(pendingEntitlement.entitlementId, activeEntitlement);
    this.events.push(this.createEvent('visibility.purchase.confirmed', input.ownerId, input.packageId, confirmedAt, {
      purchaseAttemptId,
      entitlementId: pendingEntitlement.entitlementId,
      amountMinorUnits: String(timeBankPackage.priceAmountMinorUnits),
      currency: timeBankPackage.currency,
    }));
    return Object.freeze({ status: 'activated', purchaseAttempt: confirmedAttempt, entitlement: activeEntitlement });
  }

  getEntitlement(entitlementId: string, requesterOwnerId: string, now = new Date().toISOString()): VisibilityEntitlement | undefined {
    const entitlement = this.entitlements.get(entitlementId);
    if (!entitlement || entitlement.ownerId !== requesterOwnerId) return undefined;
    this.assertAuthorized({ actorId: requesterOwnerId, action: 'entitlement.read', resourceId: entitlementId },
      'Not authorized to read this entitlement');
    if (entitlement.status !== 'active' || !entitlement.endsAt) return entitlement;
    const checkedAt = new Date(now);
    if (!Number.isFinite(checkedAt.getTime())) throw new TypeError('Entitlement check time is invalid');
    if (checkedAt.getTime() < new Date(entitlement.endsAt).getTime()) return entitlement;
    const expired = Object.freeze({ ...entitlement, status: 'expired' as const });
    this.entitlements.set(entitlementId, expired);
    this.events.push(this.createEvent('visibility.entitlement.expired', entitlement.ownerId, entitlement.packageId,
      checkedAt.toISOString(), { entitlementId: entitlement.entitlementId }));
    return expired;
  }

  expireEntitlements(actorId: string, now = new Date().toISOString()): readonly VisibilityEntitlement[] {
    this.assertAuthorized({ actorId, action: 'entitlement.expire' }, 'Not authorized to expire entitlements');
    const checkedAt = new Date(now);
    if (!Number.isFinite(checkedAt.getTime())) throw new TypeError('Entitlement expiry time is invalid');
    const expired: VisibilityEntitlement[] = [];
    for (const entitlement of this.entitlements.values()) {
      if (entitlement.status !== 'active' || !entitlement.endsAt || checkedAt.getTime() < new Date(entitlement.endsAt).getTime()) {
        continue;
      }
      const expiredEntitlement = Object.freeze({ ...entitlement, status: 'expired' as const });
      this.entitlements.set(entitlement.entitlementId, expiredEntitlement);
      this.events.push(this.createEvent(
        'visibility.entitlement.expired',
        entitlement.ownerId,
        entitlement.packageId,
        checkedAt.toISOString(),
        { entitlementId: entitlement.entitlementId },
      ));
      expired.push(expiredEntitlement);
    }
    return Object.freeze(expired);
  }

  async refund(input: TimeBankRefundInput, now = new Date().toISOString()): Promise<Readonly<{
    status: 'pending' | 'refunded' | 'failed';
    refund: TimeBankRefundRecord;
    entitlement: VisibilityEntitlement;
  }>> {
    if (!input.requesterId.trim() || !input.purchaseAttemptId.trim() || !input.reason.trim() || !input.idempotencyKey.trim()) {
      throw new TypeError('Refund requester, purchase, reason and idempotency key are required');
    }
    this.assertAuthorized(
      { actorId: input.requesterId, action: 'refund', resourceId: input.purchaseAttemptId },
      'Not authorized to request a refund',
    );
    const createdAt = new Date(now);
    if (!Number.isFinite(createdAt.getTime())) throw new TypeError('Refund time is invalid');
    const purchaseAttempt = this.purchaseAttempts.get(input.purchaseAttemptId);
    if (!purchaseAttempt || purchaseAttempt.ownerId !== input.requesterId || purchaseAttempt.status !== 'confirmed' ||
      !purchaseAttempt.providerReference) {
      throw new TypeError('Only the owner of a provider-confirmed purchase may request a refund');
    }
    const entitlement = [...this.entitlements.values()].find((item) => item.purchaseAttemptId === purchaseAttempt.purchaseAttemptId);
    if (!entitlement) throw new Error('Confirmed purchase is missing its entitlement record');

    const previous = [...this.refunds.values()].find((item) => item.idempotencyKey === input.idempotencyKey);
    if (previous && previous.purchaseAttemptId !== input.purchaseAttemptId) {
      throw new TypeError('Refund idempotency key cannot be reused for a different purchase');
    }
    if (previous?.status === 'confirmed') {
      return Object.freeze({ status: 'refunded', refund: previous, entitlement });
    }
    const outstanding = [...this.refunds.values()].find((item) =>
      item.purchaseAttemptId === purchaseAttempt.purchaseAttemptId && item.status === 'pending');
    if (outstanding && outstanding.refundId !== previous?.refundId) {
      throw new TypeError('A refund is already pending for this purchase');
    }
    const completed = [...this.refunds.values()].find((item) =>
      item.purchaseAttemptId === purchaseAttempt.purchaseAttemptId && item.status === 'confirmed');
    if (completed) throw new TypeError('This purchase has already been refunded');
    if (entitlement.status === 'refunded') throw new TypeError('This entitlement has already been refunded');

    const refund: TimeBankRefundRecord = previous
      ? Object.freeze({ ...previous, status: 'pending' as const })
      : Object.freeze({
        refundId: crypto.randomUUID(),
        purchaseAttemptId: purchaseAttempt.purchaseAttemptId,
        ownerId: purchaseAttempt.ownerId,
        amountMinorUnits: purchaseAttempt.amountMinorUnits,
        currency: purchaseAttempt.currency,
        reason: input.reason,
        idempotencyKey: input.idempotencyKey,
        status: 'pending',
        createdAt: createdAt.toISOString(),
      });
    this.refunds.set(refund.refundId, refund);
    if (!previous) {
      this.events.push(this.createEvent('visibility.refund.pending', purchaseAttempt.ownerId, purchaseAttempt.packageId,
        createdAt.toISOString(), {
          refundId: refund.refundId,
          purchaseAttemptId: purchaseAttempt.purchaseAttemptId,
          amountMinorUnits: String(refund.amountMinorUnits),
          currency: refund.currency,
        }));
    }

    const payment = await this.paymentGateway.refund({
      purchaseAttemptId: purchaseAttempt.purchaseAttemptId,
      originalProviderReference: purchaseAttempt.providerReference,
      amountMinorUnits: purchaseAttempt.amountMinorUnits,
      currency: purchaseAttempt.currency,
      idempotencyKey: input.idempotencyKey,
    });
    if (payment.status === 'unconfigured' || (payment.status === 'confirmed' && !payment.providerReference.trim())) {
      return Object.freeze({ status: 'pending', refund, entitlement });
    }
    if (payment.status === 'declined') {
      const failedRefund = Object.freeze({ ...refund, status: 'failed' as const });
      this.refunds.set(refund.refundId, failedRefund);
      this.events.push(this.createEvent('visibility.refund.failed', purchaseAttempt.ownerId, purchaseAttempt.packageId,
        createdAt.toISOString(), {
          refundId: refund.refundId,
          purchaseAttemptId: purchaseAttempt.purchaseAttemptId,
        }));
      return Object.freeze({ status: 'failed', refund: failedRefund, entitlement });
    }

    const confirmedAt = createdAt.toISOString();
    const confirmedRefund = Object.freeze({
      ...refund,
      status: 'confirmed' as const,
      providerReference: payment.providerReference.trim(),
      confirmedAt,
    });
    const refundedEntitlement = Object.freeze({ ...entitlement, status: 'refunded' as const });
    this.refunds.set(refund.refundId, confirmedRefund);
    this.entitlements.set(entitlement.entitlementId, refundedEntitlement);
    this.events.push(this.createEvent('visibility.refund.confirmed', purchaseAttempt.ownerId, purchaseAttempt.packageId,
      confirmedAt, {
        refundId: confirmedRefund.refundId,
        purchaseAttemptId: purchaseAttempt.purchaseAttemptId,
        amountMinorUnits: String(confirmedRefund.amountMinorUnits),
        currency: confirmedRefund.currency,
      }));
    return Object.freeze({ status: 'refunded', refund: confirmedRefund, entitlement: refundedEntitlement });
  }

  getSponsoredPlacements(ownerId: string, now = new Date().toISOString()): readonly Readonly<{
    readonly id: string;
    readonly kind: 'sponsored';
    readonly label: 'Sponsored';
  }>[] {
    const active = [...this.entitlements.values()]
      .filter((entitlement) => entitlement.ownerId === ownerId)
      .map((entitlement) => this.getEntitlement(entitlement.entitlementId, ownerId, now))
      .filter((entitlement): entitlement is VisibilityEntitlement => entitlement?.status === 'active');
    return Object.freeze(active.map((entitlement) => Object.freeze({
      id: entitlement.contentId,
      kind: 'sponsored' as const,
      label: 'Sponsored' as const,
    })));
  }

  listPurchaseAttempts(ownerId: string): readonly TimeBankPurchaseAttempt[] {
    this.assertAuthorized({ actorId: ownerId, action: 'purchase.list' }, 'Not authorized to list purchase attempts');
    return Object.freeze([...this.purchaseAttempts.values()].filter((item) => item.ownerId === ownerId));
  }

  listEvents(actorId: string): readonly TimeBankEvent[] {
    this.assertAuthorized({ actorId, action: 'audit.read' }, 'Not authorized to read Time-Bank audit events');
    return Object.freeze(this.events.map((event) => Object.freeze({ ...event, metadata: Object.freeze({ ...event.metadata }) })));
  }

  private assertAuthorized(request: TimeBankAuthorizationRequest, message: string): void {
    if (!request.actorId.trim() || !this.authorizationPolicy(Object.freeze(request))) throw new TypeError(message);
  }

  private createEvent(
    event: TimeBankEventType,
    ownerId: string,
    packageId: string,
    occurredAt: string,
    metadata: Readonly<Record<string, string>> = {},
  ): TimeBankEvent {
    return Object.freeze({
      eventId: crypto.randomUUID(),
      event,
      ownerId,
      packageId,
      occurredAt,
      metadata: Object.freeze({ ...metadata }),
    });
  }
}

import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import {
  TimeBankStore,
  UnconfiguredTimeBankPaymentGateway,
  splitSponsoredPlacements,
} from '../src/time-bank/index.ts';

test('Prompt 085 paid visibility remains external-boundary honest', () => {
  const env = readFileSync(new URL('../../../.env.example', import.meta.url), 'utf8');
  assert.match(env, /PAYMENT_PROVIDER=/);
  assert.match(env, /PAYMENT_API_KEY=/);
});

function approvedTestPackage(packageId = 'test-package') {
  return {
    packageId,
    name: 'Test-only hourly placement',
    placementScope: 'directory-profile',
    durationValue: 1,
    durationUnit: 'hour',
    durationSeconds: 3600,
    priceAmountMinorUnits: 1,
    currency: 'KES',
    eligibleCategories: ['health'],
    termsVersion: 'test-terms-v1',
    pricingApprovalRef: 'test-approval-only',
    status: 'active',
  };
}

function authorizeTestTimeBank({ actorId, action }) {
  if (action === 'package.register') return actorId === 'pricing-admin';
  return actorId === 'owner-085' || actorId === 'expiry-worker';
}

test('Prompt 085 pending payment cannot activate a paid visibility entitlement', async () => {
  const store = new TimeBankStore(new UnconfiguredTimeBankPaymentGateway(), authorizeTestTimeBank);
  store.registerPackage(approvedTestPackage(), 'pricing-admin');
  const result = await store.purchase({
    purchaserId: 'owner-085',
    ownerId: 'owner-085',
    packageId: 'test-package',
    contentId: 'profile-085',
    category: 'health',
  }, '2026-12-16T10:00:00.000Z');

  assert.equal(result.status, 'pending');
  assert.equal(result.entitlement.status, 'pending_payment');
  assert.equal(result.entitlement.startsAt, undefined);
  assert.equal(store.getSponsoredPlacements('owner-085').length, 0);
});

test('Prompt 085 authoritative payment confirmation activates a labelled, expiring entitlement', async () => {
  const gateway = {
    charge: async () => ({ status: 'confirmed', providerReference: 'provider-ref-085' }),
  };
  const store = new TimeBankStore(gateway, authorizeTestTimeBank);
  store.registerPackage(approvedTestPackage(), 'pricing-admin');
  const result = await store.purchase({
    purchaserId: 'owner-085',
    ownerId: 'owner-085',
    packageId: 'test-package',
    contentId: 'profile-085',
    category: 'health',
  }, '2026-12-16T10:00:00.000Z');

  assert.equal(result.status, 'activated');
  assert.equal(result.entitlement.status, 'active');
  assert.equal(result.entitlement.endsAt, '2026-12-16T11:00:00.000Z');
  assert.equal(store.getSponsoredPlacements('owner-085', '2026-12-16T10:30:00.000Z')[0]?.label, 'Sponsored');
  assert.equal(store.getEntitlement(result.entitlement.entitlementId, 'other-owner')?.status, undefined);
  assert.equal(store.getEntitlement(result.entitlement.entitlementId, 'owner-085', '2026-12-16T11:00:00.000Z')?.status, 'expired');
  assert.equal(store.getSponsoredPlacements('owner-085').length, 0);
});

test('Prompt 085 refuses unauthorized, invalid and unapproved package purchases', async () => {
  const store = new TimeBankStore(new UnconfiguredTimeBankPaymentGateway(), authorizeTestTimeBank);
  assert.throws(() => store.registerPackage(approvedTestPackage(), 'business-admin'), /pricing authority/);
  assert.throws(() => store.registerPackage({
    ...approvedTestPackage(),
    packageId: 'invalid-unit',
    durationUnit: 'decade',
  }, 'pricing-admin'), /duration unit/);
  assert.throws(() => store.registerPackage({
    ...approvedTestPackage(),
    packageId: 'unapproved',
    pricingApprovalRef: undefined,
  }, 'pricing-admin'), /approved price/);
  store.registerPackage(approvedTestPackage(), 'pricing-admin');
  await assert.rejects(() => store.purchase({
    purchaserId: 'different-user',
    ownerId: 'owner-085',
    packageId: 'test-package',
    contentId: 'profile-085',
    category: 'health',
  }), /authorized owner/);
  await assert.rejects(() => store.purchase({
    purchaserId: 'owner-085',
    ownerId: 'owner-085',
    packageId: 'test-package',
    contentId: 'profile-085',
    category: 'education-training',
  }), /not eligible/);
});

test('Prompt 085 keeps organic and sponsored placements in separate ordered lists', () => {
  const result = splitSponsoredPlacements([
    { id: 'organic-1', kind: 'organic' },
    { id: 'ad-1', kind: 'sponsored' },
    { id: 'organic-2', kind: 'organic' },
  ]);
  assert.deepEqual(result.organic.map(({ id }) => id), ['organic-1', 'organic-2']);
  assert.deepEqual(result.sponsored.map(({ id }) => id), ['ad-1']);
  assert.equal(result.sponsored[0]?.label, 'Sponsored');
});

test('Prompt 085 retries an unconfigured payment with the same idempotency record', async () => {
  let canConfirm = false;
  const gateway = {
    charge: async () => canConfirm
      ? { status: 'confirmed', providerReference: 'provider-retry-085' }
      : { status: 'unconfigured' },
  };
  const store = new TimeBankStore(gateway, authorizeTestTimeBank);
  store.registerPackage(approvedTestPackage(), 'pricing-admin');
  const input = {
    purchaserId: 'owner-085',
    ownerId: 'owner-085',
    packageId: 'test-package',
    contentId: 'profile-085',
    category: 'health',
    idempotencyKey: 'purchase-retry-085',
  };
  const pending = await store.purchase(input, '2026-12-16T10:00:00.000Z');
  canConfirm = true;
  const activated = await store.purchase(input, '2026-12-16T10:05:00.000Z');

  assert.equal(pending.status, 'pending');
  assert.equal(activated.status, 'activated');
  assert.equal(activated.purchaseAttempt.purchaseAttemptId, pending.purchaseAttempt.purchaseAttemptId);
  assert.equal(activated.entitlement.startsAt, '2026-12-16T10:05:00.000Z');
  assert.equal(store.listPurchaseAttempts('owner-085').length, 1);
});

test('Prompt 090 schedules expiry, validates worker authorization and emits one expiry event', async () => {
  const store = new TimeBankStore({
    charge: async () => ({ status: 'confirmed', providerReference: 'provider-expiry-090' }),
    refund: async () => ({ status: 'unconfigured' }),
  }, authorizeTestTimeBank);
  store.registerPackage(approvedTestPackage(), 'pricing-admin');
  const purchase = await store.purchase({
    purchaserId: 'owner-085',
    ownerId: 'owner-085',
    packageId: 'test-package',
    contentId: 'profile-085',
    category: 'health',
  }, '2026-12-16T10:00:00.000Z');

  assert.throws(() => store.expireEntitlements('untrusted-worker'), /Not authorized/);
  assert.throws(() => store.expireEntitlements('expiry-worker', 'not-a-date'), /expiry time/);
  assert.equal(store.expireEntitlements('expiry-worker', '2026-12-16T10:59:59.999Z').length, 0);
  assert.equal(store.expireEntitlements('expiry-worker', '2026-12-16T11:00:00.000Z').length, 1);
  assert.equal(store.expireEntitlements('expiry-worker', '2026-12-16T11:01:00.000Z').length, 0);
  assert.equal(store.getSponsoredPlacements('owner-085').length, 0);
  const expiryEvents = store.listEvents('expiry-worker').filter(({ event }) => event === 'visibility.entitlement.expired');
  assert.equal(expiryEvents.length, 1);
  assert.equal(expiryEvents[0]?.metadata.entitlementId, purchase.entitlement.entitlementId);
  assert.equal(purchase.entitlement.status, 'active');
});

test('Prompt 090 refunds only after confirmed payment and safely retries provider failures', async () => {
  let refundStatus = 'unconfigured';
  const store = new TimeBankStore({
    charge: async () => ({ status: 'confirmed', providerReference: 'provider-charge-090' }),
    refund: async () => refundStatus === 'confirmed'
      ? { status: 'confirmed', providerReference: 'provider-refund-090' }
      : { status: refundStatus },
  }, authorizeTestTimeBank);
  store.registerPackage(approvedTestPackage(), 'pricing-admin');
  const purchase = await store.purchase({
    purchaserId: 'owner-085',
    ownerId: 'owner-085',
    packageId: 'test-package',
    contentId: 'profile-085',
    category: 'health',
  }, '2026-12-16T10:00:00.000Z');
  const refundInput = {
    requesterId: 'owner-085',
    purchaseAttemptId: purchase.purchaseAttempt.purchaseAttemptId,
    reason: 'Duplicate purchase',
    idempotencyKey: 'refund-090',
  };

  await assert.rejects(() => store.refund({ ...refundInput, requesterId: 'other-owner' }), /Not authorized/);
  await assert.rejects(() => store.refund({ ...refundInput, reason: ' ' }), /reason and idempotency key/);
  const pending = await store.refund(refundInput, '2026-12-16T10:10:00.000Z');
  assert.equal(pending.status, 'pending');
  assert.equal(pending.refund.amountMinorUnits, purchase.purchaseAttempt.amountMinorUnits);
  assert.equal(pending.entitlement.status, 'active');

  refundStatus = 'declined';
  const declined = await store.refund(refundInput, '2026-12-16T10:11:00.000Z');
  assert.equal(declined.status, 'failed');
  assert.equal(declined.entitlement.status, 'active');

  refundStatus = 'confirmed';
  const confirmed = await store.refund(refundInput, '2026-12-16T10:12:00.000Z');
  assert.equal(confirmed.status, 'refunded');
  assert.equal(confirmed.refund.status, 'confirmed');
  assert.equal(confirmed.refund.providerReference, 'provider-refund-090');
  assert.equal(confirmed.entitlement.status, 'refunded');
  assert.equal(store.getSponsoredPlacements('owner-085').length, 0);
  assert.throws(() => store.listEvents('untrusted-worker'), /Not authorized/);
  const refundEvents = store.listEvents('expiry-worker').filter(({ event }) => event.startsWith('visibility.refund.'));
  assert.equal(refundEvents.length, 3);
  assert.equal(refundEvents[0]?.metadata.refundId, pending.refund.refundId);
  assert.equal(refundEvents[2]?.metadata.amountMinorUnits, '1');
  await assert.rejects(() => store.refund({
    ...refundInput,
    idempotencyKey: 'refund-duplicate-090',
  }), /already been refunded/);
});

test('Prompt 090 does not refund an unconfirmed purchase and records its refund model', async () => {
  const store = new TimeBankStore(new UnconfiguredTimeBankPaymentGateway(), authorizeTestTimeBank);
  store.registerPackage(approvedTestPackage(), 'pricing-admin');
  const purchase = await store.purchase({
    purchaserId: 'owner-085',
    ownerId: 'owner-085',
    packageId: 'test-package',
    contentId: 'profile-085',
    category: 'health',
  });
  await assert.rejects(() => store.refund({
    requesterId: 'owner-085',
    purchaseAttemptId: purchase.purchaseAttempt.purchaseAttemptId,
    reason: 'Unconfirmed',
    idempotencyKey: 'refund-unconfirmed-090',
  }), /provider-confirmed purchase/);

  const schema = readFileSync(new URL('../../../packages/database/prisma/schema.prisma', import.meta.url), 'utf8');
  const migration = readFileSync(new URL('../../../packages/database/prisma/migrations/20261216000800_prompt090_time_bank_core/migration.sql', import.meta.url), 'utf8');
  const page = readFileSync(new URL('../../../apps/web/app/time-bank/page.tsx', import.meta.url), 'utf8');
  assert.match(schema, /model TimeBankRefundRecord \{/);
  assert.match(migration, /CREATE TABLE "TimeBankRefundRecord"/);
  assert.match(migration, /"TimeBankRefundRecord_confirmed_reference_check"/);
  assert.match(page, /no purchase, paid placement or refund can be processed/i);
});

test('Prompt 090 package administration fails closed without trusted authorization', () => {
  const store = new TimeBankStore();
  assert.throws(() => store.registerPackage(approvedTestPackage(), 'pricing-admin'), /pricing authority/);
});

test('Prompt 085 persists entitlement states without claiming a configured price or payment provider', () => {
  const schema = readFileSync(new URL('../../../packages/database/prisma/schema.prisma', import.meta.url), 'utf8');
  const migration = readFileSync(new URL('../../../packages/database/prisma/migrations/20261216000400_prompt085_time_bank/migration.sql', import.meta.url), 'utf8');
  const page = readFileSync(new URL('../../../apps/web/app/time-bank/page.tsx', import.meta.url), 'utf8');
  for (const model of ['TimeBankPackage', 'TimeBankPurchaseAttempt', 'VisibilityEntitlement', 'TimeBankAuditEvent']) {
    assert.match(schema, new RegExp(`model ${model} \\{`));
    assert.match(migration, new RegExp(`CREATE TABLE "${model}"`));
  }
  assert.match(page, /No approved packages are configured/);
  assert.match(page, /payment provider is not configured/i);
  assert.doesNotMatch(migration, /KES 10\/hour/i);
});

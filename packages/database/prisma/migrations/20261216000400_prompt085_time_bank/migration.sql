CREATE TYPE "TimeBankDurationUnit" AS ENUM ('hour', 'day', 'month', 'year');
CREATE TYPE "TimeBankPackageStatus" AS ENUM ('draft', 'active', 'inactive');
CREATE TYPE "TimeBankPurchaseStatus" AS ENUM ('pending', 'confirmed', 'failed');
CREATE TYPE "VisibilityEntitlementStatus" AS ENUM (
    'pending_payment', 'active', 'failed', 'expired', 'cancelled', 'refunded', 'reversed'
);

CREATE TABLE "TimeBankPackage" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "placementScope" TEXT NOT NULL,
    "durationValue" INTEGER NOT NULL,
    "durationUnit" "TimeBankDurationUnit" NOT NULL,
    "durationSeconds" INTEGER NOT NULL,
    "priceAmountMinorUnits" BIGINT,
    "currency" TEXT,
    "eligibleCategories" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    "termsVersion" TEXT NOT NULL,
    "pricingApprovalRef" TEXT,
    "status" "TimeBankPackageStatus" NOT NULL DEFAULT 'draft',
    "createdBy" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "TimeBankPackage_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "TimeBankPackage_duration_check" CHECK ("durationValue" > 0 AND "durationSeconds" > 0),
    CONSTRAINT "TimeBankPackage_active_price_check" CHECK (
        "status" <> 'active' OR
        ("priceAmountMinorUnits" > 0 AND "currency" ~ '^[A-Z]{3}$' AND "pricingApprovalRef" IS NOT NULL)
    ),
    CONSTRAINT "TimeBankPackage_currency_check" CHECK (
        ("priceAmountMinorUnits" IS NULL AND "currency" IS NULL) OR
        ("priceAmountMinorUnits" IS NOT NULL AND "currency" ~ '^[A-Z]{3}$')
    )
);
CREATE INDEX "TimeBankPackage_status_placementScope_idx" ON "TimeBankPackage"("status", "placementScope");

CREATE TABLE "TimeBankPurchaseAttempt" (
    "id" TEXT NOT NULL,
    "idempotencyKey" TEXT NOT NULL,
    "packageId" TEXT NOT NULL,
    "purchaserId" TEXT NOT NULL,
    "ownerId" TEXT NOT NULL,
    "contentId" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "amountMinorUnits" BIGINT NOT NULL,
    "currency" TEXT NOT NULL,
    "termsVersion" TEXT NOT NULL,
    "status" "TimeBankPurchaseStatus" NOT NULL DEFAULT 'pending',
    "providerReference" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "confirmedAt" TIMESTAMP(3),
    CONSTRAINT "TimeBankPurchaseAttempt_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "TimeBankPurchaseAttempt_packageId_fkey" FOREIGN KEY ("packageId") REFERENCES "TimeBankPackage"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "TimeBankPurchaseAttempt_amount_check" CHECK ("amountMinorUnits" > 0),
    CONSTRAINT "TimeBankPurchaseAttempt_currency_check" CHECK ("currency" ~ '^[A-Z]{3}$')
);
CREATE UNIQUE INDEX "TimeBankPurchaseAttempt_idempotencyKey_key" ON "TimeBankPurchaseAttempt"("idempotencyKey");
CREATE UNIQUE INDEX "TimeBankPurchaseAttempt_providerReference_key" ON "TimeBankPurchaseAttempt"("providerReference");
CREATE INDEX "TimeBankPurchaseAttempt_ownerId_createdAt_idx" ON "TimeBankPurchaseAttempt"("ownerId", "createdAt");
CREATE INDEX "TimeBankPurchaseAttempt_status_createdAt_idx" ON "TimeBankPurchaseAttempt"("status", "createdAt");

CREATE TABLE "VisibilityEntitlement" (
    "id" TEXT NOT NULL,
    "purchaseAttemptId" TEXT NOT NULL,
    "packageId" TEXT NOT NULL,
    "ownerId" TEXT NOT NULL,
    "contentId" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "placementScope" TEXT NOT NULL,
    "status" "VisibilityEntitlementStatus" NOT NULL DEFAULT 'pending_payment',
    "sponsorshipLabel" TEXT NOT NULL DEFAULT 'Sponsored',
    "startsAt" TIMESTAMP(3),
    "endsAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "VisibilityEntitlement_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "VisibilityEntitlement_purchaseAttemptId_fkey" FOREIGN KEY ("purchaseAttemptId") REFERENCES "TimeBankPurchaseAttempt"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "VisibilityEntitlement_packageId_fkey" FOREIGN KEY ("packageId") REFERENCES "TimeBankPackage"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "VisibilityEntitlement_active_window_check" CHECK (
        "status" <> 'active' OR ("startsAt" IS NOT NULL AND "endsAt" > "startsAt")
    )
);
CREATE UNIQUE INDEX "VisibilityEntitlement_purchaseAttemptId_key" ON "VisibilityEntitlement"("purchaseAttemptId");
CREATE INDEX "VisibilityEntitlement_ownerId_status_endsAt_idx" ON "VisibilityEntitlement"("ownerId", "status", "endsAt");
CREATE INDEX "VisibilityEntitlement_contentId_scope_status_idx" ON "VisibilityEntitlement"("contentId", "placementScope", "status");

CREATE TABLE "TimeBankAuditEvent" (
    "id" TEXT NOT NULL,
    "event" TEXT NOT NULL,
    "ownerId" TEXT,
    "packageId" TEXT,
    "purchaseAttemptId" TEXT,
    "entitlementId" TEXT,
    "details" JSONB NOT NULL DEFAULT '{}',
    "occurredAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "TimeBankAuditEvent_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "TimeBankAuditEvent_event_occurredAt_idx" ON "TimeBankAuditEvent"("event", "occurredAt");
CREATE INDEX "TimeBankAuditEvent_ownerId_occurredAt_idx" ON "TimeBankAuditEvent"("ownerId", "occurredAt");

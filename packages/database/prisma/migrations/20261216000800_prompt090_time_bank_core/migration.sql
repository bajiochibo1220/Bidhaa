CREATE TYPE "TimeBankRefundStatus" AS ENUM ('pending', 'confirmed', 'failed');

CREATE TABLE "TimeBankRefundRecord" (
    "id" TEXT NOT NULL,
    "purchaseAttemptId" TEXT NOT NULL,
    "ownerId" TEXT NOT NULL,
    "amountMinorUnits" BIGINT NOT NULL,
    "currency" TEXT NOT NULL,
    "reason" TEXT NOT NULL,
    "idempotencyKey" TEXT NOT NULL,
    "status" "TimeBankRefundStatus" NOT NULL DEFAULT 'pending',
    "providerReference" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "confirmedAt" TIMESTAMP(3),
    CONSTRAINT "TimeBankRefundRecord_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "TimeBankRefundRecord_purchaseAttemptId_fkey" FOREIGN KEY ("purchaseAttemptId")
        REFERENCES "TimeBankPurchaseAttempt"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "TimeBankRefundRecord_amount_check" CHECK ("amountMinorUnits" > 0),
    CONSTRAINT "TimeBankRefundRecord_currency_check" CHECK ("currency" ~ '^[A-Z]{3}$'),
    CONSTRAINT "TimeBankRefundRecord_confirmed_reference_check" CHECK (
        "status" <> 'confirmed' OR ("providerReference" IS NOT NULL AND "confirmedAt" IS NOT NULL)
    )
);

CREATE UNIQUE INDEX "TimeBankRefundRecord_idempotencyKey_key" ON "TimeBankRefundRecord"("idempotencyKey");
CREATE UNIQUE INDEX "TimeBankRefundRecord_providerReference_key" ON "TimeBankRefundRecord"("providerReference");
CREATE INDEX "TimeBankRefundRecord_ownerId_createdAt_idx" ON "TimeBankRefundRecord"("ownerId", "createdAt");
CREATE INDEX "TimeBankRefundRecord_purchaseAttemptId_status_idx" ON "TimeBankRefundRecord"("purchaseAttemptId", "status");

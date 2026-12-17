CREATE TABLE IF NOT EXISTS "Quote" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL,
  "sourceType" TEXT NOT NULL,
  "sourceId" TEXT NOT NULL,
  "items" JSONB NOT NULL,
  "subtotals" JSONB NOT NULL,
  "serviceFee" INTEGER NOT NULL,
  "transportEstimate" INTEGER NOT NULL,
  "insuranceCoverage" INTEGER NOT NULL,
  "tax" INTEGER NOT NULL,
  "total" INTEGER NOT NULL,
  "currency" TEXT NOT NULL,
  "paymentOptions" JSONB NOT NULL,
  "validUntil" TIMESTAMP(3),
  "status" TEXT NOT NULL DEFAULT 'draft',
  "createdAt" TIMESTAMP(3) NOT NULL,
  "updatedAt" TIMESTAMP(3) NOT NULL
);

CREATE INDEX IF NOT EXISTS "Quote_userId_idx" ON "Quote"("userId");
CREATE INDEX IF NOT EXISTS "Quote_sourceType_sourceId_idx" ON "Quote"("sourceType", "sourceId");

CREATE TABLE IF NOT EXISTS "QuoteShare" (
  "id" TEXT PRIMARY KEY,
  "quoteId" TEXT NOT NULL,
  "sharedWith" TEXT,
  "accessToken" TEXT NOT NULL,
  "expiresAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "QuoteShare_quoteId_fkey" FOREIGN KEY ("quoteId") REFERENCES "Quote"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "QuoteShare_quoteId_idx" ON "QuoteShare"("quoteId");

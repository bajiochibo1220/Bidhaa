CREATE TABLE IF NOT EXISTS "Anchor" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL,
  "sourceType" TEXT NOT NULL,
  "sourceId" TEXT NOT NULL,
  "sourceTitle" TEXT NOT NULL,
  "context" JSONB NOT NULL,
  "requirements" JSONB NOT NULL,
  "quotes" JSONB NOT NULL,
  "explorationHistory" JSONB NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  "expiresAt" TIMESTAMP(3)
);

CREATE INDEX IF NOT EXISTS "Anchor_userId_idx" ON "Anchor"("userId");
CREATE INDEX IF NOT EXISTS "Anchor_sourceType_sourceId_idx" ON "Anchor"("sourceType", "sourceId");

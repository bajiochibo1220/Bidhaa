CREATE TYPE "PlainLanguageRecordStatus" AS ENUM ('generated', 'unconfigured', 'expired');
CREATE TYPE "PlainLanguageRiskLevel" AS ENUM ('general', 'high_impact');
CREATE TYPE "PlainLanguageReviewStatus" AS ENUM ('not_required', 'human_review_required');

CREATE TABLE "PlainLanguageExplanationRecord" (
  "id" TEXT NOT NULL,
  "sourceId" TEXT NOT NULL,
  "sourceTitle" TEXT NOT NULL,
  "sourceVersion" TEXT NOT NULL,
  "sourceText" TEXT NOT NULL,
  "sourceUrl" TEXT,
  "requesterId" TEXT NOT NULL,
  "explanationText" TEXT,
  "readingLevel" TEXT NOT NULL,
  "riskLevel" "PlainLanguageRiskLevel" NOT NULL,
  "status" "PlainLanguageRecordStatus" NOT NULL,
  "reviewStatus" "PlainLanguageReviewStatus" NOT NULL,
  "expiresAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "PlainLanguageExplanationRecord_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "PlainLanguageExplanationRecord_sourceId_sourceVersion_idx"
  ON "PlainLanguageExplanationRecord"("sourceId", "sourceVersion");
CREATE INDEX "PlainLanguageExplanationRecord_requesterId_createdAt_idx"
  ON "PlainLanguageExplanationRecord"("requesterId", "createdAt");
CREATE INDEX "PlainLanguageExplanationRecord_status_createdAt_idx"
  ON "PlainLanguageExplanationRecord"("status", "createdAt");

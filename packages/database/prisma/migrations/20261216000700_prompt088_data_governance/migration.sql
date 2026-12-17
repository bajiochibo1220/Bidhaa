CREATE TYPE "DataClassification" AS ENUM ('public', 'internal', 'personal', 'sensitive', 'restricted');
CREATE TYPE "DataRightsRequestType" AS ENUM ('export', 'deletion');
CREATE TYPE "DataRightsRequestStatus" AS ENUM ('unconfigured');
CREATE TYPE "RetentionPolicyAction" AS ENUM ('archive');

CREATE TABLE "DataRetentionPolicyRecord" (
  "id" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "classification" "DataClassification" NOT NULL,
  "retentionDays" INTEGER NOT NULL,
  "policyVersion" TEXT NOT NULL,
  "retentionBasis" TEXT NOT NULL,
  "approvalReference" TEXT NOT NULL,
  "configuredBy" TEXT NOT NULL,
  "action" "RetentionPolicyAction" NOT NULL DEFAULT 'archive',
  "configuredAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "DataRetentionPolicyRecord_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "DataRetentionPolicyRecord_category_policyVersion_key"
  ON "DataRetentionPolicyRecord"("category", "policyVersion");
CREATE INDEX "DataRetentionPolicyRecord_classification_configuredAt_idx"
  ON "DataRetentionPolicyRecord"("classification", "configuredAt");

CREATE TABLE "DataRightsRequestRecord" (
  "id" TEXT NOT NULL,
  "subjectId" TEXT NOT NULL,
  "requesterId" TEXT NOT NULL,
  "requestType" "DataRightsRequestType" NOT NULL,
  "status" "DataRightsRequestStatus" NOT NULL DEFAULT 'unconfigured',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "DataRightsRequestRecord_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "DataRightsRequestRecord_subjectId_createdAt_idx"
  ON "DataRightsRequestRecord"("subjectId", "createdAt");
CREATE INDEX "DataRightsRequestRecord_requesterId_status_idx"
  ON "DataRightsRequestRecord"("requesterId", "status");

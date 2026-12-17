CREATE TYPE "OrganizationVerificationStatus" AS ENUM ('verified', 'rejected', 'expired', 'unconfigured');
CREATE TYPE "VaultStepUpStatus" AS ENUM ('verified', 'consumed', 'expired', 'rejected', 'unconfigured');

CREATE TABLE "OrganizationVerificationRecord" (
  "id" TEXT NOT NULL,
  "organizationId" TEXT NOT NULL,
  "status" "OrganizationVerificationStatus" NOT NULL,
  "verifierSubjectId" TEXT NOT NULL,
  "evidenceReference" TEXT,
  "provider" TEXT,
  "verifiedAt" TIMESTAMP(3),
  "expiresAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "OrganizationVerificationRecord_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "OrganizationVerificationRecord_organizationId_status_idx"
  ON "OrganizationVerificationRecord"("organizationId", "status");
CREATE INDEX "OrganizationVerificationRecord_verifierSubjectId_createdAt_idx"
  ON "OrganizationVerificationRecord"("verifierSubjectId", "createdAt");
CREATE INDEX "OrganizationVerificationRecord_expiresAt_idx"
  ON "OrganizationVerificationRecord"("expiresAt");

CREATE TABLE "VaultStepUpChallenge" (
  "id" TEXT NOT NULL,
  "subjectId" TEXT NOT NULL,
  "actorId" TEXT NOT NULL,
  "action" TEXT NOT NULL,
  "status" "VaultStepUpStatus" NOT NULL,
  "provider" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "expiresAt" TIMESTAMP(3),
  "consumedAt" TIMESTAMP(3),
  CONSTRAINT "VaultStepUpChallenge_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "VaultStepUpChallenge_subjectId_action_status_idx"
  ON "VaultStepUpChallenge"("subjectId", "action", "status");
CREATE INDEX "VaultStepUpChallenge_actorId_createdAt_idx"
  ON "VaultStepUpChallenge"("actorId", "createdAt");
CREATE INDEX "VaultStepUpChallenge_expiresAt_idx"
  ON "VaultStepUpChallenge"("expiresAt");

CREATE TABLE "PlatformAccount" (
  "id" TEXT NOT NULL,
  "fullName" TEXT NOT NULL,
  "email" TEXT,
  "phoneE164" TEXT,
  "emailVerifiedAt" TIMESTAMP(3),
  "phoneVerifiedAt" TIMESTAMP(3),
  "preferredLanguage" TEXT NOT NULL DEFAULT 'en',
  "roles" TEXT[] NOT NULL DEFAULT ARRAY['public']::TEXT[],
  "status" TEXT NOT NULL DEFAULT 'pending_verification',
  "consentVersion" TEXT,
  "consentedAt" TIMESTAMP(3),
  "totpSecretEnc" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "PlatformAccount_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "PlatformAccount_email_key" ON "PlatformAccount"("email");
CREATE UNIQUE INDEX "PlatformAccount_phoneE164_key" ON "PlatformAccount"("phoneE164");
CREATE INDEX "PlatformAccount_status_createdAt_idx" ON "PlatformAccount"("status", "createdAt");

CREATE TABLE "PlatformPassword" (
  "accountId" TEXT NOT NULL,
  "passwordHash" TEXT NOT NULL,
  "changedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "PlatformPassword_pkey" PRIMARY KEY ("accountId"),
  CONSTRAINT "PlatformPassword_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "PlatformAccount"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE "AuthSession" (
  "id" TEXT NOT NULL,
  "accountId" TEXT NOT NULL,
  "role" TEXT NOT NULL,
  "expiresAt" TIMESTAMP(3) NOT NULL,
  "revokedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "lastSeenAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "AuthSession_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "AuthSession_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "PlatformAccount"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX "AuthSession_accountId_expiresAt_idx" ON "AuthSession"("accountId", "expiresAt");
CREATE INDEX "AuthSession_revokedAt_expiresAt_idx" ON "AuthSession"("revokedAt", "expiresAt");

CREATE TABLE "AccountVerificationChallenge" (
  "id" TEXT NOT NULL,
  "accountId" TEXT NOT NULL,
  "channel" TEXT NOT NULL,
  "purpose" TEXT NOT NULL DEFAULT 'signup',
  "destination" TEXT NOT NULL,
  "codeHash" TEXT NOT NULL,
  "expiresAt" TIMESTAMP(3) NOT NULL,
  "consumedAt" TIMESTAMP(3),
  "attempts" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "AccountVerificationChallenge_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "AccountVerificationChallenge_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "PlatformAccount"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX "AccountVerificationChallenge_accountId_expiresAt_idx" ON "AccountVerificationChallenge"("accountId", "expiresAt");
CREATE INDEX "AccountVerificationChallenge_destination_createdAt_idx" ON "AccountVerificationChallenge"("destination", "createdAt");

CREATE TABLE "AuthAttemptWindow" (
  "id" TEXT NOT NULL,
  "subjectHash" TEXT NOT NULL,
  "addressHash" TEXT NOT NULL,
  "attempts" INTEGER NOT NULL DEFAULT 0,
  "windowStart" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "blockedUntil" TIMESTAMP(3),
  CONSTRAINT "AuthAttemptWindow_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "AuthAttemptWindow_subjectHash_addressHash_key" ON "AuthAttemptWindow"("subjectHash", "addressHash");
CREATE INDEX "AuthAttemptWindow_blockedUntil_idx" ON "AuthAttemptWindow"("blockedUntil");

CREATE TABLE "BusinessApplication" (
  "id" TEXT NOT NULL,
  "ownerAccountId" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "subType" TEXT,
  "ownership" TEXT,
  "answers" JSONB NOT NULL DEFAULT '{}',
  "documentRefs" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "status" TEXT NOT NULL DEFAULT 'draft',
  "reviewedBy" TEXT,
  "reviewedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "BusinessApplication_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "BusinessApplication_ownerAccountId_fkey" FOREIGN KEY ("ownerAccountId") REFERENCES "PlatformAccount"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX "BusinessApplication_ownerAccountId_updatedAt_idx" ON "BusinessApplication"("ownerAccountId", "updatedAt");
CREATE INDEX "BusinessApplication_category_status_createdAt_idx" ON "BusinessApplication"("category", "status", "createdAt");

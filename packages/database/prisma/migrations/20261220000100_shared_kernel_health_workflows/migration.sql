CREATE TABLE "BusinessCategoryConfigRecord" (
  "categoryId" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "icon" TEXT NOT NULL,
  "sortOrder" INTEGER NOT NULL,
  "config" JSONB NOT NULL,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "BusinessCategoryConfigRecord_pkey" PRIMARY KEY ("categoryId")
);
CREATE UNIQUE INDEX "BusinessCategoryConfigRecord_sortOrder_key" ON "BusinessCategoryConfigRecord"("sortOrder");
CREATE INDEX "BusinessCategoryConfigRecord_sortOrder_idx" ON "BusinessCategoryConfigRecord"("sortOrder");

CREATE TABLE "HealthStaffMembership" (
  "id" TEXT NOT NULL,
  "facilityId" TEXT NOT NULL,
  "accountId" TEXT NOT NULL,
  "role" TEXT NOT NULL,
  "permissions" JSONB NOT NULL DEFAULT '[]',
  "status" TEXT NOT NULL DEFAULT 'active',
  "invitedBy" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "HealthStaffMembership_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "HealthStaffMembership_facilityId_fkey" FOREIGN KEY ("facilityId") REFERENCES "HealthFacility"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "HealthStaffMembership_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "PlatformAccount"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX "HealthStaffMembership_facilityId_accountId_key" ON "HealthStaffMembership"("facilityId", "accountId");
CREATE INDEX "HealthStaffMembership_accountId_status_idx" ON "HealthStaffMembership"("accountId", "status");
CREATE INDEX "HealthStaffMembership_facilityId_status_idx" ON "HealthStaffMembership"("facilityId", "status");

CREATE TABLE "HealthAppointmentRequest" (
  "id" TEXT NOT NULL,
  "facilityId" TEXT NOT NULL,
  "requesterAccountId" TEXT,
  "requesterNameEnc" TEXT NOT NULL,
  "requesterPhoneEnc" TEXT NOT NULL,
  "department" TEXT NOT NULL,
  "preferredAt" TIMESTAMP(3) NOT NULL,
  "shortReasonEnc" TEXT,
  "consentVersion" TEXT NOT NULL,
  "status" TEXT NOT NULL DEFAULT 'new',
  "requestedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "confirmedAt" TIMESTAMP(3),
  "completedAt" TIMESTAMP(3),
  "personalDataExpiresAt" TIMESTAMP(3) NOT NULL,
  "personalDataDeletedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "HealthAppointmentRequest_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "HealthAppointmentRequest_facilityId_fkey" FOREIGN KEY ("facilityId") REFERENCES "HealthFacility"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX "HealthAppointmentRequest_facilityId_status_preferredAt_idx" ON "HealthAppointmentRequest"("facilityId", "status", "preferredAt");
CREATE INDEX "HealthAppointmentRequest_facilityId_personalDataExpiresAt_idx" ON "HealthAppointmentRequest"("facilityId", "personalDataExpiresAt");
CREATE INDEX "HealthAppointmentRequest_requesterAccountId_createdAt_idx" ON "HealthAppointmentRequest"("requesterAccountId", "createdAt");

ALTER TABLE "HealthFacility"
  ADD COLUMN "paymentMethods" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  ADD COLUMN "referralPolicy" TEXT,
  ADD COLUMN "referralContact" TEXT,
  ADD COLUMN "referralRequirements" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  ADD COLUMN "emergencyPhone" TEXT,
  ADD COLUMN "emergencyServices" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  ADD COLUMN "open24Hours" BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN "ambulanceAvailable" BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN "facilityFeatures" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[];

ALTER TABLE "SocialFeedPost"
  ADD COLUMN "mediaUrls" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  ADD COLUMN "businessId" TEXT,
  ADD COLUMN "price" DECIMAL(12,2),
  ADD COLUMN "currency" TEXT NOT NULL DEFAULT 'KES',
  ADD COLUMN "eventAt" TIMESTAMP(3),
  ADD COLUMN "isDemo" BOOLEAN NOT NULL DEFAULT false;
CREATE INDEX "SocialFeedPost_businessId_idx" ON "SocialFeedPost"("businessId");
CREATE INDEX "SocialFeedPost_isDemo_status_visibility_createdAt_idx" ON "SocialFeedPost"("isDemo", "status", "visibility", "createdAt");

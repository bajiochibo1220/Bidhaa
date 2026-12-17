-- Prompt 015 category provisioning records.

CREATE TABLE "CategoryRegistration" (
  "category" TEXT PRIMARY KEY,
  "subTypes" JSONB NOT NULL,
  "adminRole" TEXT NOT NULL,
  "provisioningConfig" JSONB NOT NULL
);

CREATE TABLE "ProvisionedBusinessRecord" (
  "businessId" TEXT PRIMARY KEY,
  "ownerId" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "subType" TEXT
);

CREATE TABLE "ProvisionedAdminRecord" (
  "businessId" TEXT PRIMARY KEY,
  "role" TEXT NOT NULL,
  "components" JSONB NOT NULL
);

CREATE TABLE "CategoryProvisioningAudit" (
  "logId" TEXT PRIMARY KEY,
  "actorRole" TEXT NOT NULL,
  "action" TEXT NOT NULL,
  "businessId" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "occurredAt" TIMESTAMP(3) NOT NULL
);

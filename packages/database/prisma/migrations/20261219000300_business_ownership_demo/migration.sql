ALTER TABLE "DirectoryEntityRecord" ADD COLUMN "ownerAccountId" TEXT;
ALTER TABLE "DirectoryEntityRecord" ADD COLUMN "isDemo" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "HealthFacility" ADD COLUMN "ownerAccountId" TEXT;
ALTER TABLE "HealthFacility" ADD COLUMN "isDemo" BOOLEAN NOT NULL DEFAULT false;
UPDATE "HealthFacility" SET "isDemo" = true WHERE "id" LIKE 'demo-health-%';
CREATE INDEX "DirectoryEntityRecord_ownerAccountId_idx" ON "DirectoryEntityRecord"("ownerAccountId");
CREATE INDEX "DirectoryEntityRecord_isDemo_idx" ON "DirectoryEntityRecord"("isDemo");
CREATE INDEX "HealthFacility_ownerAccountId_idx" ON "HealthFacility"("ownerAccountId");
CREATE INDEX "HealthFacility_isDemo_idx" ON "HealthFacility"("isDemo");

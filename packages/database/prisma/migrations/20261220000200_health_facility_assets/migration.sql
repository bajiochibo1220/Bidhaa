CREATE TABLE "HealthFacilityAsset" (
  "id" TEXT NOT NULL,
  "facilityId" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "assetTag" TEXT,
  "condition" TEXT NOT NULL DEFAULT 'operational',
  "location" TEXT,
  "lastServicedAt" TIMESTAMP(3),
  "maintenanceDue" TIMESTAMP(3),
  "status" TEXT NOT NULL DEFAULT 'active',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "HealthFacilityAsset_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "HealthFacilityAsset_facilityId_fkey" FOREIGN KEY ("facilityId") REFERENCES "HealthFacility"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX "HealthFacilityAsset_facilityId_status_idx" ON "HealthFacilityAsset"("facilityId", "status");
CREATE INDEX "HealthFacilityAsset_facilityId_maintenanceDue_idx" ON "HealthFacilityAsset"("facilityId", "maintenanceDue");
CREATE UNIQUE INDEX "HealthFacilityAsset_facilityId_assetTag_key" ON "HealthFacilityAsset"("facilityId", "assetTag");

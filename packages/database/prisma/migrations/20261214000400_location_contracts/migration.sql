ALTER TABLE "AdministrativeArea"
  ADD COLUMN "code" TEXT,
  ADD COLUMN "latitude" DOUBLE PRECISION,
  ADD COLUMN "longitude" DOUBLE PRECISION,
  ADD COLUMN "timezone" TEXT;

CREATE INDEX "AdministrativeArea_type_idx" ON "AdministrativeArea"("type");
CREATE INDEX "AdministrativeArea_code_idx" ON "AdministrativeArea"("code");

CREATE TABLE "Landmark" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "aliases" JSONB NOT NULL,
  "type" TEXT NOT NULL,
  "latitude" DOUBLE PRECISION NOT NULL,
  "longitude" DOUBLE PRECISION NOT NULL,
  "radiusMeters" INTEGER NOT NULL,
  "parentAreaId" TEXT,
  "popularityScore" INTEGER NOT NULL,
  "verified" BOOLEAN NOT NULL,
  "createdBy" TEXT NOT NULL,
  CONSTRAINT "Landmark_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "Landmark_parentAreaId_idx" ON "Landmark"("parentAreaId");
CREATE INDEX "Landmark_type_idx" ON "Landmark"("type");

CREATE TABLE "EntityLocation" (
  "id" TEXT NOT NULL,
  "entityType" TEXT NOT NULL,
  "entityId" TEXT NOT NULL,
  "ownerSubjectId" TEXT,
  "administrativeChain" JSONB NOT NULL,
  "latitude" DOUBLE PRECISION,
  "longitude" DOUBLE PRECISION,
  "plusCode" TEXT,
  "what3words" TEXT,
  "directionsText" TEXT,
  "directionsVideoUrl" TEXT,
  "directionsImages" JSONB NOT NULL,
  "accessibilityNotes" TEXT,
  "parkingInfo" TEXT,
  "publicTransportInfo" TEXT,
  "precision" TEXT NOT NULL,
  "publiclyApproximate" BOOLEAN NOT NULL DEFAULT false,
  "serviceAreas" JSONB NOT NULL,
  CONSTRAINT "EntityLocation_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "EntityLocation_entityId_key" UNIQUE ("entityId")
);

CREATE INDEX "EntityLocation_entityType_idx" ON "EntityLocation"("entityType");
CREATE INDEX "EntityLocation_ownerSubjectId_idx" ON "EntityLocation"("ownerSubjectId");

CREATE TABLE "EntityLandmark" (
  "id" TEXT NOT NULL,
  "entityLocationId" TEXT NOT NULL,
  "landmarkId" TEXT NOT NULL,
  "distanceMeters" INTEGER,
  "direction" TEXT,
  "description" TEXT,
  "isPrimary" BOOLEAN NOT NULL DEFAULT false,
  "priority" INTEGER,
  CONSTRAINT "EntityLandmark_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "EntityLandmark_entityLocationId_landmarkId_key" UNIQUE ("entityLocationId", "landmarkId")
);

CREATE INDEX "EntityLandmark_landmarkId_idx" ON "EntityLandmark"("landmarkId");

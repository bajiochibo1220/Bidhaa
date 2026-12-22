ALTER TABLE "PlatformAccount"
  ADD COLUMN "continent" TEXT,
  ADD COLUMN "region" TEXT,
  ADD COLUMN "country" TEXT,
  ADD COLUMN "countryRegion" TEXT,
  ADD COLUMN "county" TEXT,
  ADD COLUMN "subCounty" TEXT,
  ADD COLUMN "ward" TEXT,
  ADD COLUMN "showLocation" BOOLEAN NOT NULL DEFAULT FALSE;

CREATE TYPE "DirectoryAvailability" AS ENUM ('available', 'limited', 'unavailable');
CREATE TYPE "DirectoryVerification" AS ENUM ('verified', 'unverified');
CREATE TYPE "DirectoryBestOfStatus" AS ENUM ('draft', 'published', 'archived');

CREATE TABLE "DirectoryEntityRecord" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "category" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "countryName" TEXT,
    "countryCode" TEXT,
    "region" TEXT,
    "landmark" TEXT,
    "latitude" DOUBLE PRECISION,
    "longitude" DOUBLE PRECISION,
    "rating" DOUBLE PRECISION NOT NULL,
    "price" DECIMAL(12,2),
    "currency" TEXT,
    "specialties" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "attributes" JSONB NOT NULL DEFAULT '{}',
    "availability" "DirectoryAvailability" NOT NULL,
    "verification" "DirectoryVerification" NOT NULL,
    "isPublished" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "DirectoryEntityRecord_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "DirectoryEntityRecord_rating_check" CHECK ("rating" >= 0 AND "rating" <= 5),
    CONSTRAINT "DirectoryEntityRecord_price_check" CHECK ("price" IS NULL OR "price" >= 0),
    CONSTRAINT "DirectoryEntityRecord_coordinates_check" CHECK (
        ("latitude" IS NULL AND "longitude" IS NULL) OR
        ("latitude" BETWEEN -90 AND 90 AND "longitude" BETWEEN -180 AND 180)
    ),
    CONSTRAINT "DirectoryEntityRecord_currency_check" CHECK (
        ("price" IS NULL AND "currency" IS NULL) OR
        ("price" IS NOT NULL AND "currency" ~ '^[A-Z]{3}$')
    )
);

CREATE INDEX "DirectoryEntityRecord_category_isPublished_idx" ON "DirectoryEntityRecord"("category", "isPublished");
CREATE INDEX "DirectoryEntityRecord_countryCode_region_idx" ON "DirectoryEntityRecord"("countryCode", "region");
CREATE INDEX "DirectoryEntityRecord_rating_idx" ON "DirectoryEntityRecord"("rating");
CREATE INDEX "DirectoryEntityRecord_availability_verification_idx" ON "DirectoryEntityRecord"("availability", "verification");

CREATE TABLE "DirectoryBestOfList" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "countryName" TEXT,
    "region" TEXT,
    "status" "DirectoryBestOfStatus" NOT NULL DEFAULT 'draft',
    "curatedBy" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "DirectoryBestOfList_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "DirectoryBestOfList_slug_key" ON "DirectoryBestOfList"("slug");
CREATE INDEX "DirectoryBestOfList_category_status_idx" ON "DirectoryBestOfList"("category", "status");
CREATE INDEX "DirectoryBestOfList_region_idx" ON "DirectoryBestOfList"("region");

CREATE TABLE "DirectoryBestOfEntry" (
    "id" TEXT NOT NULL,
    "listId" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "rank" INTEGER NOT NULL,
    "note" TEXT,
    CONSTRAINT "DirectoryBestOfEntry_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "DirectoryBestOfEntry_listId_fkey" FOREIGN KEY ("listId") REFERENCES "DirectoryBestOfList"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "DirectoryBestOfEntry_entityId_fkey" FOREIGN KEY ("entityId") REFERENCES "DirectoryEntityRecord"("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "DirectoryBestOfEntry_rank_check" CHECK ("rank" > 0)
);

CREATE UNIQUE INDEX "DirectoryBestOfEntry_listId_rank_key" ON "DirectoryBestOfEntry"("listId", "rank");
CREATE UNIQUE INDEX "DirectoryBestOfEntry_listId_entityId_key" ON "DirectoryBestOfEntry"("listId", "entityId");
CREATE INDEX "DirectoryBestOfEntry_entityId_idx" ON "DirectoryBestOfEntry"("entityId");

CREATE TABLE "DirectoryAnalyticsEvent" (
    "id" TEXT NOT NULL,
    "event" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "resultCount" INTEGER NOT NULL,
    "comparisonCount" INTEGER,
    "occurredAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "DirectoryAnalyticsEvent_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "DirectoryAnalyticsEvent_event_category_occurredAt_idx"
  ON "DirectoryAnalyticsEvent"("event", "category", "occurredAt");


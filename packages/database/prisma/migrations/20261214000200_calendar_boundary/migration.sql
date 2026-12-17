CREATE TYPE "CalendarEventStatus" AS ENUM ('confirmed', 'tentative', 'cancelled');
CREATE TYPE "CalendarSyncProvider" AS ENUM ('google', 'outlook', 'apple');
CREATE TYPE "CalendarSyncDirection" AS ENUM ('inbound', 'outbound', 'bidirectional');
CREATE TYPE "CalendarSyncStatus" AS ENUM ('unconfigured', 'connected', 'syncing', 'revoked');

CREATE TABLE "CalendarEvent" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "category" TEXT NOT NULL,
    "sourceType" TEXT NOT NULL,
    "sourceId" TEXT NOT NULL,
    "startAt" TIMESTAMP(3) NOT NULL,
    "endAt" TIMESTAMP(3) NOT NULL,
    "allDay" BOOLEAN NOT NULL DEFAULT false,
    "locationId" TEXT,
    "locationText" TEXT,
    "recurrenceRule" TEXT,
    "reminders" JSONB[] NOT NULL,
    "attendees" TEXT[] NOT NULL,
    "status" "CalendarEventStatus" NOT NULL DEFAULT 'confirmed',
    "createdAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "CalendarEvent_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "CalendarSync" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "provider" "CalendarSyncProvider" NOT NULL,
    "providerAccountId" TEXT NOT NULL,
    "providerCalendarId" TEXT NOT NULL,
    "syncDirection" "CalendarSyncDirection" NOT NULL,
    "lastSyncedAt" TIMESTAMP(3),
    "status" "CalendarSyncStatus" NOT NULL DEFAULT 'unconfigured',
    CONSTRAINT "CalendarSync_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "CalendarEvent_userId_idx" ON "CalendarEvent"("userId");
CREATE INDEX "CalendarEvent_category_idx" ON "CalendarEvent"("category");
CREATE INDEX "CalendarSync_userId_idx" ON "CalendarSync"("userId");

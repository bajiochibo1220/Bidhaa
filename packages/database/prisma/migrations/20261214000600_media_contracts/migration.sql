-- Prompt 044 Shared Kernel media ownership and lifecycle persistence.

CREATE TYPE "MediaType" AS ENUM ('image', 'video', 'audio', 'document', 'three_d');
CREATE TYPE "MediaVisibility" AS ENUM ('private', 'authorized', 'public');
CREATE TYPE "MediaStatus" AS ENUM ('uploading', 'processing', 'ready', 'failed');
CREATE TYPE "MediaUploadStatus" AS ENUM ('initiated', 'uploading', 'completed', 'failed', 'cancelled');

CREATE TABLE "MediaFile" (
    "id" TEXT NOT NULL,
    "ownerId" TEXT NOT NULL,
    "type" "MediaType" NOT NULL,
    "url" TEXT NOT NULL,
    "cdnUrl" TEXT,
    "thumbnailUrl" TEXT,
    "sizeBytes" INTEGER NOT NULL,
    "mimeType" TEXT NOT NULL,
    "width" INTEGER,
    "height" INTEGER,
    "durationSeconds" INTEGER,
    "altText" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "entityType" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "visibility" "MediaVisibility" NOT NULL,
    "status" "MediaStatus" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "MediaFile_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "MediaFile_ownerId_idx" ON "MediaFile"("ownerId");
CREATE INDEX "MediaFile_entityType_entityId_idx" ON "MediaFile"("entityType", "entityId");
CREATE INDEX "MediaFile_category_idx" ON "MediaFile"("category");

CREATE TABLE "MediaUpload" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "status" "MediaUploadStatus" NOT NULL,
    "progress" INTEGER NOT NULL,
    "chunks" JSONB NOT NULL,
    "startedAt" TIMESTAMP(3) NOT NULL,
    "completedAt" TIMESTAMP(3),
    CONSTRAINT "MediaUpload_pkey" PRIMARY KEY ("id")
);

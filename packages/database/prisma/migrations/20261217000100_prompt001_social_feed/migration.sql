CREATE TYPE "SocialAuthorKind" AS ENUM ('user', 'business', 'institution');
CREATE TYPE "SocialPostFormat" AS ENUM ('text', 'photo', 'video', 'article');
CREATE TYPE "SocialPostVisibility" AS ENUM ('public', 'authorized', 'private');
CREATE TYPE "SocialPostStatus" AS ENUM ('draft', 'published', 'archived');

CREATE TABLE "SocialFeedPost" (
  "id" TEXT NOT NULL,
  "authorId" TEXT NOT NULL,
  "authorKind" "SocialAuthorKind" NOT NULL,
  "authorName" TEXT NOT NULL,
  "authorVerified" BOOLEAN NOT NULL DEFAULT false,
  "format" "SocialPostFormat" NOT NULL,
  "category" TEXT NOT NULL,
  "title" TEXT,
  "body" TEXT NOT NULL,
  "mediaUrl" TEXT,
  "mediaAlt" TEXT,
  "locationLabel" TEXT,
  "landmark" TEXT,
  "visibility" "SocialPostVisibility" NOT NULL DEFAULT 'public',
  "status" "SocialPostStatus" NOT NULL DEFAULT 'draft',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,

  CONSTRAINT "SocialFeedPost_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "SocialFeedPost_status_visibility_createdAt_idx"
  ON "SocialFeedPost"("status", "visibility", "createdAt");
CREATE INDEX "SocialFeedPost_category_status_visibility_createdAt_idx"
  ON "SocialFeedPost"("category", "status", "visibility", "createdAt");
CREATE INDEX "SocialFeedPost_authorId_createdAt_idx"
  ON "SocialFeedPost"("authorId", "createdAt");

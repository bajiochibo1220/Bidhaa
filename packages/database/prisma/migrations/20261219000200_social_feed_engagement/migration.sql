CREATE TABLE "SocialFeedEngagement" (
  "id" TEXT NOT NULL,
  "postId" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "type" TEXT NOT NULL DEFAULT 'like',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "SocialFeedEngagement_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "SocialFeedEngagement_postId_fkey" FOREIGN KEY ("postId") REFERENCES "SocialFeedPost"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX "SocialFeedEngagement_postId_userId_type_key" ON "SocialFeedEngagement"("postId", "userId", "type");
CREATE INDEX "SocialFeedEngagement_userId_createdAt_idx" ON "SocialFeedEngagement"("userId", "createdAt");

CREATE TABLE "SocialFeedComment" (
  "id" TEXT NOT NULL,
  "postId" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "content" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "SocialFeedComment_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "SocialFeedComment_postId_fkey" FOREIGN KEY ("postId") REFERENCES "SocialFeedPost"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX "SocialFeedComment_postId_createdAt_idx" ON "SocialFeedComment"("postId", "createdAt");
CREATE INDEX "SocialFeedComment_userId_idx" ON "SocialFeedComment"("userId");

CREATE TABLE "SocialFeedSave" (
  "id" TEXT NOT NULL,
  "postId" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "SocialFeedSave_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "SocialFeedSave_postId_fkey" FOREIGN KEY ("postId") REFERENCES "SocialFeedPost"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX "SocialFeedSave_postId_userId_key" ON "SocialFeedSave"("postId", "userId");
CREATE INDEX "SocialFeedSave_userId_createdAt_idx" ON "SocialFeedSave"("userId", "createdAt");

CREATE TABLE "SocialFeedShare" (
  "id" TEXT NOT NULL,
  "postId" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "channel" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "SocialFeedShare_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "SocialFeedShare_postId_fkey" FOREIGN KEY ("postId") REFERENCES "SocialFeedPost"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX "SocialFeedShare_postId_createdAt_idx" ON "SocialFeedShare"("postId", "createdAt");
CREATE INDEX "SocialFeedShare_userId_idx" ON "SocialFeedShare"("userId");

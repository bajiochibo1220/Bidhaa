CREATE TABLE "Post" (
  "id" TEXT NOT NULL,
  "authorId" TEXT,
  "authorBusinessId" TEXT,
  "authorType" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "contentType" TEXT NOT NULL,
  "title" TEXT,
  "body" TEXT NOT NULL,
  "media" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "hashtags" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "mentions" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "locationId" TEXT,
  "privacy" TEXT NOT NULL DEFAULT 'public',
  "status" TEXT NOT NULL DEFAULT 'published',
  "pinned" BOOLEAN NOT NULL DEFAULT false,
  "boosted" BOOLEAN NOT NULL DEFAULT false,
  "publishAt" TIMESTAMP(3),
  "publishedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Post_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "PostEngagement" ("id" TEXT NOT NULL, "postId" TEXT NOT NULL, "userId" TEXT NOT NULL, "type" TEXT NOT NULL, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, CONSTRAINT "PostEngagement_pkey" PRIMARY KEY ("id"), CONSTRAINT "PostEngagement_postId_fkey" FOREIGN KEY ("postId") REFERENCES "Post"("id") ON DELETE CASCADE ON UPDATE CASCADE);
CREATE TABLE "PostComment" ("id" TEXT NOT NULL, "postId" TEXT NOT NULL, "userId" TEXT NOT NULL, "parentCommentId" TEXT, "content" TEXT NOT NULL, "media" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[], "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL, "deletedAt" TIMESTAMP(3), CONSTRAINT "PostComment_pkey" PRIMARY KEY ("id"), CONSTRAINT "PostComment_postId_fkey" FOREIGN KEY ("postId") REFERENCES "Post"("id") ON DELETE CASCADE ON UPDATE CASCADE, CONSTRAINT "PostComment_parentCommentId_fkey" FOREIGN KEY ("parentCommentId") REFERENCES "PostComment"("id") ON DELETE SET NULL ON UPDATE CASCADE);
CREATE TABLE "PostSave" ("id" TEXT NOT NULL, "postId" TEXT NOT NULL, "userId" TEXT NOT NULL, "collection" TEXT NOT NULL DEFAULT 'default', "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, CONSTRAINT "PostSave_pkey" PRIMARY KEY ("id"), CONSTRAINT "PostSave_postId_fkey" FOREIGN KEY ("postId") REFERENCES "Post"("id") ON DELETE CASCADE ON UPDATE CASCADE);
CREATE TABLE "PostShare" ("id" TEXT NOT NULL, "postId" TEXT NOT NULL, "userId" TEXT NOT NULL, "channel" TEXT NOT NULL, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, CONSTRAINT "PostShare_pkey" PRIMARY KEY ("id"), CONSTRAINT "PostShare_postId_fkey" FOREIGN KEY ("postId") REFERENCES "Post"("id") ON DELETE CASCADE ON UPDATE CASCADE);
CREATE TABLE "PostView" ("id" TEXT NOT NULL, "postId" TEXT NOT NULL, "userId" TEXT NOT NULL, "viewedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "durationMs" INTEGER, CONSTRAINT "PostView_pkey" PRIMARY KEY ("id"), CONSTRAINT "PostView_postId_fkey" FOREIGN KEY ("postId") REFERENCES "Post"("id") ON DELETE CASCADE ON UPDATE CASCADE);
CREATE TABLE "FeedRanking" ("id" TEXT NOT NULL, "userId" TEXT NOT NULL, "postId" TEXT NOT NULL, "score" DOUBLE PRECISION NOT NULL, "reason" JSONB, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, CONSTRAINT "FeedRanking_pkey" PRIMARY KEY ("id"), CONSTRAINT "FeedRanking_postId_fkey" FOREIGN KEY ("postId") REFERENCES "Post"("id") ON DELETE CASCADE ON UPDATE CASCADE);

CREATE UNIQUE INDEX "PostEngagement_postId_userId_key" ON "PostEngagement"("postId","userId");
CREATE UNIQUE INDEX "PostSave_postId_userId_collection_key" ON "PostSave"("postId","userId","collection");
CREATE INDEX "Post_authorId_idx" ON "Post"("authorId");
CREATE INDEX "Post_authorBusinessId_idx" ON "Post"("authorBusinessId");
CREATE INDEX "Post_category_publishedAt_idx" ON "Post"("category","publishedAt");
CREATE INDEX "Post_contentType_publishedAt_idx" ON "Post"("contentType","publishedAt");

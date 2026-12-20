CREATE TABLE "SocialFeedPostView" (
  "id" TEXT NOT NULL,
  "postId" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "viewedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "durationMs" INTEGER,
  CONSTRAINT "SocialFeedPostView_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "SocialFeedPostView_postId_userId_key"
ON "SocialFeedPostView"("postId", "userId");
CREATE INDEX "SocialFeedPostView_postId_idx"
ON "SocialFeedPostView"("postId");
CREATE INDEX "SocialFeedPostView_userId_idx"
ON "SocialFeedPostView"("userId");
CREATE INDEX "SocialFeedPostView_viewedAt_idx"
ON "SocialFeedPostView"("viewedAt");

ALTER TABLE "SocialFeedPostView"
ADD CONSTRAINT "SocialFeedPostView_postId_fkey"
FOREIGN KEY ("postId") REFERENCES "SocialFeedPost"("id")
ON DELETE CASCADE ON UPDATE CASCADE;

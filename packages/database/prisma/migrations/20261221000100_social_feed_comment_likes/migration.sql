CREATE TABLE "SocialFeedCommentEngagement" (
    "id" TEXT NOT NULL,
    "commentId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "type" TEXT NOT NULL DEFAULT 'like',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SocialFeedCommentEngagement_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "SocialFeedCommentEngagement_commentId_userId_type_key"
ON "SocialFeedCommentEngagement"("commentId", "userId", "type");

CREATE INDEX "SocialFeedCommentEngagement_userId_createdAt_idx"
ON "SocialFeedCommentEngagement"("userId", "createdAt");

ALTER TABLE "SocialFeedCommentEngagement"
ADD CONSTRAINT "SocialFeedCommentEngagement_commentId_fkey"
FOREIGN KEY ("commentId") REFERENCES "SocialFeedComment"("id")
ON DELETE CASCADE ON UPDATE CASCADE;

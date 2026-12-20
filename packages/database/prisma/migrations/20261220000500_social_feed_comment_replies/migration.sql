ALTER TABLE "SocialFeedComment"
ADD COLUMN "parentCommentId" TEXT;

CREATE INDEX "SocialFeedComment_parentCommentId_idx"
ON "SocialFeedComment"("parentCommentId");

ALTER TABLE "SocialFeedComment"
ADD CONSTRAINT "SocialFeedComment_parentCommentId_fkey"
FOREIGN KEY ("parentCommentId")
REFERENCES "SocialFeedComment"("id")
ON DELETE CASCADE
ON UPDATE CASCADE;

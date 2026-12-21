ALTER TABLE "SocialReport"
ADD COLUMN "commentId" TEXT;

CREATE INDEX "SocialReport_commentId_idx" ON "SocialReport"("commentId");

ALTER TABLE "SocialReport"
ADD CONSTRAINT "SocialReport_commentId_fkey"
FOREIGN KEY ("commentId") REFERENCES "SocialFeedComment"("id")
ON DELETE SET NULL ON UPDATE CASCADE;

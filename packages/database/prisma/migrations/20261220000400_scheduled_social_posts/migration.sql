ALTER TYPE "SocialPostStatus" ADD VALUE IF NOT EXISTS 'scheduled';
ALTER TABLE "SocialFeedPost" ADD COLUMN "scheduledAt" TIMESTAMP(3);
CREATE INDEX "SocialFeedPost_status_scheduledAt_idx" ON "SocialFeedPost"("status", "scheduledAt");

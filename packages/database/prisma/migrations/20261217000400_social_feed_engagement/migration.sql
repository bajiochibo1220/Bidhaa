CREATE TABLE "SocialFollow" ("id" TEXT NOT NULL, "followerId" TEXT NOT NULL, "followingId" TEXT NOT NULL, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, CONSTRAINT "SocialFollow_pkey" PRIMARY KEY ("id"));
CREATE UNIQUE INDEX "SocialFollow_followerId_followingId_key" ON "SocialFollow"("followerId","followingId");
CREATE TABLE "SocialReport" ("id" TEXT NOT NULL, "reporterId" TEXT NOT NULL, "postId" TEXT, "userId" TEXT, "reason" TEXT NOT NULL, "notes" TEXT, "anonymous" BOOLEAN NOT NULL DEFAULT false, "status" TEXT NOT NULL DEFAULT 'queued', "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, CONSTRAINT "SocialReport_pkey" PRIMARY KEY ("id"));
CREATE TABLE "SocialBlock" ("id" TEXT NOT NULL, "blockerId" TEXT NOT NULL, "blockedId" TEXT NOT NULL, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, CONSTRAINT "SocialBlock_pkey" PRIMARY KEY ("id"));
CREATE UNIQUE INDEX "SocialBlock_blockerId_blockedId_key" ON "SocialBlock"("blockerId","blockedId");
CREATE TABLE "SocialMute" ("id" TEXT NOT NULL, "muterId" TEXT NOT NULL, "mutedId" TEXT NOT NULL, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, CONSTRAINT "SocialMute_pkey" PRIMARY KEY ("id"));
CREATE UNIQUE INDEX "SocialMute_muterId_mutedId_key" ON "SocialMute"("muterId","mutedId");
CREATE TABLE "SocialNotInterested" ("id" TEXT NOT NULL, "userId" TEXT NOT NULL, "postId" TEXT NOT NULL, "undoUntil" TIMESTAMP(3) NOT NULL, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, CONSTRAINT "SocialNotInterested_pkey" PRIMARY KEY ("id"));
CREATE UNIQUE INDEX "SocialNotInterested_userId_postId_key" ON "SocialNotInterested"("userId","postId");

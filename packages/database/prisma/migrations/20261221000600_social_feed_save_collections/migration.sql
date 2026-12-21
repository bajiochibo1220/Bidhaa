CREATE TABLE "SocialFeedSaveCollection" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "isDefault" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "SocialFeedSaveCollection_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "SocialFeedSaveCollection_userId_name_key" ON "SocialFeedSaveCollection"("userId", "name");
CREATE INDEX "SocialFeedSaveCollection_userId_isDefault_createdAt_idx" ON "SocialFeedSaveCollection"("userId", "isDefault", "createdAt");

CREATE TABLE "SocialFeedSaveCollectionItem" (
  "id" TEXT NOT NULL,
  "saveId" TEXT NOT NULL,
  "collectionId" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "SocialFeedSaveCollectionItem_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "SocialFeedSaveCollectionItem_saveId_fkey" FOREIGN KEY ("saveId") REFERENCES "SocialFeedSave"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "SocialFeedSaveCollectionItem_collectionId_fkey" FOREIGN KEY ("collectionId") REFERENCES "SocialFeedSaveCollection"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX "SocialFeedSaveCollectionItem_saveId_collectionId_key" ON "SocialFeedSaveCollectionItem"("saveId", "collectionId");
CREATE INDEX "SocialFeedSaveCollectionItem_collectionId_createdAt_idx" ON "SocialFeedSaveCollectionItem"("collectionId", "createdAt");

INSERT INTO "SocialFeedSaveCollection" ("id", "userId", "name", "isDefault", "createdAt", "updatedAt")
SELECT 'default-' || md5(users."userId" || ':' || defaults."name"),
       users."userId",
       defaults."name",
       true,
       CURRENT_TIMESTAMP,
       CURRENT_TIMESTAMP
FROM (SELECT DISTINCT "userId" FROM "SocialFeedSave") AS users
CROSS JOIN (VALUES ('All'), ('Health'), ('Education'), ('Products'), ('Places')) AS defaults("name");

INSERT INTO "SocialFeedSaveCollectionItem" ("id", "saveId", "collectionId", "createdAt")
SELECT 'legacy-all-' || saves."id", saves."id", collections."id", saves."createdAt"
FROM "SocialFeedSave" AS saves
JOIN "SocialFeedSaveCollection" AS collections
  ON collections."userId" = saves."userId"
 AND collections."name" = 'All'
 AND collections."isDefault" = true;

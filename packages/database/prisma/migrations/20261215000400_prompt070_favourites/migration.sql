CREATE TABLE "FavouriteFolder" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "icon" TEXT NOT NULL DEFAULT 'folder',
    "order" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "FavouriteFolder_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Favourite" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "entityType" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "customLabel" TEXT,
    "order" INTEGER NOT NULL DEFAULT 0,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "folderId" TEXT,
    CONSTRAINT "Favourite_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "Favourite_folderId_fkey" FOREIGN KEY ("folderId") REFERENCES "FavouriteFolder"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE UNIQUE INDEX "Favourite_userId_entityType_entityId_key" ON "Favourite"("userId", "entityType", "entityId");
CREATE INDEX "Favourite_userId_category_order_idx" ON "Favourite"("userId", "category", "order");
CREATE INDEX "Favourite_folderId_idx" ON "Favourite"("folderId");
CREATE UNIQUE INDEX "FavouriteFolder_userId_name_key" ON "FavouriteFolder"("userId", "name");
CREATE INDEX "FavouriteFolder_userId_order_idx" ON "FavouriteFolder"("userId", "order");

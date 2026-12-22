ALTER TABLE "PlatformAccount"
  ADD COLUMN "username" TEXT,
  ADD COLUMN "bio" TEXT NOT NULL DEFAULT '',
  ADD COLUMN "showEmail" BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN "showPhone" BOOLEAN NOT NULL DEFAULT FALSE;

UPDATE "PlatformAccount"
SET "username" = 'member_' || replace(lower("id"), '-', '')
WHERE "username" IS NULL;

ALTER TABLE "PlatformAccount"
  ALTER COLUMN "username" SET NOT NULL;

CREATE UNIQUE INDEX "PlatformAccount_username_key" ON "PlatformAccount"("username");

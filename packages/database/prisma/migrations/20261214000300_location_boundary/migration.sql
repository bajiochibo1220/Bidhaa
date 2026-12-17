CREATE TABLE "AdministrativeArea" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "parentAreaId" TEXT,
    CONSTRAINT "AdministrativeArea_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "AdministrativeArea_parentAreaId_idx" ON "AdministrativeArea"("parentAreaId");

CREATE TABLE "BusinessVerificationDocument" (
  "id" TEXT NOT NULL,
  "ownerAccountId" TEXT NOT NULL,
  "applicationId" TEXT,
  "publicId" TEXT NOT NULL,
  "resourceType" TEXT NOT NULL,
  "format" TEXT NOT NULL,
  "byteSize" INTEGER NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "BusinessVerificationDocument_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "BusinessVerificationDocument_ownerAccountId_fkey" FOREIGN KEY ("ownerAccountId") REFERENCES "PlatformAccount"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "BusinessVerificationDocument_applicationId_fkey" FOREIGN KEY ("applicationId") REFERENCES "BusinessApplication"("id") ON DELETE SET NULL ON UPDATE CASCADE
);
CREATE UNIQUE INDEX "BusinessVerificationDocument_publicId_key" ON "BusinessVerificationDocument"("publicId");
CREATE INDEX "BusinessVerificationDocument_ownerAccountId_createdAt_idx" ON "BusinessVerificationDocument"("ownerAccountId", "createdAt");
CREATE INDEX "BusinessVerificationDocument_applicationId_idx" ON "BusinessVerificationDocument"("applicationId");

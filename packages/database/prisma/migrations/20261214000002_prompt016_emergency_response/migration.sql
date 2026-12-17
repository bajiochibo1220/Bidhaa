-- Prompt 016 emergency response records.
CREATE TABLE "EmergencyEvent" (
  "emergencyId" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "actorSubjectId" TEXT NOT NULL,
  "status" TEXT NOT NULL,
  "sourceText" TEXT NOT NULL,
  "location" JSONB,
  "nearestErIds" JSONB NOT NULL,
  "breakGlassId" TEXT,
  "auditLogId" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "EmergencyEvent_pkey" PRIMARY KEY ("emergencyId")
);

CREATE TABLE "EmergencyNotificationRecord" (
  "notificationId" TEXT NOT NULL,
  "emergencyId" TEXT NOT NULL,
  "contactId" TEXT NOT NULL,
  "channel" TEXT NOT NULL,
  "status" TEXT NOT NULL,
  "queuedAt" TIMESTAMP(3) NOT NULL,
  "error" TEXT,
  CONSTRAINT "EmergencyNotificationRecord_pkey" PRIMARY KEY ("notificationId")
);

CREATE TABLE "EmergencyBreakGlassRecord" (
  "breakGlassId" TEXT NOT NULL,
  "emergencyId" TEXT NOT NULL,
  "consentScopeId" TEXT NOT NULL,
  "actorSubjectId" TEXT NOT NULL,
  "reason" TEXT NOT NULL,
  "initiatedAt" TIMESTAMP(3) NOT NULL,
  "expiresAt" TIMESTAMP(3) NOT NULL,
  "status" TEXT NOT NULL,
  CONSTRAINT "EmergencyBreakGlassRecord_pkey" PRIMARY KEY ("breakGlassId")
);

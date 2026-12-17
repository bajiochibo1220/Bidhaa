CREATE TYPE "ConsentScopeStatus" AS ENUM ('active', 'expired', 'revoked');
CREATE TYPE "ConsentChannel" AS ENUM ('in_app', 'sms', 'email', 'api');
CREATE TYPE "ConsentAuditAction" AS ENUM ('grant', 'revoke', 'expire', 'break_glass', 'view', 'check');
CREATE TYPE "BreakGlassStatus" AS ENUM ('pending_review', 'approved', 'escalated');

CREATE TABLE "ConsentScope" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "grantedToType" TEXT NOT NULL,
    "grantedToId" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "facilityId" TEXT,
    "dataType" TEXT NOT NULL,
    "purpose" TEXT NOT NULL,
    "channel" "ConsentChannel" NOT NULL,
    "grantedAt" TIMESTAMP(3) NOT NULL,
    "expiresAt" TIMESTAMP(3),
    "revokedAt" TIMESTAMP(3),
    "status" "ConsentScopeStatus" NOT NULL,
    "notes" TEXT,
    CONSTRAINT "ConsentScope_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "ConsentAudit" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "consentScopeId" TEXT NOT NULL,
    "action" "ConsentAuditAction" NOT NULL,
    "actorId" TEXT NOT NULL,
    "actorType" TEXT NOT NULL,
    "reason" TEXT,
    "ipAddress" TEXT,
    "deviceInfo" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "ConsentAudit_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "BreakGlassAccess" (
    "id" TEXT NOT NULL,
    "actorId" TEXT NOT NULL,
    "patientId" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "reason" TEXT NOT NULL,
    "dataAccessed" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL,
    "reviewedAt" TIMESTAMP(3),
    "reviewNotes" TEXT,
    "status" "BreakGlassStatus" NOT NULL,
    CONSTRAINT "BreakGlassAccess_pkey" PRIMARY KEY ("id")
);

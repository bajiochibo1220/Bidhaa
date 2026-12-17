CREATE TYPE "PendingSensitiveChangeStatus" AS ENUM (
    'pending_approval', 'approved', 'applying', 'applied', 'rejected'
);
CREATE TYPE "OldContactNotificationStatus" AS ENUM ('queued', 'unconfigured', 'failed');

CREATE TABLE "PendingSensitiveChange" (
    "id" TEXT NOT NULL,
    "subjectId" TEXT NOT NULL,
    "requesterId" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "changeReference" TEXT NOT NULL,
    "status" "PendingSensitiveChangeStatus" NOT NULL DEFAULT 'pending_approval',
    "notificationStatus" "OldContactNotificationStatus" NOT NULL DEFAULT 'unconfigured',
    "notificationId" TEXT,
    "approverId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "approvedAt" TIMESTAMP(3),
    "appliedAt" TIMESTAMP(3),
    CONSTRAINT "PendingSensitiveChange_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "PendingSensitiveChange_approver_check" CHECK (
        "status" NOT IN ('approved', 'applying', 'applied') OR
        ("approverId" IS NOT NULL AND "approverId" <> "requesterId" AND "approvedAt" IS NOT NULL)
    ),
    CONSTRAINT "PendingSensitiveChange_applied_check" CHECK (
        "status" <> 'applied' OR "appliedAt" IS NOT NULL
    ),
    CONSTRAINT "PendingSensitiveChange_notification_check" CHECK (
        "notificationStatus" <> 'queued' OR "notificationId" IS NOT NULL
    )
);

CREATE INDEX "PendingSensitiveChange_subjectId_status_createdAt_idx"
    ON "PendingSensitiveChange"("subjectId", "status", "createdAt");
CREATE INDEX "PendingSensitiveChange_requesterId_status_createdAt_idx"
    ON "PendingSensitiveChange"("requesterId", "status", "createdAt");
CREATE INDEX "PendingSensitiveChange_approverId_status_approvedAt_idx"
    ON "PendingSensitiveChange"("approverId", "status", "approvedAt");

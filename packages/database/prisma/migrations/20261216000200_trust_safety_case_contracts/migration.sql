CREATE TABLE "SafetyReport" (
    "id" TEXT NOT NULL,
    "reporterRef" TEXT NOT NULL,
    "targetRef" JSONB NOT NULL,
    "category" TEXT NOT NULL,
    "policyId" TEXT NOT NULL,
    "policyVersion" TEXT,
    "reasonCode" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'submitted',
    "submittedAt" TIMESTAMP(3) NOT NULL,
    "evidenceReferences" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    "accessClassification" TEXT NOT NULL,
    "retentionBasis" TEXT NOT NULL,
    CONSTRAINT "SafetyReport_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "SafetyReport_targetRef_object_check" CHECK (jsonb_typeof("targetRef") = 'object'),
    CONSTRAINT "SafetyReport_accessClassification_check" CHECK ("accessClassification" IN ('internal', 'restricted', 'specialist_only')),
    CONSTRAINT "SafetyReport_reasonCode_check" CHECK (length(trim("reasonCode")) > 0)
);

CREATE INDEX "SafetyReport_category_status_idx" ON "SafetyReport"("category", "status");
CREATE INDEX "SafetyReport_policyId_policyVersion_idx" ON "SafetyReport"("policyId", "policyVersion");
CREATE INDEX "SafetyReport_submittedAt_idx" ON "SafetyReport"("submittedAt");

CREATE TABLE "ModerationCase" (
    "id" TEXT NOT NULL,
    "reportIds" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    "openedByRef" TEXT NOT NULL,
    "targetRef" JSONB NOT NULL,
    "policyId" TEXT NOT NULL,
    "policyVersion" TEXT,
    "reasonCode" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'open',
    "openedAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "evidenceReferences" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    "accessClassification" TEXT NOT NULL,
    "retentionBasis" TEXT NOT NULL,
    CONSTRAINT "ModerationCase_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "ModerationCase_targetRef_object_check" CHECK (jsonb_typeof("targetRef") = 'object'),
    CONSTRAINT "ModerationCase_status_check" CHECK ("status" IN ('open', 'triaged', 'under_review', 'escalated', 'resolved', 'appealed', 'closed')),
    CONSTRAINT "ModerationCase_accessClassification_check" CHECK ("accessClassification" IN ('internal', 'restricted', 'specialist_only')),
    CONSTRAINT "ModerationCase_reasonCode_check" CHECK (length(trim("reasonCode")) > 0)
);

CREATE INDEX "ModerationCase_status_updatedAt_idx" ON "ModerationCase"("status", "updatedAt");
CREATE INDEX "ModerationCase_policyId_policyVersion_idx" ON "ModerationCase"("policyId", "policyVersion");
CREATE INDEX "ModerationCase_openedAt_idx" ON "ModerationCase"("openedAt");

CREATE TABLE "ModerationDecision" (
    "id" TEXT NOT NULL,
    "caseId" TEXT NOT NULL,
    "actorRef" TEXT NOT NULL,
    "targetRef" JSONB NOT NULL,
    "policyId" TEXT NOT NULL,
    "policyVersion" TEXT NOT NULL,
    "reasonCode" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "occurredAt" TIMESTAMP(3) NOT NULL,
    "evidenceReferences" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    "accessClassification" TEXT NOT NULL,
    "retentionBasis" TEXT NOT NULL,
    CONSTRAINT "ModerationDecision_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "ModerationDecision_targetRef_object_check" CHECK (jsonb_typeof("targetRef") = 'object'),
    CONSTRAINT "ModerationDecision_actorRef_check" CHECK (length(trim("actorRef")) > 0),
    CONSTRAINT "ModerationDecision_policyVersion_check" CHECK (length(trim("policyVersion")) > 0),
    CONSTRAINT "ModerationDecision_reasonCode_check" CHECK (length(trim("reasonCode")) > 0),
    CONSTRAINT "ModerationDecision_accessClassification_check" CHECK ("accessClassification" IN ('internal', 'restricted', 'specialist_only'))
);

CREATE INDEX "ModerationDecision_caseId_occurredAt_idx" ON "ModerationDecision"("caseId", "occurredAt");
CREATE INDEX "ModerationDecision_actorRef_occurredAt_idx" ON "ModerationDecision"("actorRef", "occurredAt");

CREATE TABLE "SafetyEnforcement" (
    "id" TEXT NOT NULL,
    "caseId" TEXT NOT NULL,
    "actorRef" TEXT NOT NULL,
    "targetRef" JSONB NOT NULL,
    "policyId" TEXT NOT NULL,
    "policyVersion" TEXT NOT NULL,
    "reasonCode" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "effectiveAt" TIMESTAMP(3) NOT NULL,
    "expiresAt" TIMESTAMP(3),
    "evidenceReferences" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    "accessClassification" TEXT NOT NULL,
    "retentionBasis" TEXT NOT NULL,
    CONSTRAINT "SafetyEnforcement_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "SafetyEnforcement_targetRef_object_check" CHECK (jsonb_typeof("targetRef") = 'object'),
    CONSTRAINT "SafetyEnforcement_actorRef_check" CHECK (length(trim("actorRef")) > 0),
    CONSTRAINT "SafetyEnforcement_policyVersion_check" CHECK (length(trim("policyVersion")) > 0),
    CONSTRAINT "SafetyEnforcement_reasonCode_check" CHECK (length(trim("reasonCode")) > 0),
    CONSTRAINT "SafetyEnforcement_expiry_check" CHECK ("expiresAt" IS NULL OR "expiresAt" > "effectiveAt"),
    CONSTRAINT "SafetyEnforcement_accessClassification_check" CHECK ("accessClassification" IN ('internal', 'restricted', 'specialist_only'))
);

CREATE INDEX "SafetyEnforcement_caseId_effectiveAt_idx" ON "SafetyEnforcement"("caseId", "effectiveAt");
CREATE INDEX "SafetyEnforcement_policyId_policyVersion_idx" ON "SafetyEnforcement"("policyId", "policyVersion");

CREATE TABLE "SafetyAppeal" (
    "id" TEXT NOT NULL,
    "caseId" TEXT NOT NULL,
    "appellantRef" TEXT NOT NULL,
    "targetRef" JSONB NOT NULL,
    "policyId" TEXT NOT NULL,
    "policyVersion" TEXT NOT NULL,
    "reasonCode" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'submitted',
    "submittedAt" TIMESTAMP(3) NOT NULL,
    "evidenceReferences" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    "accessClassification" TEXT NOT NULL,
    "retentionBasis" TEXT NOT NULL,
    CONSTRAINT "SafetyAppeal_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "SafetyAppeal_targetRef_object_check" CHECK (jsonb_typeof("targetRef") = 'object'),
    CONSTRAINT "SafetyAppeal_status_check" CHECK ("status" IN ('submitted', 'under_review', 'resolved', 'closed')),
    CONSTRAINT "SafetyAppeal_reasonCode_check" CHECK (length(trim("reasonCode")) > 0),
    CONSTRAINT "SafetyAppeal_accessClassification_check" CHECK ("accessClassification" IN ('internal', 'restricted', 'specialist_only'))
);

CREATE INDEX "SafetyAppeal_caseId_status_idx" ON "SafetyAppeal"("caseId", "status");
CREATE INDEX "SafetyAppeal_submittedAt_idx" ON "SafetyAppeal"("submittedAt");

CREATE TABLE "SafetyAuditEvent" (
    "id" TEXT NOT NULL,
    "caseId" TEXT NOT NULL,
    "actorRef" TEXT NOT NULL,
    "targetRef" JSONB NOT NULL,
    "policyId" TEXT NOT NULL,
    "policyVersion" TEXT NOT NULL,
    "reasonCode" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "occurredAt" TIMESTAMP(3) NOT NULL,
    "evidenceReferences" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    "accessClassification" TEXT NOT NULL,
    "retentionBasis" TEXT NOT NULL,
    CONSTRAINT "SafetyAuditEvent_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "SafetyAuditEvent_targetRef_object_check" CHECK (jsonb_typeof("targetRef") = 'object'),
    CONSTRAINT "SafetyAuditEvent_actorRef_check" CHECK (length(trim("actorRef")) > 0),
    CONSTRAINT "SafetyAuditEvent_policyVersion_check" CHECK (length(trim("policyVersion")) > 0),
    CONSTRAINT "SafetyAuditEvent_reasonCode_check" CHECK (length(trim("reasonCode")) > 0),
    CONSTRAINT "SafetyAuditEvent_accessClassification_check" CHECK ("accessClassification" IN ('internal', 'restricted', 'specialist_only'))
);

CREATE INDEX "SafetyAuditEvent_caseId_occurredAt_idx" ON "SafetyAuditEvent"("caseId", "occurredAt");
CREATE INDEX "SafetyAuditEvent_actorRef_occurredAt_idx" ON "SafetyAuditEvent"("actorRef", "occurredAt");

import { createDatabaseClient } from '@bidhaalink/database';
import {
  SecurityVaultService,
  type SecurityVaultAuditEvent,
  type SecurityVaultOptions,
  type SecurityVaultRecord,
  type SecurityVaultRecordStore,
  type StepUpChallenge,
  type OrganizationVerification,
  type PendingSensitiveChange,
} from '../../../../../packages/shared-kernel/src/security-vault/index.ts';

type DatabaseClient = ReturnType<typeof createDatabaseClient>;
type SecurityVaultGlobal = typeof globalThis & { bidhaalinkSecurityVaultDatabase?: DatabaseClient };
const runtime = globalThis as SecurityVaultGlobal;

export class SecurityVaultRepositoryUnavailableError extends Error {
  constructor() {
    super('Configure DATABASE_URL before using persistent security-vault records');
    this.name = 'SecurityVaultRepositoryUnavailableError';
  }
}

function getDatabaseClient(): DatabaseClient {
  if (!process.env.DATABASE_URL) throw new SecurityVaultRepositoryUnavailableError();
  runtime.bidhaalinkSecurityVaultDatabase ??= createDatabaseClient();
  return runtime.bidhaalinkSecurityVaultDatabase;
}

export async function saveSecurityVaultRecord(record: SecurityVaultRecord): Promise<void> {
  const database = getDatabaseClient();
  if (record.kind === 'step_up') {
    const challenge = record.record;
    await database.vaultStepUpChallenge.upsert({
      where: { id: challenge.stepUpId },
      create: {
        id: challenge.stepUpId,
        subjectId: challenge.subjectId,
        actorId: challenge.actorId,
        action: challenge.action,
        status: challenge.status,
        provider: challenge.provider ?? null,
        createdAt: new Date(challenge.createdAt),
        expiresAt: challenge.expiresAt ? new Date(challenge.expiresAt) : null,
        consumedAt: challenge.consumedAt ? new Date(challenge.consumedAt) : null,
      },
      update: {
        status: challenge.status,
        expiresAt: challenge.expiresAt ? new Date(challenge.expiresAt) : null,
        consumedAt: challenge.consumedAt ? new Date(challenge.consumedAt) : null,
      },
    });
    return;
  }

  if (record.kind === 'sensitive_change') {
    const change = record.record;
    await database.pendingSensitiveChange.upsert({
      where: { id: change.changeId },
      create: {
        id: change.changeId,
        subjectId: change.subjectId,
        requesterId: change.requesterId,
        action: change.action,
        changeReference: change.changeReference,
        status: change.status,
        notificationStatus: change.notificationStatus,
        notificationId: change.notificationId ?? null,
        approverId: change.approverId ?? null,
        createdAt: new Date(change.createdAt),
        approvedAt: change.approvedAt ? new Date(change.approvedAt) : null,
        appliedAt: change.appliedAt ? new Date(change.appliedAt) : null,
      },
      update: {
        status: change.status,
        notificationStatus: change.notificationStatus,
        notificationId: change.notificationId ?? null,
        approverId: change.approverId ?? null,
        approvedAt: change.approvedAt ? new Date(change.approvedAt) : null,
        appliedAt: change.appliedAt ? new Date(change.appliedAt) : null,
      },
    });
    return;
  }

  const verification = record.record;
  await database.organizationVerificationRecord.upsert({
    where: { id: verification.verificationId },
    create: {
      id: verification.verificationId,
      organizationId: verification.organizationId,
      status: verification.status,
      verifierSubjectId: verification.verifierSubjectId,
      evidenceReference: verification.evidenceReference ?? null,
      provider: verification.provider ?? null,
      verifiedAt: verification.verifiedAt ? new Date(verification.verifiedAt) : null,
      expiresAt: verification.expiresAt ? new Date(verification.expiresAt) : null,
      createdAt: new Date(verification.createdAt),
    },
    update: {
      status: verification.status,
      evidenceReference: verification.evidenceReference ?? null,
      provider: verification.provider ?? null,
      verifiedAt: verification.verifiedAt ? new Date(verification.verifiedAt) : null,
      expiresAt: verification.expiresAt ? new Date(verification.expiresAt) : null,
    },
  });
}

export async function recordSecurityVaultAudit(event: SecurityVaultAuditEvent): Promise<void> {
  const database = getDatabaseClient();
  await database.auditLog.create({
    data: {
      id: crypto.randomUUID(),
      actorId: event.actorId,
      actorType: 'user',
      action: event.action,
      entityType: 'security-vault',
      entityId: event.targetId,
      category: 'security-vault',
      changes: {},
      userAgent: 'not-captured',
      metadata: {},
      createdAt: new Date(event.occurredAt),
    },
  });
}

export const securityVaultRecordStore: SecurityVaultRecordStore = Object.freeze({
  save: saveSecurityVaultRecord,
  async getStepUp(stepUpId: string): Promise<StepUpChallenge | undefined> {
    const record = await getDatabaseClient().vaultStepUpChallenge.findUnique({ where: { id: stepUpId } });
    if (!record) return undefined;
    return Object.freeze({
      stepUpId: record.id,
      subjectId: record.subjectId,
      actorId: record.actorId,
      action: record.action,
      status: record.status,
      ...(record.provider ? { provider: record.provider } : {}),
      createdAt: record.createdAt.toISOString(),
      ...(record.expiresAt ? { expiresAt: record.expiresAt.toISOString() } : {}),
      ...(record.consumedAt ? { consumedAt: record.consumedAt.toISOString() } : {}),
    });
  },
  async getOrganizationVerification(verificationId: string): Promise<OrganizationVerification | undefined> {
    const record = await getDatabaseClient().organizationVerificationRecord.findUnique({ where: { id: verificationId } });
    if (!record) return undefined;
    return Object.freeze({
      verificationId: record.id,
      organizationId: record.organizationId,
      status: record.status,
      verifierSubjectId: record.verifierSubjectId,
      ...(record.evidenceReference ? { evidenceReference: record.evidenceReference } : {}),
      ...(record.provider ? { provider: record.provider } : {}),
      ...(record.verifiedAt ? { verifiedAt: record.verifiedAt.toISOString() } : {}),
      ...(record.expiresAt ? { expiresAt: record.expiresAt.toISOString() } : {}),
      createdAt: record.createdAt.toISOString(),
    });
  },
  async getSensitiveChange(changeId: string): Promise<PendingSensitiveChange | undefined> {
    const record = await getDatabaseClient().pendingSensitiveChange.findUnique({ where: { id: changeId } });
    if (!record) return undefined;
    return Object.freeze({
      changeId: record.id,
      subjectId: record.subjectId,
      requesterId: record.requesterId,
      action: record.action,
      changeReference: record.changeReference,
      status: record.status,
      notificationStatus: record.notificationStatus,
      ...(record.notificationId ? { notificationId: record.notificationId } : {}),
      ...(record.approverId ? { approverId: record.approverId } : {}),
      createdAt: record.createdAt.toISOString(),
      ...(record.approvedAt ? { approvedAt: record.approvedAt.toISOString() } : {}),
      ...(record.appliedAt ? { appliedAt: record.appliedAt.toISOString() } : {}),
    });
  },
  async transitionSensitiveChange(
    input: Parameters<SecurityVaultRecordStore['transitionSensitiveChange']>[0],
  ): Promise<PendingSensitiveChange | undefined> {
    const database = getDatabaseClient();
    const result = await database.pendingSensitiveChange.updateMany({
      where: { id: input.changeId, status: input.expectedStatus },
      data: {
        status: input.status,
        ...(input.approverId ? { approverId: input.approverId } : {}),
        ...(input.approvedAt ? { approvedAt: new Date(input.approvedAt) } : {}),
        ...(input.appliedAt ? { appliedAt: new Date(input.appliedAt) } : {}),
      },
    });
    if (result.count !== 1) return undefined;
    return securityVaultRecordStore.getSensitiveChange(input.changeId);
  },
  async consumeStepUp(input: Parameters<SecurityVaultRecordStore['consumeStepUp']>[0]): Promise<StepUpChallenge | undefined> {
    const database = getDatabaseClient();
    const result = await database.vaultStepUpChallenge.updateMany({
      where: {
        id: input.stepUpId,
        actorId: input.actorId,
        subjectId: input.subjectId,
        action: input.action,
        status: 'verified',
        expiresAt: { gt: new Date(input.now) },
      },
      data: { status: 'consumed', consumedAt: new Date(input.now) },
    });
    if (result.count !== 1) return undefined;
    return securityVaultRecordStore.getStepUp(input.stepUpId);
  },
});

export function createPersistentSecurityVaultService(
  options: Omit<SecurityVaultOptions, 'recordAudit' | 'store'>,
): SecurityVaultService {
  return new SecurityVaultService({
    ...options,
    recordAudit: recordSecurityVaultAudit,
    store: securityVaultRecordStore,
  });
}

import { createDatabaseClient } from '@bidhaalink/database';
import {
  DataGovernanceService,
  type DataGovernanceOptions,
  type DataRetentionPolicy,
  type DataRightsRequest,
} from '../../../../../packages/shared-kernel/src/data-governance/index.ts';

type DatabaseClient = ReturnType<typeof createDatabaseClient>;
type DataGovernanceGlobal = typeof globalThis & { bidhaaLinkDataGovernanceDatabase?: DatabaseClient };
const runtime = globalThis as DataGovernanceGlobal;

export class DataGovernanceRepositoryUnavailableError extends Error {
  constructor() {
    super('Configure DATABASE_URL before using persistent data-governance records');
    this.name = 'DataGovernanceRepositoryUnavailableError';
  }
}

function getDatabaseClient(): DatabaseClient {
  if (!process.env.DATABASE_URL) throw new DataGovernanceRepositoryUnavailableError();
  runtime.bidhaaLinkDataGovernanceDatabase ??= createDatabaseClient();
  return runtime.bidhaaLinkDataGovernanceDatabase;
}

export async function saveDataRetentionPolicy(policy: DataRetentionPolicy): Promise<void> {
  await getDatabaseClient().dataRetentionPolicyRecord.create({
    data: {
      id: policy.policyId,
      category: policy.category,
      classification: policy.classification,
      retentionDays: policy.retentionDays,
      policyVersion: policy.policyVersion,
      retentionBasis: policy.retentionBasis,
      approvalReference: policy.approvalReference,
      configuredBy: policy.configuredBy,
      action: policy.action,
      configuredAt: new Date(policy.configuredAt),
    },
  });
}

export async function saveDataRightsRequest(request: DataRightsRequest): Promise<void> {
  await getDatabaseClient().dataRightsRequestRecord.create({
    data: {
      id: request.requestId,
      subjectId: request.subjectId,
      requesterId: request.requesterId,
      requestType: request.requestType,
      status: request.status,
      createdAt: new Date(request.createdAt),
    },
  });
}

export function createPersistentDataGovernanceService(
  options: Omit<DataGovernanceOptions, 'saveRetentionPolicy' | 'saveDataRightsRequest'>,
): DataGovernanceService {
  return new DataGovernanceService({
    ...options,
    saveRetentionPolicy: saveDataRetentionPolicy,
    saveDataRightsRequest,
  });
}

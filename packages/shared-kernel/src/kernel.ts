export type KernelCapabilityOwner = 'shared-kernel';

export type KernelCapabilityStatus = 'reserved' | 'implementation-started' | 'implemented';

export interface KernelCapability {
  readonly name: string;
  readonly owner: KernelCapabilityOwner;
  readonly purpose: string;
  readonly boundary: string;
  readonly status: KernelCapabilityStatus;
}

const KERNEL_CAPABILITIES: readonly KernelCapability[] = Object.freeze([
  {
    name: 'identity',
    owner: 'shared-kernel',
    purpose: 'One platform identity and secure account subject across permitted experiences.',
    boundary: 'Authentication is shared; sector eligibility and protected records remain domain-owned.',
    status: 'implementation-started',
  },
  {
    name: 'consent',
    owner: 'shared-kernel',
    purpose: 'Purpose-bound consent capture and revocation.',
    boundary: 'Consent records do not replace a domain legal basis or domain policy.',
    status: 'implemented',
  },
  {
    name: 'wallet',
    owner: 'shared-kernel',
    purpose: 'Provider adapter contracts, payment state and reconciliation patterns.',
    boundary: 'No custody or cross-domain commingling without approval and an authorized provider.',
    status: 'reserved',
  },
  {
    name: 'inbox',
    owner: 'shared-kernel',
    purpose: 'One platform message experience with shared authorization hooks.',
    boundary: 'Domain-sensitive content remains behind domain authorization and retention rules.',
    status: 'reserved',
  },
  {
    name: 'notifications',
    owner: 'shared-kernel',
    purpose: 'User preferences, templates and delivery status across channels.',
    boundary: 'Domains select lawful triggers; marketing consent is not implied.',
    status: 'reserved',
  },
  {
    name: 'calendar',
    owner: 'shared-kernel',
    purpose: 'Shared events, reminders and time-zone contracts.',
    boundary: 'Protected schedules and domain-specific event rules remain domain-owned.',
    status: 'reserved',
  },
  {
    name: 'search',
    owner: 'shared-kernel',
    purpose: 'Shared discovery and public aggregation contracts.',
    boundary: 'Only approved public fields are indexed and sensitive records are excluded.',
    status: 'reserved',
  },
  {
    name: 'location',
    owner: 'shared-kernel',
    purpose: 'Permission-aware location and geographic hierarchy contracts.',
    boundary: 'Precise location is not public by default.',
    status: 'reserved',
  },
  {
    name: 'media',
    owner: 'shared-kernel',
    purpose: 'Upload authorization, validation and accessible delivery contracts.',
    boundary: 'Private or sensitive media does not become public through shared defaults.',
    status: 'reserved',
  },
  {
    name: 'ai',
    owner: 'shared-kernel',
    purpose: 'Provider abstraction, source-grounded retrieval and disclosure hooks.',
    boundary: 'No autonomous high-stakes decision or unsupported professional advice.',
    status: 'reserved',
  },
]);

export function listKernelCapabilities(): readonly KernelCapability[] {
  return KERNEL_CAPABILITIES;
}

export function getKernelCapability(name: string): KernelCapability | undefined {
  return KERNEL_CAPABILITIES.find((capability) => capability.name === name);
}

export function isKernelOwnedCapability(name: string): boolean {
  return getKernelCapability(name)?.owner === 'shared-kernel';
}

export type KernelIntegrationStatus = 'shared-service' | 'adapter-contract' | 'provider-unconfigured' | 'not-applicable';

export interface KernelIntegrationPoint {
  readonly sourceModule: string;
  readonly targetCapability: string;
  readonly status: KernelIntegrationStatus;
  readonly boundary: string;
}

const KERNEL_INTEGRATION_POINTS: readonly KernelIntegrationPoint[] = Object.freeze([
  Object.freeze({
    sourceModule: 'data-governance',
    targetCapability: 'consent',
    status: 'shared-service',
    boundary: 'Reuses ConsentStore; personal and higher-classified access requires exact recipient, purpose, category and channel consent.',
  }),
  Object.freeze({
    sourceModule: 'data-governance',
    targetCapability: 'audit',
    status: 'shared-service',
    boundary: 'Appends decisions to SharedImmutableAuditLog and configures archive-only retention.',
  }),
  Object.freeze({
    sourceModule: 'security-vault',
    targetCapability: 'identity',
    status: 'adapter-contract',
    boundary: 'Requires trusted authorization injection; no demo role or caller-supplied role grants verification rights.',
  }),
  Object.freeze({
    sourceModule: 'security-vault',
    targetCapability: 'audit',
    status: 'shared-service',
    boundary: 'Reuses immutable Kernel audit and the existing AuditLog persistence model.',
  }),
  Object.freeze({
    sourceModule: 'security-vault',
    targetCapability: 'notifications',
    status: 'adapter-contract',
    boundary: 'Old-contact alerts reuse NotificationStore; channel delivery remains unconfigured.',
  }),
  Object.freeze({
    sourceModule: 'security-vault',
    targetCapability: 'step-up-provider',
    status: 'provider-unconfigured',
    boundary: 'Sensitive changes remain blocked until an MFA provider returns a verified, short-lived challenge.',
  }),
  Object.freeze({
    sourceModule: 'security-vault',
    targetCapability: 'organization-verification-provider',
    status: 'provider-unconfigured',
    boundary: 'Organizations are not marked verified without provider evidence and authorized review.',
  }),
  Object.freeze({
    sourceModule: 'plain-language',
    targetCapability: 'ai',
    status: 'adapter-contract',
    boundary: 'Explanation and translation require authorized provider adapters, exact-source citations and passing safety evaluation; original text remains authoritative.',
  }),
  Object.freeze({
    sourceModule: 'plain-language',
    targetCapability: 'audit-and-record-storage',
    status: 'adapter-contract',
    boundary: 'Requires injected audit and persistence adapters; no explanation is fabricated when they are absent.',
  }),
  Object.freeze({
    sourceModule: 'time-bank',
    targetCapability: 'payment-provider',
    status: 'provider-unconfigured',
    boundary: 'A paid entitlement or refund is not recorded as complete without authoritative provider confirmation.',
  }),
  Object.freeze({
    sourceModule: 'time-bank',
    targetCapability: 'audit',
    status: 'adapter-contract',
    boundary: 'Payment lifecycle events exist; centralized persistent audit wiring remains unconfigured.',
  }),
  Object.freeze({
    sourceModule: 'time-bank',
    targetCapability: 'expiry-scheduler',
    status: 'adapter-contract',
    boundary: 'An authorized expiry sweep is available; production scheduling and persistent worker wiring are not configured.',
  }),
  Object.freeze({
    sourceModule: 'time-bank',
    targetCapability: 'search',
    status: 'provider-unconfigured',
    boundary: 'Sponsored placements remain separately labelled; no paid-ranking or search insertion is enabled.',
  }),
  Object.freeze({
    sourceModule: 'time-bank',
    targetCapability: 'recommendations',
    status: 'provider-unconfigured',
    boundary: 'Organic recommendations are not altered without an approved sponsored-placement policy.',
  }),
  Object.freeze({
    sourceModule: 'time-bank',
    targetCapability: 'quotes',
    status: 'not-applicable',
    boundary: 'Visibility entitlement is not a quote, purchase order or payment settlement.',
  }),
  Object.freeze({
    sourceModule: 'security-vault',
    targetCapability: 'inbox',
    status: 'not-applicable',
    boundary: 'Verification and step-up state do not create or expose message content.',
  }),
  Object.freeze({
    sourceModule: 'data-governance',
    targetCapability: 'favourites',
    status: 'not-applicable',
    boundary: 'Data rights and consent checks do not change saved-item membership.',
  }),
  Object.freeze({
    sourceModule: 'data-governance',
    targetCapability: 'data-rights-providers',
    status: 'provider-unconfigured',
    boundary: 'Export and deletion requests are recorded as unconfigured; no data is exported or deleted.',
  }),
  Object.freeze({
    sourceModule: 'security-vault',
    targetCapability: 'location',
    status: 'not-applicable',
    boundary: 'Organization verification does not publish private or precise location data.',
  }),
  Object.freeze({
    sourceModule: 'security-vault',
    targetCapability: 'verified-handoffs',
    status: 'not-applicable',
    boundary: 'Verification status alone does not authorize an external account handoff.',
  }),
]);

export function listKernelIntegrationPoints(): readonly KernelIntegrationPoint[] {
  return KERNEL_INTEGRATION_POINTS;
}

export interface KernelBuildSequenceItem {
  readonly promptNumber: number;
  readonly capability: 'quote-engine' | 'audit-log' | 'recommendation-engine' | 'favourites' | 'handoffs' | 'aggregation' | 'category-registry';
}

const KERNEL_BUILD_SEQUENCE_16_TO_22: readonly KernelBuildSequenceItem[] = Object.freeze([
  Object.freeze({ promptNumber: 16, capability: 'quote-engine' }),
  Object.freeze({ promptNumber: 17, capability: 'audit-log' }),
  Object.freeze({ promptNumber: 18, capability: 'recommendation-engine' }),
  Object.freeze({ promptNumber: 19, capability: 'favourites' }),
  Object.freeze({ promptNumber: 20, capability: 'handoffs' }),
  Object.freeze({ promptNumber: 21, capability: 'aggregation' }),
  Object.freeze({ promptNumber: 22, capability: 'category-registry' }),
]);

export function listKernelBuildSequence16To22(): readonly KernelBuildSequenceItem[] {
  return KERNEL_BUILD_SEQUENCE_16_TO_22;
}

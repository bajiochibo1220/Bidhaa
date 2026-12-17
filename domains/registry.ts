export type DomainKind = 'specialized' | 'shared-admin' | 'regulated' | 'cross-cutting';

export type DomainDefinition = {
  readonly id: string;
  readonly kind: DomainKind;
};

export const DOMAIN_REGISTRY: readonly DomainDefinition[] = [
  { id: 'social-feed', kind: 'specialized' },
  { id: 'health', kind: 'specialized' },
  { id: 'education-training', kind: 'specialized' },
  { id: 'agriculture', kind: 'specialized' },
  { id: 'real-estate', kind: 'specialized' },
  { id: 'hospitality', kind: 'specialized' },
  { id: 'travel-leisure', kind: 'specialized' },
  { id: 'events-entertainment', kind: 'specialized' },
  { id: 'fintech-financial-services', kind: 'regulated' },
  { id: 'automotive-transport', kind: 'specialized' },
  { id: 'retail', kind: 'shared-admin' },
  { id: 'service', kind: 'shared-admin' },
  { id: 'betting-gaming', kind: 'regulated' },
  { id: 'government-accountability', kind: 'regulated' },
  { id: 'shared-kernel', kind: 'cross-cutting' },
  { id: 'trust-safety-privacy', kind: 'cross-cutting' },
  { id: 'security', kind: 'cross-cutting' },
  { id: 'integration-launch', kind: 'cross-cutting' },
  { id: 'web-mobile', kind: 'cross-cutting' },
  { id: 'observability', kind: 'cross-cutting' },
];

export function getDomainDefinition(id: string): DomainDefinition | undefined {
  return DOMAIN_REGISTRY.find((domain) => domain.id === id);
}

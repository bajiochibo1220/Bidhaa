export type DomainName =
  | 'social'
  | 'health'
  | 'education'
  | 'agriculture'
  | 'real-estate'
  | 'hospitality'
  | 'travel'
  | 'events'
  | 'fintech'
  | 'automotive'
  | 'retail'
  | 'service'
  | 'betting'
  | 'government';

export interface DomainPluginContract {
  readonly name: DomainName;
  readonly version: string;
  readonly owns: readonly string[];
}

const DOMAIN_NAME_PATTERN = /^[a-z][a-z0-9-]*$/;

export function validateDomainName(name: string): asserts name is DomainName {
  if (!DOMAIN_NAME_PATTERN.test(name)) {
    throw new TypeError(`Invalid domain name: ${name}`);
  }
}

export function registerDomainPlugin(contract: DomainPluginContract): Readonly<DomainPluginContract> {
  validateDomainName(contract.name);

  if (!/^\d+\.\d+\.\d+$/.test(contract.version)) {
    throw new TypeError(`Invalid domain contract version: ${contract.version}`);
  }

  if (contract.owns.length === 0) {
    throw new TypeError(`Domain ${contract.name} must declare its owned resources`);
  }

  return Object.freeze({
    name: contract.name,
    version: contract.version,
    owns: Object.freeze([...contract.owns]),
  });
}

export function namespacedRoute(domain: DomainName, path: string): string {
  validateDomainName(domain);
  const normalizedPath = path.replace(/^\/+|\/+$/g, '');
  if (!normalizedPath) {
    return `/${domain}`;
  }
  return `/${domain}/${normalizedPath}`;
}

export function namespacedApiRoute(domain: DomainName, path: string): string {
  return `/api${namespacedRoute(domain, path)}`;
}

export function namespacedTable(domain: DomainName, resource: string): string {
  validateDomainName(domain);
  if (!DOMAIN_NAME_PATTERN.test(resource)) {
    throw new TypeError(`Invalid resource name: ${resource}`);
  }
  return `${domain.replaceAll('-', '_')}_${resource.replaceAll('-', '_')}`;
}

export function namespacedEvent(domain: DomainName, eventName: string): string {
  validateDomainName(domain);
  if (!/^[a-z][a-z0-9]*(?:\.[a-z][a-z0-9]*)*$/.test(eventName)) {
    throw new TypeError(`Invalid event name: ${eventName}`);
  }
  return `${domain}.${eventName}`;
}

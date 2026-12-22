export const customerLocationFields = [
  { key: 'continent', label: 'Continent', placeholder: 'Africa' },
  { key: 'region', label: 'Geographic region', placeholder: 'East Africa' },
  { key: 'country', label: 'Country', placeholder: 'Kenya' },
  { key: 'countryRegion', label: 'Country region, state or province', placeholder: 'Nyanza' },
  { key: 'county', label: 'County or district', placeholder: 'Kisumu' },
  { key: 'subCounty', label: 'Sub-county or local area', placeholder: 'Kisumu Central' },
  { key: 'ward', label: 'Ward or neighbourhood', placeholder: 'Market Milimani' },
] as const;

export type CustomerLocationField = typeof customerLocationFields[number]['key'];
export type CustomerLocation = Record<CustomerLocationField, string>;
export type CustomerLocationResult =
  | { readonly ok: true; readonly location: CustomerLocation | null }
  | { readonly ok: false; readonly error: string };

export function emptyCustomerLocation(): CustomerLocation {
  return Object.fromEntries(customerLocationFields.map(({ key }) => [key, ''])) as CustomerLocation;
}

export function parseCustomerLocation(value: unknown): CustomerLocationResult {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return { ok: false, error: 'Enter a valid location.' };
  }

  const input = value as Record<string, unknown>;
  const location = emptyCustomerLocation();
  for (const { key, label } of customerLocationFields) {
    const entry = input[key];
    if (entry === undefined || entry === null || entry === '') continue;
    if (typeof entry !== 'string') return { ok: false, error: `Enter a valid ${label.toLowerCase()}.` };
    const normalized = entry.trim();
    if (normalized.length > 100) return { ok: false, error: `${label} must be 100 characters or fewer.` };
    location[key] = normalized;
  }

  const parents: readonly [CustomerLocationField, CustomerLocationField][] = [
    ['region', 'continent'],
    ['country', 'continent'],
    ['countryRegion', 'country'],
    ['county', 'countryRegion'],
    ['subCounty', 'county'],
    ['ward', 'subCounty'],
  ];
  for (const [child, parent] of parents) {
    if (location[child] && !location[parent]) {
      const parentLabel = customerLocationFields.find((field) => field.key === parent)?.label ?? 'parent location';
      const childLabel = customerLocationFields.find((field) => field.key === child)?.label ?? 'location';
      return { ok: false, error: `Add ${parentLabel.toLowerCase()} before ${childLabel.toLowerCase()}.` };
    }
  }

  return {
    ok: true,
    location: Object.values(location).some(Boolean) ? location : null,
  };
}

export function formatCustomerLocation(location: Partial<Record<CustomerLocationField, string | null>> | null | undefined): string {
  if (!location) return '';
  return customerLocationFields.map(({ key }) => location[key]?.trim()).filter(Boolean).join(', ');
}

export function publicCustomerLocation(location: Partial<Record<CustomerLocationField, string | null>> | null | undefined, showLocation: boolean): string | null {
  if (!showLocation) return null;
  return formatCustomerLocation(location) || null;
}

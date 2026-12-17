export type ProfileVisibility = 'private' | 'connections' | 'public';
export type LocationSharingPreference = 'off' | 'approximate' | 'precise';
export type SensitiveContentPreference = 'hide' | 'warn' | 'show';

export interface SafetyPrivacyPreferences {
  readonly profileVisibility: ProfileVisibility;
  readonly locationSharing: LocationSharingPreference;
  readonly sensitiveContent: SensitiveContentPreference;
  readonly serviceNotifications: boolean;
  readonly marketingPromotions: boolean;
}

export const DEFAULT_SAFETY_PRIVACY_PREFERENCES: SafetyPrivacyPreferences = Object.freeze({
  profileVisibility: 'private',
  locationSharing: 'off',
  sensitiveContent: 'hide',
  serviceNotifications: true,
  marketingPromotions: false,
});

function isOneOf<T extends string>(value: unknown, options: readonly T[]): value is T {
  return typeof value === 'string' && options.some((option) => option === value);
}

function preferenceValue<T extends string>(value: unknown, options: readonly T[], fallback: T): T {
  if (value === undefined) return fallback;
  if (!isOneOf(value, options)) {
    throw new TypeError('Safety and privacy preference value is invalid');
  }
  return value;
}

export function parseSafetyPrivacyPreferences(value: unknown): SafetyPrivacyPreferences {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new TypeError('Safety and privacy preferences must be an object');
  }

  const input = value as Record<string, unknown>;
  const fields = [
    'profileVisibility',
    'locationSharing',
    'sensitiveContent',
    'serviceNotifications',
    'marketingPromotions',
  ];
  const unexpected = Object.keys(input).find((field) => !fields.includes(field));
  if (unexpected) throw new TypeError(`Unexpected safety and privacy preference: ${unexpected}`);
  for (const field of ['serviceNotifications', 'marketingPromotions'] as const) {
    if (input[field] !== undefined && typeof input[field] !== 'boolean') {
      throw new TypeError(`${field} preference must be a boolean`);
    }
  }

  return Object.freeze({
    profileVisibility: preferenceValue(input.profileVisibility, ['private', 'connections', 'public'], DEFAULT_SAFETY_PRIVACY_PREFERENCES.profileVisibility),
    locationSharing: preferenceValue(input.locationSharing, ['off', 'approximate', 'precise'], DEFAULT_SAFETY_PRIVACY_PREFERENCES.locationSharing),
    sensitiveContent: preferenceValue(input.sensitiveContent, ['hide', 'warn', 'show'], DEFAULT_SAFETY_PRIVACY_PREFERENCES.sensitiveContent),
    serviceNotifications: typeof input.serviceNotifications === 'boolean'
      ? input.serviceNotifications
      : DEFAULT_SAFETY_PRIVACY_PREFERENCES.serviceNotifications,
    marketingPromotions: typeof input.marketingPromotions === 'boolean'
      ? input.marketingPromotions
      : DEFAULT_SAFETY_PRIVACY_PREFERENCES.marketingPromotions,
  });
}

export type AdminCapability = 'specialized' | 'retail-admin' | 'service-admin' | 'both' | 'none';

export type CategoryAdminMapping = {
  readonly categoryId: string;
  readonly adminCapability: AdminCapability;
};

export const CATEGORY_ADMIN_MAPPINGS: readonly CategoryAdminMapping[] = [
  { categoryId: 'social-feed', adminCapability: 'specialized' },
  { categoryId: 'health', adminCapability: 'specialized' },
  { categoryId: 'education-training', adminCapability: 'specialized' },
  { categoryId: 'agriculture', adminCapability: 'specialized' },
  { categoryId: 'real-estate', adminCapability: 'specialized' },
  { categoryId: 'hospitality', adminCapability: 'specialized' },
  { categoryId: 'travel-leisure', adminCapability: 'specialized' },
  { categoryId: 'events-entertainment', adminCapability: 'specialized' },
  { categoryId: 'fintech-financial-services', adminCapability: 'specialized' },
  { categoryId: 'automotive-transport', adminCapability: 'both' },
  { categoryId: 'retail', adminCapability: 'retail-admin' },
  { categoryId: 'service', adminCapability: 'service-admin' },
  { categoryId: 'betting-gaming', adminCapability: 'specialized' },
  { categoryId: 'government-accountability', adminCapability: 'specialized' },
  { categoryId: 'shared-kernel', adminCapability: 'none' },
  { categoryId: 'trust-safety-privacy', adminCapability: 'none' },
  { categoryId: 'security', adminCapability: 'none' },
  { categoryId: 'integration-launch', adminCapability: 'none' },
  { categoryId: 'web-mobile', adminCapability: 'none' },
  { categoryId: 'observability', adminCapability: 'none' },
];

export function getCategoryAdminMapping(categoryId: string): CategoryAdminMapping | undefined {
  return CATEGORY_ADMIN_MAPPINGS.find((mapping) => mapping.categoryId === categoryId);
}

export interface RegistryCategory {
  readonly id: string;
  readonly name: string;
  readonly slug: string;
  readonly icon: string;
  readonly order: number;
  readonly hasSubTypes: boolean;
  readonly status: 'active' | 'inactive';
}

export const DEFAULT_CATEGORIES: readonly RegistryCategory[] = Object.freeze([
  { id: 'health', name: 'Health', slug: 'health', icon: 'heart-pulse', order: 1, hasSubTypes: false, status: 'active' },
  { id: 'education-training', name: 'Education & Training', slug: 'education-training', icon: 'graduation-cap', order: 2, hasSubTypes: true, status: 'active' },
  { id: 'agriculture', name: 'Agriculture & Farming', slug: 'agriculture', icon: 'wheat', order: 3, hasSubTypes: false, status: 'active' },
  { id: 'beauty-personal-care', name: 'Beauty & Personal Care', slug: 'beauty-personal-care', icon: 'sparkles', order: 4, hasSubTypes: false, status: 'active' },
  { id: 'hospitality', name: 'Hospitality & Accommodation', slug: 'hospitality', icon: 'bed-double', order: 5, hasSubTypes: false, status: 'active' },
  { id: 'travel-leisure', name: 'Travel & Leisure', slug: 'travel-leisure', icon: 'plane', order: 6, hasSubTypes: false, status: 'active' },
  { id: 'clothing-footwear', name: 'Clothing & Footwear', slug: 'clothing-footwear', icon: 'shirt', order: 7, hasSubTypes: false, status: 'active' },
  { id: 'food-dining', name: 'Food & Dining', slug: 'food-dining', icon: 'utensils', order: 8, hasSubTypes: false, status: 'active' },
  { id: 'real-estate', name: 'Real Estate & Property', slug: 'real-estate', icon: 'building', order: 9, hasSubTypes: false, status: 'active' },
  { id: 'furniture-home-decor', name: 'Furniture & Home Decor', slug: 'furniture-home-decor', icon: 'armchair', order: 10, hasSubTypes: false, status: 'active' },
  { id: 'home-appliances-kitchenware', name: 'Home Appliances & Kitchenware', slug: 'home-appliances-kitchenware', icon: 'blender', order: 11, hasSubTypes: false, status: 'active' },
  { id: 'home-improvement-services', name: 'Home Improvement & Services', slug: 'home-improvement-services', icon: 'hammer', order: 12, hasSubTypes: false, status: 'active' },
  { id: 'hardware-construction', name: 'Hardware & Construction', slug: 'hardware-construction', icon: 'construction', order: 13, hasSubTypes: false, status: 'active' },
  { id: 'technology-electronics', name: 'Technology & Electronics', slug: 'technology-electronics', icon: 'laptop', order: 14, hasSubTypes: false, status: 'active' },
  { id: 'sports-fitness', name: 'Sports & Fitness', slug: 'sports-fitness', icon: 'dumbbell', order: 15, hasSubTypes: false, status: 'active' },
  { id: 'professional-services', name: 'Professional Services', slug: 'professional-services', icon: 'briefcase-business', order: 16, hasSubTypes: false, status: 'active' },
  { id: 'events-entertainment', name: 'Events & Entertainment', slug: 'events-entertainment', icon: 'ticket', order: 17, hasSubTypes: false, status: 'active' },
  { id: 'fintech-financial-services', name: 'FinTech & Financial Services', slug: 'fintech-financial-services', icon: 'landmark', order: 18, hasSubTypes: true, status: 'active' },
  { id: 'automotive-transport', name: 'Automotive & Transport', slug: 'automotive-transport', icon: 'car-front', order: 19, hasSubTypes: false, status: 'active' },
  { id: 'media-marketing-creative', name: 'Media, Marketing & Creative', slug: 'media-marketing-creative', icon: 'megaphone', order: 20, hasSubTypes: false, status: 'active' },
]);

export interface RegistrySubType {
  readonly id: string;
  readonly categoryId: string;
  readonly name: string;
  readonly slug: string;
  readonly provisioningConfig: Readonly<Record<string, unknown>>;
  readonly status: 'active' | 'inactive';
}

const EDUCATION_SUBTYPES = Object.freeze([
  'Primary', 'Junior Secondary', 'Senior Secondary', 'TVET', 'Polytechnic', 'Vocational',
  'College', 'University', 'Postgraduate', 'Online/Bootcamp', 'Lifelong Learning',
  'Special Needs', 'International',
]);

const FINTECH_SUBTYPES = Object.freeze([
  'Bank', 'Microfinance', 'SACCO', 'Insurance', 'Investment', 'Money Transfer',
  'Payment Gateway', 'Digital Wallet', 'Lending', 'Forex', 'Stock Broker', 'Pension Fund',
]);

function toSlug(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export const DEFAULT_SUB_TYPES: readonly RegistrySubType[] = Object.freeze([
  ...EDUCATION_SUBTYPES.map((name) => {
    const slug = toSlug(name);
    return Object.freeze({
      id: `education-training:${slug}`,
      categoryId: 'education-training',
      name,
      slug,
      provisioningConfig: Object.freeze({}),
      status: 'active' as const,
    });
  }),
  ...FINTECH_SUBTYPES.map((name) => {
    const slug = toSlug(name);
    return Object.freeze({
      id: `fintech-financial-services:${slug}`,
      categoryId: 'fintech-financial-services',
      name,
      slug,
      provisioningConfig: Object.freeze({}),
      status: 'active' as const,
    });
  }),
]);

export interface RegistryRoleType {
  readonly id: string;
  readonly categoryId: string;
  readonly subTypeId?: string;
  readonly name: string;
  readonly slug: string;
  readonly dashboardLayoutId: string;
  readonly permissions: Readonly<Record<string, boolean>>;
  readonly defaultForms: readonly string[];
  readonly defaultTemplates: readonly string[];
  readonly defaultKpis: readonly string[];
  readonly isProtected: boolean;
  readonly status: 'active' | 'inactive';
}

function makeRoleType(category: RegistryCategory, name: string, subType?: RegistrySubType): RegistryRoleType {
  const roleSlug = toSlug(name);
  const slug = [category.slug, subType?.slug, roleSlug].filter(Boolean).join('-');
  const id = `role:${slug}`;
  return Object.freeze({
    id,
    categoryId: category.id,
    ...(subType ? { subTypeId: subType.id } : {}),
    name,
    slug,
    dashboardLayoutId: `dashboard:${slug}`,
    permissions: Object.freeze({ read: true, manage: name === 'Super Admin' }),
    defaultForms: Object.freeze(['profile']),
    defaultTemplates: Object.freeze(['welcome']),
    defaultKpis: Object.freeze(['activity']),
    isProtected: name === 'Super Admin',
    status: 'active',
  });
}

const HEALTH_ROLE_NAMES = Object.freeze([
  'Super Admin', 'Department Admin', 'Provider', 'Nurse', 'Staff', 'Receptionist',
  'Lab Technician', 'Pharmacist', 'Security',
]);

const EDUCATION_ROLE_NAMES = Object.freeze([
  'Super Admin', 'DVC', 'Dean', 'Chair', 'Programme Admin', 'Course Admin', 'Unit Admin',
  'HOD', 'Class Teacher', 'Form President', 'Sports Master', 'Club Patron', 'Religious Patron',
]);

export const DEFAULT_ROLE_TYPES: readonly RegistryRoleType[] = Object.freeze(
  DEFAULT_CATEGORIES.flatMap((category) => {
    if (category.slug === 'health') return HEALTH_ROLE_NAMES.map((name) => makeRoleType(category, name));
    if (category.slug === 'education-training') {
      return DEFAULT_SUB_TYPES
        .filter((subType) => subType.categoryId === category.id)
        .flatMap((subType) => [
          ...EDUCATION_ROLE_NAMES.map((name) => makeRoleType(category, name, subType)),
          ...(subType.slug === 'university'
            ? [makeRoleType(category, 'Student Leader', subType), makeRoleType(category, 'Student Admin', subType)]
            : []),
        ]);
    }
    if (category.slug === 'fintech-financial-services') {
      return DEFAULT_SUB_TYPES
        .filter((subType) => subType.categoryId === category.id)
        .flatMap((subType) => ['Super Admin', 'Category Admin', 'Provider Staff']
          .map((name) => makeRoleType(category, name, subType)));
    }
    return ['Super Admin', 'Category Admin', 'Staff'].map((name) => makeRoleType(category, name));
  }),
);

export interface ProvisionedSubAdmin {
  readonly id: string;
  readonly parentAdminId: string;
  readonly roleTypeId: string;
  readonly roleTypeSlug: string;
  readonly name: string;
  readonly scope: string;
  readonly dashboardLayoutId: string;
  readonly permissions: Readonly<Record<string, boolean>>;
  readonly defaultForms: readonly string[];
  readonly defaultTemplates: readonly string[];
  readonly defaultKpis: readonly string[];
  readonly status: 'active' | 'revoked';
}

export type RegistryEventType =
  | 'registry.category.registered'
  | 'registry.business.provisioned'
  | 'registry.sub_admin.created'
  | 'registry.sub_admin.revoked';

export interface RegistryEvent {
  readonly event: RegistryEventType;
  readonly subjectId: string;
  readonly occurredAt: string;
}

export const DEFAULT_PROTECTED_AREAS: readonly string[] = Object.freeze([
  'Finance',
  'Payroll',
  'Legal',
  'Cyber Security',
  'HR Disciplinaries',
  'Salary Reviews',
  'Strategic Plans',
  'Board Confidential',
]);

export type DomainCategory =
  | 'social-feed' | 'health' | 'education-training' | 'agriculture' | 'real-estate'
  | 'hospitality' | 'travel-leisure' | 'events-entertainment' | 'fintech-financial-services'
  | 'automotive-transport' | 'retail' | 'service' | 'betting-gaming'
  | 'government-accountability' | 'shared-kernel' | 'trust-safety-privacy'
  | 'security' | 'integration-launch' | 'web-mobile' | 'observability';

export interface CategoryRegistration {
  readonly category: DomainCategory;
  readonly subTypes: readonly string[];
  readonly adminRole: string;
  readonly provisioningConfig: readonly string[];
}

export interface ProvisionBusinessInput {
  readonly actorRole: string;
  readonly ownerId: string;
  readonly businessId: string;
  readonly name: string;
  readonly category: DomainCategory;
  readonly subType?: string;
}

export interface ProvisionedBusinessRecord {
  readonly businessId: string;
  readonly ownerId: string;
  readonly name: string;
  readonly category: DomainCategory;
  readonly subType?: string;
}

export interface ProvisionedAdminRecord {
  readonly role: string;
  readonly components: readonly string[];
}

export interface CategoryProvisioningAudit {
  readonly logId: string;
  readonly actorRole: 'super-admin';
  readonly action: 'category.business.provisioned';
  readonly businessId: string;
  readonly category: DomainCategory;
  readonly occurredAt: string;
}

export interface CategoryProvisioningResult {
  readonly business: ProvisionedBusinessRecord;
  readonly superAdminRole: 'super-admin';
  readonly admin: ProvisionedAdminRecord;
  readonly defaults: readonly ['forms', 'templates', 'KPIs'];
  readonly cascadeEnabled: true;
  readonly studentAdminAllowed: boolean;
  readonly financePrivacy: 'super-admin-only';
  readonly audit: CategoryProvisioningAudit;
}

export function validateSubTypeSelection(category: DomainCategory, subType?: string): true {
  const supportsSubTypes = category === 'education-training' || category === 'fintech-financial-services';
  if (!supportsSubTypes) {
    if (subType !== undefined) throw new TypeError('Sub-type selection is only allowed for Education or FinTech');
    return true;
  }
  if (!subType?.trim()) throw new TypeError('Sub-type is required for Education or FinTech');
  return true;
}

export function validateFinanceAccess(role: string): true {
  if (role !== 'super-admin') throw new TypeError('Finance access is never delegated outside Super Admin');
  return true;
}

export function validateStudentAdmin(category: DomainCategory, subType?: string): boolean {
  if (category !== 'education-training') return false;
  return subType?.trim().toLowerCase() === 'university';
}

export function validateStudentAdminRole(institutionLevel: string, roleType: string): boolean {
  const level = toSlug(institutionLevel);
  const isHigherLearning = ['university', 'polytechnic', 'college', 'postgraduate'].includes(level);
  return isHigherLearning && /\bstudent[\s_-]*admin\b/i.test(roleType);
}

export class CategoryRegistry {
  private readonly categories = new Map<DomainCategory, CategoryRegistration>();
  private readonly provisions = new Map<string, CategoryProvisioningResult>();
  private readonly roleTypes = new Map<string, RegistryRoleType>(
    DEFAULT_ROLE_TYPES.map((roleType) => [roleType.slug, roleType]),
  );
  private readonly subAdmins = new Map<string, ProvisionedSubAdmin>();
  private readonly events: RegistryEvent[] = [];

  register(registration: CategoryRegistration): CategoryRegistration {
    if (!registration.category.trim()) throw new TypeError('Category is required');
    if (!registration.adminRole.trim()) throw new TypeError('Category admin role is required');
    const saved = Object.freeze({
      ...registration,
      subTypes: Object.freeze([...registration.subTypes]),
      provisioningConfig: Object.freeze([...registration.provisioningConfig]),
    });
    this.categories.set(saved.category, saved);
    this.events.push(Object.freeze({
      event: 'registry.category.registered',
      subjectId: saved.category,
      occurredAt: new Date().toISOString(),
    }));
    return saved;
  }

  resolve(category: DomainCategory): CategoryRegistration | undefined {
    return this.categories.get(category);
  }

  resolveSubType(category: DomainCategory, subType: string): CategoryRegistration | undefined {
    const registration = this.categories.get(category);
    if (!registration) return undefined;
    return registration.subTypes.includes(subType) ? registration : undefined;
  }

  registerRoleType(roleType: RegistryRoleType): RegistryRoleType {
    if (!roleType.id.trim() || !roleType.name.trim() || !roleType.slug.trim() || !roleType.dashboardLayoutId.trim()) {
      throw new TypeError('Role type id, name, slug and dashboard layout are required');
    }
    if (isFinanceProtectedRoleType(roleType.name) || isFinanceProtectedRoleType(roleType.slug)) {
      throw new TypeError('Finance role types are protected and cannot be created');
    }
    const categoryExists = DEFAULT_CATEGORIES.some((category) => category.id === roleType.categoryId);
    if (!categoryExists) throw new TypeError(`Unknown role type category: ${roleType.categoryId}`);
    if (roleType.subTypeId && !DEFAULT_SUB_TYPES.some(
      (subType) => subType.id === roleType.subTypeId && subType.categoryId === roleType.categoryId,
    )) {
      throw new TypeError('Role type sub-type must belong to its category');
    }
    if (this.roleTypes.has(roleType.slug)) throw new TypeError(`Role type already exists: ${roleType.slug}`);
    const saved = Object.freeze({
      ...roleType,
      permissions: Object.freeze({ ...roleType.permissions }),
      defaultForms: Object.freeze([...roleType.defaultForms]),
      defaultTemplates: Object.freeze([...roleType.defaultTemplates]),
      defaultKpis: Object.freeze([...roleType.defaultKpis]),
    });
    this.roleTypes.set(saved.slug, saved);
    return saved;
  }

  createSubAdmin(
    parentAdminId: string,
    roleTypeSlug: string,
    input: { readonly name: string; readonly scope: string; readonly institutionLevel?: string },
  ): ProvisionedSubAdmin {
    if (!parentAdminId.trim() || !input.name.trim() || !input.scope.trim()) {
      throw new TypeError('Parent admin, sub-admin name and scope are required');
    }
    if (/\bstudent[\s_-]*admin\b/i.test(roleTypeSlug) &&
      !validateStudentAdminRole(input.institutionLevel ?? '', roleTypeSlug)) {
      throw new TypeError('Student Admin is allowed only at higher-learning institutions');
    }
    if (isFinanceProtectedRoleType(roleTypeSlug)) {
      throw new TypeError('Finance role types are protected and cannot be created');
    }
    const roleType = this.roleTypes.get(roleTypeSlug);
    if (!roleType || roleType.status !== 'active') throw new TypeError(`Active role type not found: ${roleTypeSlug}`);
    if (roleType.isProtected) throw new TypeError('Protected role types cannot be delegated');
    const created = Object.freeze({
      id: crypto.randomUUID(),
      parentAdminId,
      roleTypeId: roleType.id,
      roleTypeSlug: roleType.slug,
      name: input.name.trim(),
      scope: input.scope.trim(),
      dashboardLayoutId: roleType.dashboardLayoutId,
      permissions: Object.freeze({ ...roleType.permissions }),
      defaultForms: Object.freeze([...roleType.defaultForms]),
      defaultTemplates: Object.freeze([...roleType.defaultTemplates]),
      defaultKpis: Object.freeze([...roleType.defaultKpis]),
      status: 'active' as const,
    });
    this.subAdmins.set(created.id, created);
    this.events.push(Object.freeze({
      event: 'registry.sub_admin.created',
      subjectId: created.id,
      occurredAt: new Date().toISOString(),
    }));
    return created;
  }

  getSubAdmin(subAdminId: string, requesterParentAdminId: string): ProvisionedSubAdmin | undefined {
    const subAdmin = this.subAdmins.get(subAdminId);
    return subAdmin?.parentAdminId === requesterParentAdminId ? subAdmin : undefined;
  }

  revokeSubAdmin(subAdminId: string, requesterParentAdminId: string): boolean {
    const subAdmin = this.getSubAdmin(subAdminId, requesterParentAdminId);
    if (!subAdmin || subAdmin.status === 'revoked') return false;
    this.subAdmins.set(subAdminId, Object.freeze({ ...subAdmin, status: 'revoked' }));
    this.events.push(Object.freeze({
      event: 'registry.sub_admin.revoked',
      subjectId: subAdminId,
      occurredAt: new Date().toISOString(),
    }));
    return true;
  }

  listEvents(): readonly RegistryEvent[] {
    return Object.freeze(this.events.map((event) => Object.freeze({ ...event })));
  }

  provisionBusiness(input: ProvisionBusinessInput, now = new Date().toISOString(), logId = crypto.randomUUID()): CategoryProvisioningResult {
    if (input.actorRole !== 'super-admin') {
      throw new TypeError('Only authorized Super Admin may provision category businesses');
    }

    validateFinanceAccess(input.actorRole);
    validateSubTypeSelection(input.category, input.subType);

    if (!input.ownerId.trim() || !input.businessId.trim() || !input.name.trim()) {
      throw new TypeError('ownerId, businessId and name are required');
    }

    const registration = this.resolve(input.category);
    if (!registration) throw new TypeError(`Unknown category: ${input.category}`);

    if (input.subType !== undefined) {
      if (!this.resolveSubType(input.category, input.subType)) {
        throw new TypeError(`Invalid sub-type for ${input.category}: ${input.subType}`);
      }
    }

    const studentAdminAllowed = validateStudentAdmin(input.category, input.subType);
    const business = Object.freeze({
      businessId: input.businessId,
      ownerId: input.ownerId,
      name: input.name,
      category: input.category,
      ...(input.subType !== undefined ? { subType: input.subType } : {}),
    });
    const result = Object.freeze({
      business,
      superAdminRole: 'super-admin' as const,
      admin: Object.freeze({
        role: registration.adminRole,
        components: Object.freeze([...registration.provisioningConfig]),
      }),
      defaults: Object.freeze(['forms', 'templates', 'KPIs'] as const),
      cascadeEnabled: true as const,
      studentAdminAllowed,
      financePrivacy: 'super-admin-only' as const,
      audit: Object.freeze({
        logId,
        actorRole: 'super-admin' as const,
        action: 'category.business.provisioned' as const,
        businessId: input.businessId,
        category: input.category,
        occurredAt: now,
      }),
    });

    this.provisions.set(input.businessId, result);
    this.events.push(Object.freeze({
      event: 'registry.business.provisioned',
      subjectId: input.businessId,
      occurredAt: now,
    }));
    return result;
  }

  getProvision(businessId: string, requesterRole: string, requesterOwnerId: string): CategoryProvisioningResult | undefined {
    const provision = this.provisions.get(businessId);
    if (!provision) return undefined;
    validateFinanceAccess(requesterRole);
    if (provision.business.ownerId !== requesterOwnerId && requesterRole !== 'super-admin') return undefined;
    return provision;
  }
}

export function isFinanceProtectedRoleType(roleType: string): boolean {
  return /\b(finance|financial|payroll)\b/i.test(roleType.replace(/[_-]+/g, ' '));
}

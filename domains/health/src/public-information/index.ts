export type HealthOperatingModel = 'large-hospital' | 'small-clinic';

export interface HealthPublicBoundary {
  readonly publicProfile: true;
  readonly localPatientRecords: boolean;
  readonly handoffRequired: boolean;
}

export function validateHealthOperatingModel(model: string): model is HealthOperatingModel {
  if (model !== 'large-hospital' && model !== 'small-clinic') {
    throw new TypeError('Invalid health operating model');
  }
  return true;
}

export function createHealthPublicBoundary(model: HealthOperatingModel): HealthPublicBoundary {
  validateHealthOperatingModel(model);
  if (model === 'large-hospital') {
    return Object.freeze({
      publicProfile: true,
      localPatientRecords: false,
      handoffRequired: true,
    });
  }
  return Object.freeze({
    publicProfile: true,
    localPatientRecords: true,
    handoffRequired: false,
  });
}

export function isSafeHealthHandoff(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' &&
      parsed.username === '' &&
      parsed.password === '' &&
      parsed.search === '';
  } catch {
    return false;
  }
}

export function getHealthTopLevelAdminRoles(): readonly string[] {
  return Object.freeze([
    'Department Admin',
    'Head of Providers',
    'Head of Staff',
    'Head of Insurance & Claims',
    'Head of Analytics',
    'Head of Partnerships',
    'Head of Referrals',
    'Head of Emergency Services',
    'Head of Location & Facilities',
    'Head of Media & Content',
    'Head of Jobs & Recruitment',
    'Head of Requirements & Business Links',
  ]);
}

export function validateHealthAdminAssignment(
  creatorRole: 'Super Admin' | 'Department Admin' | 'Provider Admin' | 'Nurse Admin',
  targetRole: string,
): true {
  if (targetRole === 'Finance Admin') {
    throw new TypeError('Finance Admin is forbidden; finance remains private to Super Admin');
  }
  if (creatorRole !== 'Super Admin') {
    throw new TypeError('Only Super Admin can create Health top-level admins');
  }
  if (!getHealthTopLevelAdminRoles().includes(targetRole)) {
    throw new TypeError('Unknown Health top-level admin role');
  }
  return true;
}

export function getHealthAdminLayout(
  role: 'Department Admin' | 'Provider Admin' | 'Nurse Admin' | 'Finance Admin' | string,
): 'department' | 'provider' | 'nurse' {
  if (role === 'Department Admin') return 'department';
  if (role === 'Provider Admin') return 'provider';
  if (role === 'Nurse Admin') return 'nurse';
  throw new TypeError('No admin layout exists for this role');
}

export function getHealthHandoffTypes(): readonly string[] {
  return Object.freeze([
    'Patient Portal',
    'Book Appointment',
    'Lab Results',
    'Telehealth',
    'Health Records',
    'Insurance Claims',
    'Prescription Refill',
  ]);
}

export function matchHealthNeed(query: string): readonly string[] {
  const normalized = query.trim().toLowerCase();
  if (normalized === 'chest pain') return Object.freeze(['Cardiologists', 'Emergency Rooms', 'Hospitals with catheterization labs']);
  if (normalized === 'diabetes') return Object.freeze(['Endocrinologists', 'Nutritionists', 'Ophthalmologists', 'Podiatrists', 'Nephrologists']);
  if (normalized === 'cancer') return Object.freeze(['Oncologists', 'Radiation services', 'Nutritionists', 'Counsellors', 'Support groups', 'Transport']);
  return Object.freeze([]);
}

export function getHealthAnchorRequirements(serviceName: string): readonly string[] {
  if (serviceName.trim().toLowerCase() !== 'coronary angiography') return Object.freeze([]);
  return Object.freeze([
    'Fasting',
    'Insurance pre-authorization',
    'Blood tests',
    'ECG',
    'Transport to facility',
    'Companion',
    'Comfortable clothing',
    'Medications after',
    'Rest at home',
    'Diet',
    'Follow-up',
    'Transport home',
    'Medical equipment',
    'Physiotherapy',
  ]);
}

export function getHealthCrossCategoryLinks(requirement: string): readonly string[] {
  const normalized = requirement.trim().toLowerCase();
  const links: Readonly<Record<string, readonly string[]>> = Object.freeze({
    'blood pressure monitor': Object.freeze(['Technology', 'Pharmacy']),
    medications: Object.freeze(['Pharmacy']),
    transport: Object.freeze(['Automotive']),
    'home care': Object.freeze(['Home Improvement']),
    insurance: Object.freeze(['FinTech']),
    'medical transport': Object.freeze(['Automotive', 'Health']),
    'accommodation near hospital': Object.freeze(['Hospitality']),
    'medical tourism': Object.freeze(['Travel']),
    wheelchair: Object.freeze(['Hardware', 'Technology']),
    'post-chemo wig': Object.freeze(['Beauty']),
    'herbal medicine': Object.freeze(['Agriculture', 'Alternative Medicine']),
  });
  return links[normalized] ?? Object.freeze([]);
}

export function getHealthFeedContentTypes(): readonly string[] {
  return Object.freeze([
    'HealthTip',
    'FacilityAnnouncement',
    'FreeServiceAnnouncement',
    'HealthWarning',
    'HealthCamp',
    'MedicalVideo',
    'ServicePromotion',
    'ProductPromotion',
  ]);
}

export function getHealthVision(): Readonly<{
  category: 'Health';
  mission: readonly string[];
  hmsBoundary: 'Platform visibility and handoff; providers retain HMS';
}> {
  return Object.freeze({
    category: 'Health',
    mission: Object.freeze([
      'Patients find care instantly',
      'Facilities get visibility',
      'Small clinics get operational tools',
      'All bridge to their own systems via handoffs',
    ]),
    hmsBoundary: 'Platform visibility and handoff; providers retain HMS',
  });
}

export function getHealthCategoryRegistration(): Readonly<{
  name: 'Health';
  slug: 'health';
  hasSubTypes: false;
  cascadeEnabled: true;
  financeAdminAllowed: false;
}> {
  return Object.freeze({
    name: 'Health',
    slug: 'health',
    hasSubTypes: false,
    cascadeEnabled: true,
    financeAdminAllowed: false,
  });
}

export function getHealthFeedRegistrations(): readonly {
  name: string;
  cardType: string;
  actions: readonly string[];
  badge?: string;
}[] {
  return Object.freeze([
    Object.freeze({ name: 'HealthTip', cardType: 'article', actions: Object.freeze(['read', 'talk']) }),
    Object.freeze({ name: 'FacilityAnnouncement', cardType: 'user_post', actions: Object.freeze(['like', 'comment', 'share', 'save', 'follow']) }),
    Object.freeze({ name: 'FreeServiceAnnouncement', cardType: 'service', actions: Object.freeze(['book', 'talk']), badge: 'FREE' }),
    Object.freeze({ name: 'HealthWarning', cardType: 'alert', actions: Object.freeze(['learn', 'book']) }),
    Object.freeze({ name: 'HealthCamp', cardType: 'event', actions: Object.freeze(['register', 'talk']) }),
    Object.freeze({ name: 'MedicalVideo', cardType: 'video', actions: Object.freeze(['like', 'comment', 'share', 'save', 'talk']) }),
    Object.freeze({ name: 'ServicePromotion', cardType: 'service', actions: Object.freeze(['book', 'talk']) }),
    Object.freeze({ name: 'ProductPromotion', cardType: 'product', actions: Object.freeze(['cart', 'talk']) }),
  ]);
}

export function getHealthSearchEntityTypes(): readonly string[] {
  return Object.freeze(['Facility', 'Department', 'Provider', 'Service', 'Technology', 'HealthCamp']);
}

export function getHealthSeedTargets(): Readonly<{
  countries: number;
  cities: number;
  facilities: number;
  departments: number;
  services: number;
  providers: number;
  requirements: number;
}> {
  return Object.freeze({
    countries: 3,
    cities: 5,
    facilities: 5,
    departments: 20,
    services: 50,
    providers: 100,
    requirements: 200,
  });
}

export function detectHealthEmergency(query: string): boolean {
  const normalized = query.trim().toLowerCase();
  return [
    'severe chest pain',
    'cannot breathe',
    'unconscious',
    'severe bleeding',
    'stroke',
    'poisoning',
  ].some((keyword) => normalized.includes(keyword));
}

export function validateHealthReview(input: {
  rating: number;
  text: string;
  verified: boolean;
}): true {
  if (!Number.isInteger(input.rating) || input.rating < 1 || input.rating > 5) {
    throw new TypeError('Health review rating must be from 1 to 5');
  }
  if (!input.text.trim()) throw new TypeError('Health review text is required');
  return true;
}

export function getHealthAdminScope(role: string): readonly string[] {
  if (role === 'Super Admin') {
    return Object.freeze(['Finance','Payroll','Legal','Cyber Security','HR Disciplinaries','Salary Reviews','Strategic Plans','Board Confidential']);
  }
  return Object.freeze(['Department','Providers','Appointments','Public Profile','Content','Referrals','Emergency']);
}

export function calculateHealthQuote(
  items: readonly { name: string; amount: number }[],
  insuranceCoverage = 0,
): Readonly<{ subtotal: number; insuranceCoverage: number; total: number }> {
  const subtotal = items.reduce((sum, item) => sum + item.amount, 0);
  const coverage = Math.min(Math.max(insuranceCoverage, 0), subtotal);
  return Object.freeze({
    subtotal,
    insuranceCoverage: coverage,
    total: Math.max(subtotal - coverage, 0),
  });
}

import { DEFAULT_CATEGORIES } from '../category-registry/index.ts';

export type BusinessCommerceMode = 'orders' | 'bookings' | 'enquiries' | 'applications' | 'orders_and_reservations' | 'bookings_and_quotes' | 'orders_and_quotes' | 'listings_and_bookings' | 'memberships_and_bookings' | 'quotes';
export interface BusinessCategoryConfig {
  readonly categoryId: string;
  readonly icon: string;
  readonly subTypes: readonly string[];
  readonly ownershipOptions: readonly string[];
  readonly extraRegistrationFields: readonly string[];
  readonly requiredDocuments: readonly string[];
  readonly requiresApproval: boolean;
  readonly commerceMode: BusinessCommerceMode;
  readonly publicProfileSections: readonly string[];
  readonly dashboardModules: readonly string[];
}

const commonModules = Object.freeze(['Overview', 'Profile', 'Posts', 'Inbox', 'Reviews', 'Followers', 'Staff and roles', 'Verification', 'Settings']);
const categoryDetails: Readonly<Record<string, Omit<BusinessCategoryConfig, 'categoryId' | 'icon' | 'dashboardModules'>>> = Object.freeze({
  health: { subTypes: ['Hospital', 'Clinic', 'Dispensary', 'Medical centre', 'Laboratory', 'Pharmacy', 'Dental', 'Optical', 'Other'], ownershipOptions: ['Public', 'Private', 'Faith-based/NGO'], extraRegistrationFields: ['Facility level', 'Emergency services', 'Open 24/7', 'Emergency phone', 'Ambulance available', 'Referral policy', 'Referral contact', 'Referral requirements', 'Accepted insurance', 'Payment methods', 'Facilities and access', 'Opening hours'], requiredDocuments: ['Facility licence', 'Regulator registration number'], requiresApproval: true, commerceMode: 'bookings', publicProfileSections: ['About', 'Departments', 'Doctors and staff', 'Services and prices', 'Appointments', 'Referrals', 'Insurance and payment', 'Emergency services', 'Facilities and equipment', 'Hours', 'Contact', 'Posts', 'Jobs', 'Reviews', 'Gallery'] },
  'education-training': { subTypes: ['Pre-primary', 'Primary', 'Secondary', 'University', 'Polytechnic/TVET', 'College', 'Short courses'], ownershipOptions: ['Public', 'Private', 'Faith-based/NGO'], extraRegistrationFields: ['Curriculum', 'Boarding or day', 'Fees range', 'Facilities'], requiredDocuments: ['Ministry of Education registration'], requiresApproval: true, commerceMode: 'applications', publicProfileSections: ['Programmes and courses', 'Admissions', 'Fees', 'Staff directory', 'Events and calendar', 'Notices', 'Gallery', 'Jobs'] },
  agriculture: { subTypes: ['Produce sellers', 'Inputs and seeds', 'Livestock and vets', 'Machinery', 'Cooperatives', 'Agro-processing', 'Training'], ownershipOptions: [], extraRegistrationFields: ['County', 'Service area'], requiredDocuments: [], requiresApproval: false, commerceMode: 'orders', publicProfileSections: ['Products and produce', 'Seasons and stock', 'Price list', 'Certifications'] },
  'beauty-personal-care': { subTypes: ['Salon', 'Barbershop', 'Spa and massage', 'Nails', 'Makeup', 'Cosmetics shop'], ownershipOptions: [], extraRegistrationFields: ['Opening hours'], requiredDocuments: [], requiresApproval: false, commerceMode: 'bookings', publicProfileSections: ['Services and prices', 'Stylists', 'Bookings', 'Gallery', 'Packages'] },
  hospitality: { subTypes: ['Hotel', 'Lodge', 'Apartment', 'Guesthouse', 'Venue'], ownershipOptions: [], extraRegistrationFields: ['Check-in details', 'Amenities'], requiredDocuments: [], requiresApproval: false, commerceMode: 'bookings', publicProfileSections: ['Rooms and rates', 'Availability calendar', 'Reservations', 'Amenities', 'Gallery'] },
  'travel-leisure': { subTypes: ['Tour operator', 'Travel agency', 'Safari', 'Park or attraction', 'Transport hire'], ownershipOptions: [], extraRegistrationFields: ['Operating regions'], requiredDocuments: [], requiresApproval: false, commerceMode: 'bookings_and_quotes', publicProfileSections: ['Packages', 'Itineraries', 'Departures calendar', 'Bookings', 'Quotes'] },
  'clothing-footwear': { subTypes: ['Boutique', 'Tailor', 'Shoes', 'Second-hand', 'Wholesale'], ownershipOptions: [], extraRegistrationFields: ['Delivery options'], requiredDocuments: [], requiresApproval: false, commerceMode: 'orders', publicProfileSections: ['Catalogue', 'Stock', 'Orders', 'Delivery', 'Promotions'] },
  'food-dining': { subTypes: ['Restaurant', 'Cafe', 'Fast food', 'Caterer', 'Bakery', 'Delivery'], ownershipOptions: [], extraRegistrationFields: ['Opening hours', 'Delivery areas'], requiredDocuments: [], requiresApproval: false, commerceMode: 'orders_and_reservations', publicProfileSections: ['Menu', 'Orders', 'Reservations', 'Delivery zones', 'Opening hours'] },
  'real-estate': { subTypes: ['Agent', 'Developer', 'Property manager', 'Land seller', 'Rentals'], ownershipOptions: [], extraRegistrationFields: ['County', 'Licence number'], requiredDocuments: ['Estate agency licence'], requiresApproval: false, commerceMode: 'enquiries', publicProfileSections: ['Listings', 'Viewings schedule', 'Leads', 'Agents'] },
  'furniture-home-decor': { subTypes: ['Showroom', 'Maker', 'Custom work'], ownershipOptions: [], extraRegistrationFields: ['Delivery options'], requiredDocuments: [], requiresApproval: false, commerceMode: 'orders_and_quotes', publicProfileSections: ['Catalogue', 'Custom orders', 'Delivery'] },
  'home-appliances-kitchenware': { subTypes: ['Shop', 'Brand', 'Repair'], ownershipOptions: [], extraRegistrationFields: ['Warranty terms'], requiredDocuments: [], requiresApproval: false, commerceMode: 'orders', publicProfileSections: ['Catalogue', 'Warranty', 'Service requests'] },
  'home-improvement-services': { subTypes: ['Plumber', 'Electrician', 'Painter', 'Cleaner', 'Mover', 'Pest control'], ownershipOptions: [], extraRegistrationFields: ['Service areas'], requiredDocuments: [], requiresApproval: false, commerceMode: 'bookings_and_quotes', publicProfileSections: ['Services', 'Quote requests', 'Job calendar', 'Service areas'] },
  'hardware-construction': { subTypes: ['Hardware shop', 'Contractor', 'Materials', 'Architect'], ownershipOptions: [], extraRegistrationFields: ['Delivery areas'], requiredDocuments: [], requiresApproval: false, commerceMode: 'orders_and_quotes', publicProfileSections: ['Catalogue', 'Quotes', 'Projects', 'Deliveries'] },
  'technology-electronics': { subTypes: ['Phone shop', 'Computers', 'Repairs', 'Software', 'Internet provider'], ownershipOptions: [], extraRegistrationFields: ['Warranty terms'], requiredDocuments: [], requiresApproval: false, commerceMode: 'orders', publicProfileSections: ['Catalogue', 'Repair tickets', 'Warranty'] },
  'sports-fitness': { subTypes: ['Gym', 'Club', 'Academy', 'Equipment', 'Trainer'], ownershipOptions: [], extraRegistrationFields: ['Opening hours'], requiredDocuments: [], requiresApproval: false, commerceMode: 'memberships_and_bookings', publicProfileSections: ['Memberships and prices', 'Class schedule', 'Trainers', 'Bookings'] },
  'professional-services': { subTypes: ['Lawyer', 'Accountant', 'Consultant', 'Surveyor', 'HR'], ownershipOptions: [], extraRegistrationFields: ['Practice areas', 'Licence number'], requiredDocuments: ['Professional licence'], requiresApproval: true, commerceMode: 'enquiries', publicProfileSections: ['Practice areas', 'Consultation bookings', 'Enquiries', 'Credentials and licence'] },
  'events-entertainment': { subTypes: ['Venue', 'Planner', 'DJ or MC', 'Photographer', 'Ticketed event'], ownershipOptions: [], extraRegistrationFields: ['Event capacity'], requiredDocuments: [], requiresApproval: false, commerceMode: 'bookings_and_quotes', publicProfileSections: ['Packages', 'Availability calendar', 'Quotes', 'Past events', 'Ticketing'] },
  'fintech-financial-services': { subTypes: ['Bank', 'SACCO', 'Microfinance', 'Insurance', 'Mobile money agent', 'Investment'], ownershipOptions: ['Public', 'Private', 'Cooperative'], extraRegistrationFields: ['Regulator', 'Licence number'], requiredDocuments: ['Regulator licence'], requiresApproval: true, commerceMode: 'enquiries', publicProfileSections: ['Products', 'Requirements', 'Branches', 'Regulator and licence', 'Leads', 'Compliance notices'] },
  'automotive-transport': { subTypes: ['Dealer', 'Garage', 'Spare parts', 'Car hire', 'Logistics', 'Driving school'], ownershipOptions: [], extraRegistrationFields: ['Service areas'], requiredDocuments: [], requiresApproval: false, commerceMode: 'listings_and_bookings', publicProfileSections: ['Vehicle listings', 'Garage bookings', 'Parts catalogue', 'Enquiries'] },
  'media-marketing-creative': { subTypes: ['Agency', 'Photographer', 'Designer', 'Printer', 'Studio'], ownershipOptions: [], extraRegistrationFields: ['Service areas'], requiredDocuments: [], requiresApproval: false, commerceMode: 'quotes', publicProfileSections: ['Portfolio', 'Packages', 'Quotes', 'Clients'] },
});

export const BUSINESS_CATEGORY_CONFIGS: readonly BusinessCategoryConfig[] = Object.freeze(DEFAULT_CATEGORIES.map((category) => {
  const details = categoryDetails[category.slug];
  if (!details) throw new Error(`Missing business configuration for ${category.slug}`);
  return Object.freeze({ categoryId: category.slug, icon: category.icon, ...details, dashboardModules: Object.freeze([...commonModules, ...details.publicProfileSections]) });
}));

export function getBusinessCategoryConfig(categoryId: string): BusinessCategoryConfig | undefined {
  return BUSINESS_CATEGORY_CONFIGS.find((config) => config.categoryId === categoryId);
}

export function parseBusinessCategoryConfig(categoryId: string, value: unknown): BusinessCategoryConfig | undefined {
  if (!getBusinessCategoryConfig(categoryId) || typeof value !== 'object' || value === null || Array.isArray(value)) return undefined;
  const config = value as Record<string, unknown>;
  const list = (input: unknown, maxLength = 160): input is string[] => Array.isArray(input) && input.length <= 100 && input.every((item) => typeof item === 'string' && item.trim().length > 0 && item.length <= maxLength) && new Set(input).size === input.length;
  const commerceModes: readonly string[] = ['orders', 'bookings', 'enquiries', 'applications', 'orders_and_reservations', 'bookings_and_quotes', 'orders_and_quotes', 'listings_and_bookings', 'memberships_and_bookings', 'quotes'];
  if (config.categoryId !== categoryId || typeof config.icon !== 'string' || !config.icon || config.icon.length > 80 || !list(config.subTypes, 100) || !list(config.ownershipOptions, 100) || !list(config.extraRegistrationFields) || !list(config.requiredDocuments) || typeof config.requiresApproval !== 'boolean' || typeof config.commerceMode !== 'string' || !commerceModes.includes(config.commerceMode) || !list(config.publicProfileSections, 100) || !list(config.dashboardModules, 100)) return undefined;
  return config as unknown as BusinessCategoryConfig;
}

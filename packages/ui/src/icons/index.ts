export type IconCategory =
  | 'social'
  | 'communication'
  | 'commerce'
  | 'status'
  | 'navigation'
  | 'favourites';

export interface IconRegistryEntry {
  readonly key: string;
  readonly component: 'lucide' | 'custom';
  readonly componentName: string;
  readonly label: string;
  readonly category: IconCategory;
  readonly useIcon: true;
}

export interface IconLabelProps {
  readonly iconKey: string;
  readonly size: number;
  readonly showLabel: boolean;
  readonly orientation: 'horizontal' | 'vertical';
}

export interface WordNavProps {
  readonly label: string;
}

export const ICON_REGISTRY: readonly IconRegistryEntry[] = Object.freeze([
  { key: 'like', component: 'lucide', componentName: 'Heart', label: 'Like', category: 'social', useIcon: true },
  { key: 'comment', component: 'lucide', componentName: 'MessageCircle', label: 'Comment', category: 'social', useIcon: true },
  { key: 'save', component: 'lucide', componentName: 'Bookmark', label: 'Save', category: 'social', useIcon: true },
  { key: 'share', component: 'lucide', componentName: 'Share2', label: 'Share', category: 'social', useIcon: true },
  { key: 'more', component: 'lucide', componentName: 'Ellipsis', label: 'More', category: 'social', useIcon: true },
  { key: 'notification', component: 'lucide', componentName: 'Bell', label: 'Notifications', category: 'communication', useIcon: true },
  { key: 'messages', component: 'lucide', componentName: 'MessagesSquare', label: 'Messages', category: 'communication', useIcon: true },
  { key: 'search', component: 'lucide', componentName: 'Search', label: 'Search', category: 'communication', useIcon: true },
  { key: 'home', component: 'lucide', componentName: 'House', label: 'Home', category: 'communication', useIcon: true },
  { key: 'create', component: 'lucide', componentName: 'Plus', label: 'Create', category: 'communication', useIcon: true },
  { key: 'profile', component: 'lucide', componentName: 'UserRound', label: 'Profile', category: 'communication', useIcon: true },
  { key: 'cart', component: 'lucide', componentName: 'ShoppingCart', label: 'Cart', category: 'commerce', useIcon: true },
  { key: 'calendar', component: 'lucide', componentName: 'CalendarDays', label: 'Calendar / Book', category: 'commerce', useIcon: true },
  { key: 'apply', component: 'lucide', componentName: 'FilePenLine', label: 'Note / Apply', category: 'commerce', useIcon: true },
  { key: 'ticket', component: 'lucide', componentName: 'Ticket', label: 'Ticket', category: 'commerce', useIcon: true },
  { key: 'read', component: 'lucide', componentName: 'BookOpen', label: 'Read', category: 'commerce', useIcon: true },
  { key: 'lets-talk', component: 'lucide', componentName: 'MessagesSquare', label: "Let's Talk", category: 'commerce', useIcon: true },
  { key: 'verified', component: 'lucide', componentName: 'BadgeCheck', label: 'Verified', category: 'status', useIcon: true },
  { key: 'live', component: 'lucide', componentName: 'Radio', label: 'Live', category: 'status', useIcon: true },
  { key: 'public', component: 'lucide', componentName: 'Globe2', label: 'Public', category: 'status', useIcon: true },
  { key: 'private', component: 'lucide', componentName: 'LockKeyhole', label: 'Private', category: 'status', useIcon: true },
  { key: 'friends', component: 'lucide', componentName: 'Users', label: 'Friends', category: 'status', useIcon: true },
  { key: 'back', component: 'lucide', componentName: 'ArrowLeft', label: 'Back', category: 'navigation', useIcon: true },
  { key: 'save-to-favourites', component: 'lucide', componentName: 'HeartPlus', label: 'Save to Favourites', category: 'favourites', useIcon: true },
]);

export const WORD_NAV_ITEMS: readonly string[] = Object.freeze([
  'Dental', 'Eye', 'Mental Health', 'Cardiology', 'Laboratory', 'Pharmacy', 'Radiology', 'Ambulance',
  'Orthopedics', 'Pediatrics', 'Genetics', 'Vaccination', 'Vitals', 'Forms', 'Notes', 'Documents',
  'Analytics', 'Reports', 'Insurance', 'Invoices', 'Patients', 'Staff', 'Departments', 'Equipment',
  'Inventory', 'Partnerships', 'Referrals', 'Jobs', 'Education', 'Research', 'Licenses', 'Directions',
  'Hours', 'Pricing', 'Free Services', 'Health Camps', 'Announcements', 'Warnings', 'Requirements',
  'Templates', 'Business Links', 'Schools', 'Courses', 'Units', 'Lecturers', 'Students', 'Alumni',
  'Scholarships', 'Attachments', 'Internships', 'Hostels', 'Sports', 'Clubs', 'Religious Communities',
  'Graduations',
]);

export function getIconEntry(iconKey: string): IconRegistryEntry | undefined {
  return ICON_REGISTRY.find((entry) => entry.key === iconKey);
}

export function createIconLabelProps(
  iconKey: string,
  size = 24,
  showLabel = true,
  orientation: IconLabelProps['orientation'] = 'horizontal',
): IconLabelProps {
  if (!getIconEntry(iconKey)) throw new Error(`Unknown icon key: ${iconKey}`);
  if (!Number.isFinite(size) || size <= 0) throw new Error('Icon size must be a positive number');
  return Object.freeze({ iconKey, size, showLabel, orientation });
}

export function createWordNavProps(label: string): WordNavProps {
  if (!WORD_NAV_ITEMS.includes(label)) throw new Error(`Unknown word navigation label: ${label}`);
  return Object.freeze({ label });
}

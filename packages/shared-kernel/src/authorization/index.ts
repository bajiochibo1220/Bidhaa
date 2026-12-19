export type PlatformRole = 'customer' | 'business_owner' | 'business_manager' | 'business_staff' | 'super_admin';
export type BusinessPermission =
  | 'profile:read' | 'profile:manage' | 'posts:manage' | 'inbox:read' | 'inbox:reply'
  | 'orders:manage' | 'appointments:read' | 'appointments:manage' | 'reviews:reply'
  | 'staff:manage' | 'verification:read' | 'settings:manage' | 'audit:read';

const ROLE_PERMISSIONS: Readonly<Record<PlatformRole, readonly BusinessPermission[]>> = Object.freeze({
  customer: Object.freeze([]),
  business_owner: Object.freeze(['profile:read', 'profile:manage', 'posts:manage', 'inbox:read', 'inbox:reply', 'orders:manage', 'appointments:read', 'appointments:manage', 'reviews:reply', 'staff:manage', 'verification:read', 'settings:manage', 'audit:read'] as BusinessPermission[]),
  business_manager: Object.freeze(['profile:read', 'profile:manage', 'posts:manage', 'inbox:read', 'inbox:reply', 'orders:manage', 'appointments:read', 'appointments:manage', 'reviews:reply', 'verification:read'] as BusinessPermission[]),
  business_staff: Object.freeze(['profile:read', 'inbox:read', 'inbox:reply', 'orders:manage'] as BusinessPermission[]),
  super_admin: Object.freeze(['profile:read', 'profile:manage', 'posts:manage', 'inbox:read', 'inbox:reply', 'orders:manage', 'appointments:read', 'appointments:manage', 'reviews:reply', 'staff:manage', 'verification:read', 'settings:manage', 'audit:read'] as BusinessPermission[]),
});

export function hasBusinessPermission(role: string, permission: BusinessPermission, overrides: readonly string[] = []): boolean {
  if (!Object.hasOwn(ROLE_PERMISSIONS, role)) return overrides.includes(permission);
  return ROLE_PERMISSIONS[role as PlatformRole].includes(permission) || overrides.includes(permission);
}

export function getRolePermissions(role: PlatformRole): readonly BusinessPermission[] {
  return ROLE_PERMISSIONS[role];
}

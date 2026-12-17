export type UserRoleName =
  | 'customer'
  | 'business_owner'
  | 'admin'
  | 'provider'
  | 'parent'
  | 'alumnus'
  | 'staff'
  | 'student'
  | 'education_admin'
  | 'university_admin'
  | 'primary_school_admin'
  | 'health_admin'
  | 'bank_admin';

export interface UserProfile {
  readonly bio?: string;
  readonly interests: readonly string[];
  readonly preferences: Readonly<Record<string, unknown>>;
  readonly location?: {
    readonly country?: string;
    readonly region?: string;
  };
}

export interface SharedUser {
  readonly platformId: string;
  readonly name: string;
  readonly email: string;
  readonly phone?: string;
  readonly dateOfBirth?: string;
  readonly gender?: string;
  readonly language: string;
  readonly avatarUrl?: string;
  readonly profile: UserProfile;
  readonly roles: readonly UserRoleName[];
  readonly active: boolean;
}

export interface CreateSharedUserInput {
  readonly platformId: string;
  readonly name: string;
  readonly email: string;
  readonly phone?: string;
  readonly dateOfBirth?: string;
  readonly gender?: string;
  readonly language?: string;
  readonly avatarUrl?: string;
  readonly profile?: Partial<UserProfile>;
  readonly roles?: readonly UserRoleName[];
}

export interface UserSession {
  readonly sessionId: string;
  readonly subjectId: string;
  readonly deviceId: string;
  readonly createdAt: string;
  readonly expiresAt: string;
  readonly revokedAt?: string;
}

export interface UserMfaMethod {
  readonly subjectId: string;
  readonly kind: 'totp' | 'sms' | 'email';
  readonly enabled: boolean;
}

export interface UserFamilyLink {
  readonly subjectId: string;
  readonly memberSubjectId: string;
  readonly relationship: 'guardian' | 'dependent' | 'family_member';
  readonly active: boolean;
}

export class SharedIdentityStore {
  private readonly users = new Map<string, SharedUser>();
  private readonly sessions = new Map<string, UserSession>();
  private readonly mfaMethods = new Map<string, UserMfaMethod[]>();
  private readonly familyLinks = new Map<string, UserFamilyLink[]>();

  register(input: CreateSharedUserInput): SharedUser {
    if (!input.platformId.trim() || !input.name.trim() || !input.email.trim()) {
      throw new TypeError('platformId, name and email are required');
    }

    if (this.users.has(input.platformId)) {
      throw new TypeError('The platform identity already exists');
    }

    const user: SharedUser = Object.freeze({
      platformId: input.platformId,
      name: input.name,
      email: input.email,
      ...(input.phone !== undefined ? { phone: input.phone } : {}),
      ...(input.dateOfBirth !== undefined ? { dateOfBirth: input.dateOfBirth } : {}),
      ...(input.gender !== undefined ? { gender: input.gender } : {}),
      language: input.language ?? 'en',
      ...(input.avatarUrl !== undefined ? { avatarUrl: input.avatarUrl } : {}),
      profile: Object.freeze({
        ...(input.profile?.bio !== undefined ? { bio: input.profile.bio } : {}),
        interests: Object.freeze([...(input.profile?.interests ?? [])]),
        preferences: Object.freeze({ ...(input.profile?.preferences ?? {}) }),
        ...(input.profile?.location !== undefined ? { location: Object.freeze({ ...input.profile.location }) } : {}),
      }),
      roles: Object.freeze([...(input.roles ?? [])]),
      active: true,
    });

    this.users.set(user.platformId, user);
    return user;
  }

  get(subjectId: string): SharedUser | undefined {
    return this.users.get(subjectId);
  }

  findByEmail(email: string): SharedUser | undefined {
    return [...this.users.values()].find((user) => user.email.toLowerCase() === email.toLowerCase());
  }

  assignRole(subjectId: string, role: UserRoleName): SharedUser {
    const user = this.users.get(subjectId);
    if (!user) {
      throw new TypeError('Unknown platform identity');
    }
    if (user.roles.includes(role)) {
      return user;
    }
    const updated = Object.freeze({ ...user, roles: Object.freeze([...user.roles, role]) });
    this.users.set(subjectId, updated);
    return updated;
  }

  createSession(input: Omit<UserSession, 'revokedAt'>): UserSession {
    if (!this.users.has(input.subjectId)) {
      throw new TypeError('Unknown platform identity');
    }

    const now = Date.now();
    if (Date.parse(input.expiresAt) <= now) {
      throw new TypeError('Session expiry must be in the future');
    }

    const session = Object.freeze({ ...input });
    this.sessions.set(session.sessionId, session);
    return session;
  }

  getSession(sessionId: string): UserSession | undefined {
    return this.sessions.get(sessionId);
  }

  revokeSession(sessionId: string, revokedAt = new Date().toISOString()): UserSession {
    const session = this.sessions.get(sessionId);
    if (!session) {
      throw new TypeError('Unknown session');
    }

    const revoked = Object.freeze({ ...session, revokedAt });
    this.sessions.set(sessionId, revoked);
    return revoked;
  }

  configureMfa(subjectId: string, kind: UserMfaMethod['kind'], enabled: boolean): UserMfaMethod {
    if (!this.users.has(subjectId)) {
      throw new TypeError('Unknown platform identity');
    }

    const method = Object.freeze({ subjectId, kind, enabled });
    const methods = this.mfaMethods.get(subjectId) ?? [];
    this.mfaMethods.set(subjectId, [...methods.filter((item) => item.kind !== kind), method]);
    return method;
  }

  getMfaMethods(subjectId: string): readonly UserMfaMethod[] {
    return Object.freeze([...(this.mfaMethods.get(subjectId) ?? [])]);
  }

  linkFamilyMember(input: UserFamilyLink): UserFamilyLink {
    if (!this.users.has(input.subjectId) || !this.users.has(input.memberSubjectId)) {
      throw new TypeError('Both family subjects must use the shared platform identity');
    }

    const link = Object.freeze({ ...input });
    const links = this.familyLinks.get(input.subjectId) ?? [];
    this.familyLinks.set(input.subjectId, [...links, link]);
    return link;
  }

  getFamilyLinks(subjectId: string): readonly UserFamilyLink[] {
    return Object.freeze([...(this.familyLinks.get(subjectId) ?? [])]);
  }
}

export * from './account.ts';

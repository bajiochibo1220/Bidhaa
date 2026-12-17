export type BusinessCategory = 'education' | 'health' | 'fintech';
export type ProvisionedAdminRole =
  | 'education_admin'
  | 'university_admin'
  | 'primary_school_admin'
  | 'health_admin'
  | 'bank_admin';

export interface CustomerRegistrationInput {
  readonly platformId: string;
  readonly name: string;
  readonly email: string;
  readonly phone?: string;
  readonly password: string;
  readonly language: string;
  readonly location?: { readonly country?: string; readonly region?: string };
}

export interface BusinessRegistrationInput {
  readonly subjectId: string;
  readonly name: string;
  readonly category: BusinessCategory;
  readonly subType?: 'university' | 'primary' | 'bank' | string;
  readonly businessInfo: Readonly<Record<string, unknown>>;
}

export interface PasswordLoginInput {
  readonly email: string;
  readonly password: string;
  readonly deviceId: string;
}

export interface PasswordCredentialPort {
  setPassword(subjectId: string, password: string): Promise<void>;
  verifyPassword(subjectId: string, password: string): Promise<boolean>;
}

export type ExternalLoginMethod = 'magic_link' | 'google' | 'apple' | 'phone_otp';
export type ExternalProviderResult =
  | { readonly status: 'authenticated'; readonly subjectId: string }
  | { readonly status: 'unconfigured'; readonly reason: string }
  | { readonly status: 'denied'; readonly reason: string };

export interface ExternalAuthenticationProviderAdapter {
  login(method: ExternalLoginMethod, input: Readonly<Record<string, string>>): Promise<ExternalProviderResult>;
}

export interface MfaSetupResult {
  readonly status: 'configured' | 'unconfigured';
  readonly kind: 'totp' | 'sms' | 'email';
  readonly reason?: string;
}

export interface PasswordResetRequestResult {
  readonly status: 'accepted';
}

export interface InMemoryPasswordCredentialRecord {
  readonly saltHex: string;
  readonly digestHex: string;
}

export class InMemoryPasswordCredentialAdapter implements PasswordCredentialPort {
  private readonly records = new Map<string, InMemoryPasswordCredentialRecord>();

  async setPassword(subjectId: string, password: string): Promise<void> {
    if (password.length < 12) {
      throw new TypeError('Password must be at least 12 characters');
    }

    const salt = globalThis.crypto.getRandomValues(new Uint8Array(16));
    const digest = await this.derive(password, salt);
    this.records.set(subjectId, {
      saltHex: this.toHex(salt),
      digestHex: this.toHex(digest),
    });
  }

  async verifyPassword(subjectId: string, password: string): Promise<boolean> {
    const record = this.records.get(subjectId);
    if (!record) {
      return false;
    }
    const digest = await this.derive(password, this.fromHex(record.saltHex));
    return this.toHex(digest) === record.digestHex;
  }

  private async derive(password: string, salt: Uint8Array): Promise<Uint8Array> {
    const keyMaterial = await globalThis.crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(password),
      'PBKDF2',
      false,
      ['deriveBits'],
    );
    const saltBuffer = new ArrayBuffer(salt.byteLength);
    new Uint8Array(saltBuffer).set(salt);
    const bits = await globalThis.crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt: saltBuffer, iterations: 120000, hash: 'SHA-256' },
      keyMaterial,
      256,
    );
    return new Uint8Array(bits);
  }

  private toHex(value: Uint8Array): string {
    return Array.from(value, (byte) => byte.toString(16).padStart(2, '0')).join('');
  }

  private fromHex(value: string): Uint8Array {
    const bytes = new Uint8Array(value.length / 2);
    for (let index = 0; index < bytes.length; index += 1) {
      bytes[index] = Number.parseInt(value.slice(index * 2, index * 2 + 2), 16);
    }
    return bytes;
  }
}

export class UnconfiguredAuthenticationProviderAdapter implements ExternalAuthenticationProviderAdapter {
  async login(method: ExternalLoginMethod, _input: Readonly<Record<string, string>>): Promise<ExternalProviderResult> {
    return Object.freeze({
      status: 'unconfigured',
      reason: `${method} authentication provider is not configured`,
    });
  }
}

export function resolveCategoryAdminRole(category: BusinessCategory, subType?: string): ProvisionedAdminRole {
  if (category === 'education') {
    if (subType === 'university') return 'university_admin';
    if (subType === 'primary') return 'primary_school_admin';
    throw new TypeError('sub_type_required for education businesses');
  }
  if (category === 'health') return 'health_admin';
  if (category === 'fintech') {
    if (subType === 'bank') return 'bank_admin';
    throw new TypeError('sub_type_required for fintech businesses');
  }
  throw new TypeError('Unsupported business category');
}

export interface RegisteredCustomerResult {
  readonly user: import('./index.js').SharedUser;
}

export interface RegisteredBusinessResult {
  readonly businessId: string;
  readonly subjectId: string;
  readonly name: string;
  readonly category: BusinessCategory;
  readonly subType?: string;
  readonly adminRole: ProvisionedAdminRole;
  readonly verificationStatus: 'pending';
}

export type PasswordLoginResult =
  | { readonly status: 'authenticated'; readonly subjectId: string; readonly sessionId: string }
  | { readonly status: 'denied'; readonly reason: 'invalid_credentials' };

interface PasswordResetChallenge {
  readonly challengeId: string;
  readonly subjectId: string;
  readonly expiresAt: string;
}

export class IdentityAccountService {
  private readonly resetChallenges = new Map<string, PasswordResetChallenge>();
  private readonly businesses = new Map<string, RegisteredBusinessResult>();
  private readonly identities: import('./index.js').SharedIdentityStore;
  private readonly credentials: PasswordCredentialPort;
  private readonly provider: ExternalAuthenticationProviderAdapter;

  constructor(
    identities: import('./index.js').SharedIdentityStore,
    credentials: PasswordCredentialPort,
    provider: ExternalAuthenticationProviderAdapter,
  ) {
    this.identities = identities;
    this.credentials = credentials;
    this.provider = provider;
  }

  async registerCustomer(input: CustomerRegistrationInput): Promise<RegisteredCustomerResult> {
    if (!input.platformId.trim() || !input.name.trim() || !input.email.trim()) {
      throw new TypeError('platformId, name and email are required');
    }
    if (!input.email.includes('@')) {
      throw new TypeError('A valid email address is required');
    }

    const user = this.identities.register({
      platformId: input.platformId,
      name: input.name,
      email: input.email,
      ...(input.phone !== undefined ? { phone: input.phone } : {}),
      language: input.language,
      ...(input.location !== undefined ? { profile: { interests: [], preferences: {}, location: input.location } } : { profile: { interests: [], preferences: {} } }),
      roles: ['customer'],
    });

    try {
      await this.credentials.setPassword(user.platformId, input.password);
    } catch (error) {
      throw error;
    }
    return Object.freeze({ user });
  }

  async registerBusiness(input: BusinessRegistrationInput): Promise<RegisteredBusinessResult> {
    if (!this.identities.get(input.subjectId)) {
      throw new TypeError('Unknown platform identity');
    }
    if (!input.name.trim()) {
      throw new TypeError('Business name is required');
    }

    const adminRole = resolveCategoryAdminRole(input.category, input.subType);
    this.identities.assignRole(input.subjectId, adminRole);
    const businessId = crypto.randomUUID();
    const business: RegisteredBusinessResult = Object.freeze({
      businessId,
      subjectId: input.subjectId,
      name: input.name,
      category: input.category,
      ...(input.subType !== undefined ? { subType: input.subType } : {}),
      adminRole,
      verificationStatus: 'pending',
    });
    this.businesses.set(businessId, business);
    return business;
  }

  async loginPassword(input: PasswordLoginInput): Promise<PasswordLoginResult> {
    const user = this.identities.findByEmail(input.email);
    if (!user || !(await this.credentials.verifyPassword(user.platformId, input.password))) {
      return Object.freeze({ status: 'denied', reason: 'invalid_credentials' });
    }

    const sessionId = crypto.randomUUID();
    const now = new Date();
    const expiresAt = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    this.identities.createSession({
      sessionId,
      subjectId: user.platformId,
      deviceId: input.deviceId,
      createdAt: now.toISOString(),
      expiresAt: expiresAt.toISOString(),
    });
    return Object.freeze({ status: 'authenticated', subjectId: user.platformId, sessionId });
  }

  async loginWithExternalProvider(method: ExternalLoginMethod, input: Readonly<Record<string, string>>): Promise<ExternalProviderResult> {
    return this.provider.login(method, input);
  }

  async logout(subjectId: string, sessionId: string): Promise<void> {
    const session = this.identities.getSession(sessionId);
    if (!session || session.subjectId !== subjectId) {
      throw new TypeError('Unknown or unauthorized session');
    }
    this.identities.revokeSession(sessionId);
  }

  async requestPasswordReset(email: string): Promise<PasswordResetRequestResult> {
    const user = this.identities.findByEmail(email);
    if (user) {
      const challengeId = crypto.randomUUID();
      const expiresAt = new Date(Date.now() + 60 * 60 * 1000).toISOString();
      this.resetChallenges.set(challengeId, Object.freeze({ challengeId, subjectId: user.platformId, expiresAt }));
    }
    return Object.freeze({ status: 'accepted' });
  }

  async resetPassword(challengeId: string, newPassword: string): Promise<void> {
    const challenge = this.resetChallenges.get(challengeId);
    if (!challenge || Date.parse(challenge.expiresAt) <= Date.now()) {
      throw new TypeError('Invalid or expired password reset challenge');
    }
    await this.credentials.setPassword(challenge.subjectId, newPassword);
    this.resetChallenges.delete(challengeId);
  }

  setupMfa(kind: 'totp' | 'sms' | 'email'): MfaSetupResult {
    return Object.freeze({
      status: 'unconfigured',
      kind,
      reason: `${kind} MFA setup provider is not configured`,
    });
  }

  getBusiness(businessId: string): RegisteredBusinessResult | undefined {
    return this.businesses.get(businessId);
  }
}

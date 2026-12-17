import test from 'node:test';
import assert from 'node:assert/strict';
import { SharedIdentityStore } from '../src/identity/index.ts';
import { ConsentStore } from '../src/consent/index.ts';

test('one platform identity registers roles, profile, and an accessible default language', () => {
  const identities = new SharedIdentityStore();
  const user = identities.register({
    platformId: 'person-001',
    name: 'Amina',
    email: 'amina@example.invalid',
    roles: ['student', 'business_owner'],
    profile: { interests: ['agriculture'], preferences: { locale: 'sw' } },
  });

  assert.equal(user.platformId, 'person-001');
  assert.equal(user.language, 'en');
  assert.deepEqual(user.roles, ['student', 'business_owner']);
});

test('identity rejects invalid or duplicate platform accounts', () => {
  const identities = new SharedIdentityStore();
  assert.throws(() => identities.register({ platformId: '', name: 'A', email: 'a@example.invalid' }), TypeError);

  identities.register({ platformId: 'person-001', name: 'Amina', email: 'amina@example.invalid' });
  assert.throws(() => identities.register({ platformId: 'person-001', name: 'Other', email: 'other@example.invalid' }), /already exists/);
});

test('sessions revoke and family/MFA records stay under the shared subject', () => {
  const identities = new SharedIdentityStore();
  identities.register({ platformId: 'person-001', name: 'Amina', email: 'amina@example.invalid' });
  identities.register({ platformId: 'person-002', name: 'Juma', email: 'juma@example.invalid' });

  const session = identities.createSession({
    sessionId: 'session-001',
    subjectId: 'person-001',
    deviceId: 'phone-001',
    createdAt: '2026-12-14T10:00:00.000Z',
    expiresAt: '2099-12-14T10:00:00.000Z',
  });
  assert.equal(identities.revokeSession(session.sessionId).revokedAt !== undefined, true);

  assert.equal(identities.configureMfa('person-001', 'totp', true).enabled, true);
  assert.equal(identities.linkFamilyMember({
    subjectId: 'person-001',
    memberSubjectId: 'person-002',
    relationship: 'guardian',
    active: true,
  }).active, true);
});

test('consent is granular and revocation removes permission', () => {
  const consent = new ConsentStore();
  const grant = consent.grant({
    subjectId: 'person-001',
    purpose: 'share_profile',
    data: ['name', 'language'],
    recipient: 'education-domain',
    dataClassification: 'personal',
    scope: 'bounded',
  }, 'consent-001', '2026-12-14T10:00:00.000Z');

  assert.equal(consent.isGranted({
    subjectId: 'person-001',
    purpose: 'share_profile',
    data: ['name'],
    recipient: 'education-domain',
  }, new Date('2026-12-14T10:01:00.000Z')), true);

  consent.revoke(grant.consentId, '2026-12-14T10:02:00.000Z', 'user requested');
  assert.equal(consent.isGranted({
    subjectId: 'person-001',
    purpose: 'share_profile',
    data: ['name'],
    recipient: 'education-domain',
  }, new Date('2026-12-14T10:03:00.000Z')), false);
  assert.equal(consent.getAuditEvents('person-001').some((event) => event.action === 'revoked'), true);
});

test('consent denies missing fields, wrong recipient, cross-user use, and expiry', () => {
  const consent = new ConsentStore();
  assert.throws(() => consent.grant({
    subjectId: '',
    purpose: 'share_profile',
    data: ['name'],
    recipient: 'education-domain',
    dataClassification: 'personal',
    scope: 'bounded',
  }), TypeError);

  consent.grant({
    subjectId: 'person-001',
    purpose: 'share_profile',
    data: ['name'],
    recipient: 'education-domain',
    dataClassification: 'personal',
    scope: 'bounded',
    expiresAt: '2026-12-15T10:00:00.000Z',
  }, 'consent-002', '2026-12-14T10:00:00.000Z');

  assert.equal(consent.isGranted({
    subjectId: 'person-002',
    purpose: 'share_profile',
    data: ['name'],
    recipient: 'education-domain',
  }, new Date('2026-12-14T10:01:00.000Z')), false);
  assert.equal(consent.isGranted({
    subjectId: 'person-001',
    purpose: 'share_profile',
    data: ['name'],
    recipient: 'health-domain',
  }, new Date('2026-12-14T10:01:00.000Z')), false);
  assert.equal(consent.isGranted({
    subjectId: 'person-001',
    purpose: 'share_profile',
    data: ['name'],
    recipient: 'education-domain',
  }, new Date('2026-12-16T10:00:00.000Z')), false);
});

test('customer registration, password login, reset, logout, and unconfigured providers', async () => {
  const identityModule = await import('../src/identity/index.ts');
  const identities = new identityModule.SharedIdentityStore();
  const credentials = new identityModule.InMemoryPasswordCredentialAdapter();
  const provider = new identityModule.UnconfiguredAuthenticationProviderAdapter();
  const accounts = new identityModule.IdentityAccountService(identities, credentials, provider);

  const customer = await accounts.registerCustomer({
    platformId: 'person-004',
    name: 'Nia',
    email: 'nia@example.invalid',
    phone: '+254700000004',
    password: 'CorrectHorse!2026',
    language: 'sw',
    location: { country: 'KE', region: 'Nairobi' },
  });

  assert.equal(customer.user.language, 'sw');
  assert.equal(customer.user.profile.location?.country, 'KE');
  const login = await accounts.loginPassword({ email: 'nia@example.invalid', password: 'CorrectHorse!2026', deviceId: 'phone-004' });
  assert.equal(login.status, 'authenticated');
  assert.equal(identities.get(login.subjectId)?.platformId, 'person-004');

  const badLogin = await accounts.loginPassword({ email: 'nia@example.invalid', password: 'wrong', deviceId: 'phone-004' });
  assert.equal(badLogin.status, 'denied');

  const reset = await accounts.requestPasswordReset('nia@example.invalid');
  assert.equal(reset.status, 'accepted');
  await assert.rejects(() => accounts.resetPassword('unknown-challenge', 'AnotherPassword!2026'), /Invalid or expired password reset challenge/);
  assert.equal(accounts.setupMfa('totp').status, 'unconfigured');
  assert.equal(accounts.setupMfa('sms').status, 'unconfigured');
  assert.equal((await accounts.loginWithExternalProvider('google', { authorizationCode: 'code' })).status, 'unconfigured');
  assert.equal((await accounts.loginWithExternalProvider('phone_otp', { phone: '+254700000004', code: '123456' })).status, 'unconfigured');

  await accounts.logout(login.subjectId, login.sessionId);
  assert.equal(identities.getSession(login.sessionId)?.revokedAt !== undefined, true);
});

test('business registration provisions the category-derived admin without a menu choice', async () => {
  const identityModule = await import('../src/identity/index.ts');
  const identities = new identityModule.SharedIdentityStore();
  const credentials = new identityModule.InMemoryPasswordCredentialAdapter();
  const provider = new identityModule.UnconfiguredAuthenticationProviderAdapter();
  const accounts = new identityModule.IdentityAccountService(identities, credentials, provider);

  await accounts.registerCustomer({ platformId: 'owner-1', name: 'Owner', email: 'owner@example.invalid', password: 'OwnerPassword!2026', language: 'en' });

  const university = await accounts.registerBusiness({
    subjectId: 'owner-1',
    name: 'Kibera University',
    category: 'education',
    subType: 'university',
    businessInfo: { registrationNumber: 'EDU-001' },
  });
  assert.equal(university.adminRole, 'university_admin');

  const primary = await accounts.registerBusiness({ subjectId: 'owner-1', name: 'Nairobi Primary', category: 'education', subType: 'primary', businessInfo: {} });
  assert.equal(primary.adminRole, 'primary_school_admin');
  const bank = await accounts.registerBusiness({ subjectId: 'owner-1', name: 'Community Bank', category: 'fintech', subType: 'bank', businessInfo: {} });
  assert.equal(bank.adminRole, 'bank_admin');
  const hospital = await accounts.registerBusiness({ subjectId: 'owner-1', name: 'Nairobi Hospital', category: 'health', businessInfo: {} });
  assert.equal(hospital.adminRole, 'health_admin');

  assert.throws(() => identityModule.resolveCategoryAdminRole('education', undefined), /sub_type_required/);
  assert.throws(() => identities.register({ platformId: 'owner-1', name: 'Duplicate', email: 'duplicate@example.invalid' }), /already exists/);
});

test('consent scope and break-glass are granular, audited, and role gated', async () => {
  const consentModule = await import('../src/consent/index.ts');
  const consent = new consentModule.ConsentStore();
  const scope = consent.createScope({
    userId: 'person-001',
    grantedTo: { type: 'facility', id: 'hospital-001' },
    facilityId: 'hospital-001',
    category: 'health',
    dataType: 'medical_records',
    purpose: 'treatment',
    channel: 'in_app',
    expiresAt: '2026-12-15T10:00:00.000Z',
  }, 'scope-001', '2026-12-14T10:00:00.000Z', new Date('2026-12-14T10:00:00.000Z'));

  assert.equal(consent.isScopeGranted({
    consentId: scope.consentId,
    userId: 'person-001',
    recipientId: 'hospital-001',
    category: 'health',
    dataType: 'medical_records',
    purpose: 'treatment',
    channel: 'in_app',
  }, new Date('2026-12-14T10:01:00.000Z')), true);

  assert.throws(() => consent.initiateBreakGlass({
    userId: 'person-001',
    consentScopeId: 'scope-001',
    actorSubjectId: 'customer-001',
    actorRole: 'staff',
    reason: 'not authorized',
    expiresAt: '2026-12-14T11:00:00.000Z',
  }, 'break-001', '2026-12-14T10:02:00.000Z', new Date('2026-12-14T10:02:00.000Z')), /Unauthorized break-glass actor/);

  const access = consent.initiateBreakGlass({
    userId: 'person-001',
    consentScopeId: 'scope-001',
    actorSubjectId: 'provider-001',
    actorRole: 'provider',
    reason: 'Life-threatening emergency',
    expiresAt: '2026-12-14T11:00:00.000Z',
  }, 'break-002', '2026-12-14T10:03:00.000Z', new Date('2026-12-14T10:03:00.000Z'));
  assert.equal(consent.getBreakGlassAccess(access.breakGlassId)?.status, 'initiated');

  const reviewed = consent.reviewBreakGlass({
    breakGlassId: 'break-002',
    reviewerSubjectId: 'reviewer-001',
    reviewerRole: 'reviewer',
    decision: 'approved',
    notes: 'Emergency reviewed',
  }, '2026-12-14T10:04:00.000Z');
  assert.equal(reviewed.status, 'reviewed');
  assert.equal(consent.getAuditEvents('person-001').some((event) => event.action === 'break_glass_reviewed'), true);

  consent.revokeScope('scope-001', '2026-12-14T10:05:00.000Z', 'patient revoked');
  assert.equal(consent.isScopeGranted({
    consentId: 'scope-001',
    userId: 'person-001',
    recipientId: 'hospital-001',
    category: 'health',
    dataType: 'medical_records',
    purpose: 'treatment',
    channel: 'in_app',
  }, new Date('2026-12-14T10:06:00.000Z')), false);
});

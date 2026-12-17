# Prompt 020 — FEE_HISTORY, PAYMENT_HISTORY, PERSONAL_PROFILE,

> Source prompt number: 19. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

LOCATION_HISTORY
OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 27–29.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
fee_history, payment_history, personal_profile, location_history
- purpose: treatment, referral, research, marketing, ai_training, employer_sharing,
parent_access, government_reporting, insurance_claim
- channel: in_app, sms, email, whatsapp, push
- time-bound: expiresAt
3. Consent service:
- grantConsent(userId, scope) — creates ConsentScope + ConsentAudit
- revokeConsent(consentId, userId, reason) — sets revokedAt + status + audit
- checkConsent(userId, {category, facilityId, dataType, purpose, channel}) — returns
true/false + reason
- listConsents(userId, filters) — active consents
- getAuditLog(userId) — full audit trail
- breakGlass(actorId, patientId, reason) — emergency access, logs, notifies patient, adds
to review queue
- reviewBreakGlass(accessId, reviewerId, decision, notes) — approve/escalate
- expireConsents() — daily cron that marks expired
4. Hooks:
- useConsent(scope) — check
- useGrantConsent() — grant
- useRevokeConsent() — revoke
- useMyConsents() — list
- useConsentAudit() — audit
- useConsentRequired() — wrapper that prompts user to grant consent
- useBreakGlass() — emergency access
- useBreakGlassReview() — review queue (admin)
5. API routes:

- POST /api/consent/grant
- POST /api/consent/revoke
- GET /api/consent/check
- GET /api/consent/my
- GET /api/consent/audit
- POST /api/consent/break-glass
- GET /api/consent/break-glass/review-queue
- POST /api/consent/break-glass/review
6. Events:
- consent.granted
- consent.revoked
- consent.expired
- consent.checked
- consent.break_glass.initiated
- consent.break_glass.reviewed
7. UI — Consent Center at /account/consent:
- Active consents grouped by category
- Each shows: what, to whom, purpose, granted date, expiry
- Revoke button per consent
- Revoke all per category
- Revoke all consents
IMPLEMENTATION STEPS: 1. Identify the feature’s owner (domain vs Shared Kernel), exact users, permissions and
acceptance flow. 2. Create required typed interfaces, database models, migrations and input schemas for every relevant
field/status in the source extract. 3. Create secure server-side APIs/services, role and ownership checks, error handling,
and auditable events. 4. Create the smallest complete accessible responsive frontend journey for this feature, including
loading, empty, validation, success and failure states. 5. Connect relevant Kernel components using real contracts; use
provider adapters for unconfigured external services and do not simulate production success. 6. Document configuration,
dependencies and any source ambiguity. Implement only this prompt’s bounded feature, leaving other features for later
prompts.
SUCCESS CRITERIA / TEST GATE: All specified data fields, user actions, roles, workflows and relevant integrations in this
source extract are traceable to working code or an explicitly blocked regulated/external dependency. Test a normal
authorized journey, invalid input, unauthorized role, missing/expired data, and relevant error/retry paths. Test data isolation
and responsive/keyboard accessibility when UI is created. Run and report actual lint, typecheck, unit/integration tests,
migration checks and production build. Fix all failures before declaring PASS. Report new files, endpoints, test
names/results, unresolved dependencies and the next prompt number. STOP; never advance automatically.


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

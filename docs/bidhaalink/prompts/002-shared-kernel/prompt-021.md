# Prompt 021 — - AUDIT LOG TAB

> Source prompt number: 20. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 29–32.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Audit log tab
- Break-glass log tab (shows any emergency access to their data)
- Plain language explanations
- "What happens if I revoke?" for each
8. Break-glass flow:
- Provider taps "Emergency Access" on patient record
- Reason required
- Access granted immediately (logged)
- Patient notified (SMS + in-app)
- Added to review queue
- Reviewer approves or escalates
- Abuse → disciplinary
9. Time-bound consent:

- Daily cron expires past-expiry consents
- Sets status = "expired"
- Audits the expiration
10. Accessibility:
- Consent Center keyboard navigable
- Screen reader labels
- Plain language
- Multi-language
11. Tests:
- Unit: consent check logic, expiry, revocation
- Integration: grant → check → revoke → check
- Integration: break-glass → review
- E2E: user grants consent → sees in center → revokes
12. Security:
- Every consent action audited
- Every check logged
- Only consent owner can revoke own
- Only authorized reviewers can review break-glass
- Immutable audit log
Confirm with demo:
- User grants Health consent for Aga Khan Hospital (medical records, treatment, 1 year)
- Health service calls checkConsent → true
- User revokes → checkConsent → false
- Emergency break-glass by provider → patient notified → reviewer approves
Report files, API, hooks, tests, KPIs.
EXPECTED LAYOUT
Phone — Consent Center:
text
← Consent Center
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Active] [Audit] [Break-glass]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Health
Aga Khan Hospital
• Medical records
• For treatment
• Granted: Jan 15, 2025
• Expires: Jan 15, 2026
[Revoke]
Nairobi Hospital
• Prescriptions
• For referral
[Revoke]
[Revoke all in Health]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Education
UoN
• Academic records
• For employer sharing
[Revoke]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Revoke all consents]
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

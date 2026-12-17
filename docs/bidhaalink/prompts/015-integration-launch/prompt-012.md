# Prompt 012 — - STRUCTURED DATA (JSON-LD):

> Source prompt number: 11. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Final Polish, Integration and Launch from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 25–29.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Structured data (JSON-LD):
- Organization
- LocalBusiness
- MedicalOrganization (Health)
- EducationalOrganization (Education)
- FinancialService (FinTech)
- Event
- JobPosting
- Product
- Service
- Review
- FAQPage
- BreadcrumbList
- Open Graph
- Twitter cards
- Meta descriptions (unique per page)
- Semantic HTML (h1, h2, etc.)
- Fast page load
- Mobile-friendly
- HTTPS
**Content:**
- Unique page titles
- Unique meta descriptions
- Natural keyword optimization
- Quality content

- Internal linking
- External linking (authoritative)
**Local:**
- Location pages
- Local business schema
- Landmark-based descriptions
4. ANALYTICS (privacy-first)
- Plausible or PostHog
- No third-party cookies
- Consent-gated
- Anonymous by default
- Events tracked:
- Page views
- User flows
- Search queries
- Conversions
- Feature usage
- Errors
- Performance
- Custom dashboard
- API for data export
5. SECURITY AUDIT
**OWASP Top 10:**
- A01 Broken Access Control → RBAC + ABAC
- A02 Cryptographic Failures → TLS 1.3, AES-256
- A03 Injection → Prisma (parameterized), input validation
- A04 Insecure Design → threat modeling
- A05 Security Misconfiguration → hardened configs
- A06 Vulnerable Components → Snyk, Dependabot
- A07 Auth Failures → Argon2id, MFA, rate limiting
- A08 Data Integrity → signed webhooks, HMAC
- A09 Logging → full audit log
- A10 SSRF → URL validation
**Penetration Test:**
- Hire external firm
- Fix all findings
- Re-test
**Rate Limiting:**
- Per IP
- Per user
- Per endpoint
- Adaptive (based on abuse patterns)
**Headers:**
- Content-Security-Policy
- Strict-Transport-Security
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Referrer-Policy: strict-origin-when-cross-origin
- Permissions-Policy
**Session:**
- HttpOnly cookies
- Secure flag
- SameSite=Strict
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

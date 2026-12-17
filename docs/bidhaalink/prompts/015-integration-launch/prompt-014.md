# Prompt 014 — - ANCHOR PERSIST ACROSS NAVIGATION

> Source prompt number: 13. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Final Polish, Integration and Launch from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 33–36.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Anchor persist across navigation
- Quote → cross-category bundle → checkout
- Emergency SOS → nearest ER
- Payment via Stripe + M-Pesa
**Load Tests:**
- 10,000 concurrent users
- 100,000 requests/minute
- Database under load
- Search under load
- AI under load
- Feed under load
**Cross-Browser:**
- Chrome, Firefox, Safari, Edge
- iOS Safari, Android Chrome
- Older versions
**Cross-Device:**
- iPhone SE, iPhone 15 Pro Max
- Samsung Galaxy S24
- iPad Mini, iPad Pro
- MacBook Air, Windows laptop
- 4K monitor
9. DOCUMENTATION
**Developer:**
- README (setup, architecture)
- API documentation (OpenAPI/Swagger)
- Storybook (components)
- Data schema docs
- Deployment docs
- Contributing guidelines
**User Guides:**
- Patient guide (Health)
- Student guide (Education)
- Farmer guide (Agriculture)
- Property seeker guide (Real Estate)
- Traveler guide (Travel)
- Event attendee guide (Events)
- Financial user guide (FinTech)
- Driver guide (Automotive)
- Shopper guide (Retail)
- Service user guide (Service)
- Business owner guides (per category)
- Admin guides (per sub-type)
- FAQ
- Video tutorials
**Legal:**

- Privacy policy
- Terms of service
- Cookie policy
- Data processing agreement
- Accessibility statement
- Consent forms
10. DEPLOYMENT
**Infrastructure:**
- Vercel (frontend + API) or self-hosted (AWS, GCP)
- PostgreSQL (Neon, Supabase, self-hosted)
- S3-compatible storage (Cloudflare R2, Backblaze)
- Meilisearch or Typesense
- Mux or Cloudflare Stream (video)
- Mapbox (maps)
- Pusher or Supabase Realtime
- Stripe + M-Pesa + Airtel Money
- Twilio or Africa's Talking (SMS)
- SendGrid or Mailgun (email)
- WhatsApp Cloud API
- OpenAI API
- Sentry (errors)
- Plausible or PostHog (analytics)
**Environments:**
- Production
- Staging
- Development
**CI/CD:**
- GitHub Actions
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

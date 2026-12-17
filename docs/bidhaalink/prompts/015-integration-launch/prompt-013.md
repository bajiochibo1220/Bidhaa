# Prompt 013 — - SHORT-LIVED TOKENS

> Source prompt number: 12. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Final Polish, Integration and Launch from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 29–32.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Short-lived tokens
- Refresh token rotation
- Session revocation
**Secrets:**
- Vault or AWS Secrets Manager
- Rotation
- No secrets in code
- No secrets in logs
6. ACCESSIBILITY
**WCAG AA:**
- Semantic HTML
- ARIA labels
- Keyboard navigation
- Focus indicators
- Skip links
- Color contrast 4.5:1
- Text scaling 200%
- Alt text on images
- Captions on videos
- Transcripts on audio
- Reduced motion
- High contrast
- Dyslexia-friendly font
**Testing:**
- Screen readers (NVDA, JAWS, VoiceOver)
- Keyboard-only
- Voice control
- Color blind
- Zoom 200%
7. INTERNATIONALIZATION (i18n)
**Languages:**
- English
- Swahili
- French
- Arabic (RTL)
- Spanish
- Portuguese
- Hindi
- Chinese
**RTL Support:**

- All layouts mirror
- Icons flip where appropriate
- Numbers stay LTR
**Locale-aware:**
- Dates
- Times
- Numbers
- Currency
- Address format
- Phone format
- Name order
**Translation:**
- All UI strings
- AI responses
- Notifications
- Emails
- SMS
8. TESTING
**Unit Tests (~5,000):**
- Every function, service, hook, utility
**Integration Tests (~1,500):**
- Kernel + category
- Category + feed
- Category + matching
- Category + anchor
- Category + quote
- Shared admin + category
- Cross-category links
**E2E Tests (~500):**
- Register → search → book → pay → review
- Register business → admin provisioned
- Health full flow
- Education full flow
- Agriculture full flow
- Real Estate full flow
- Hospitality full flow
- Travel full flow
- Events full flow
- FinTech full flow
- Automotive full flow
- Retail full flow
- Service full flow
- Cross-category (Education → Technology, Health → Pharmacy, etc.)
- Handoff → disclaimer → return
- Favourites → access → handoff
- Comparison → 3 banks
- AI chatbot in each category context
- Matching → notification → apply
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

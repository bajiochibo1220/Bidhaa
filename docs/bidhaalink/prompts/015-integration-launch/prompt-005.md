# Prompt 005 — INPUT VALIDATION

> Source prompt number: 5. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Final Polish, Integration and Launch from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 9–12.

FEATURES AND EXACT REQUIREMENTS TO BUILD:
Input validation
•
Output encoding
•
SQL injection prevention (Prisma)
•
XSS prevention
Infrastructure Security:
•
WAF (Web Application Firewall)
•
DDoS protection
•
Rate limiting
•
IP allowlisting (admin)
•
VPN for internal tools
•
Secrets management (Vault)
•
Regular security audits
•
Penetration testing
•
Bug bounty
Accessibility Posture
WCAG AA Compliance:
•
Semantic HTML
•
ARIA labels
•
Keyboard navigation
•
Focus indicators
•
Skip links
•
Color contrast (4.5:1)
•
Text scaling (200%)
•
Alt text on images
•
Captions on videos
•
Transcripts on audio
•
Reduced motion option
•
High contrast mode
•
Dyslexia-friendly font
•
Sign language videos
Screen Reader:
•

NVDA, JAWS, VoiceOver
•
Announces page changes
•
Announces form errors
•
Announces dynamic content
Keyboard:
•
All actions keyboard-accessible
•
Tab order logical
•
Escape closes modals
•
Enter activates
•
Arrow keys navigate
Voice:
•
Voice search
•
Voice commands
•
Voice input on forms
Cognitive:
•
Plain language
•
Icons + labels
•
Consistent patterns
•
No time pressure
•
Save progress
SEO Posture
Technical SEO:
•
XML sitemap
•
robots.txt
•
Canonical URLs
•
Hreflang (multi-language)
•
Structured data (JSON-LD)
•
Open Graph
•
Twitter cards
•
Meta descriptions
•
Semantic HTML
•
Fast page load

•
Mobile-friendly
•
HTTPS
Content SEO:
•
Unique page titles
•
Unique meta descriptions
•
Keyword optimization (natural)
•
Quality content
•
Internal linking
•
External linking (authoritative)
Local SEO:
•
Location pages
•
Local business schema
•
Google Business Profile integration
•
Landmark-based descriptions
Structured Data:
•
Organization
•
LocalBusiness
•
MedicalOrganization (Health)
•
EducationalOrganization (Education)
•
FinancialService (FinTech)
•
Event
•
JobPosting
•
Product
•
Service
•
Review
•
FAQPage
•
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

# Prompt 018 — POST-LAUNCH MONITORING:

> Source prompt number: 17. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Final Polish, Integration and Launch from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 43–46.

FEATURES AND EXACT REQUIREMENTS TO BUILD:
Post-Launch Monitoring:
text
Live Monitoring · 15 Nov 2025
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Uptime: 99.98%
Active Users: 12,456
Requests/min: 45,678
Error Rate: 0.08%
P95 API: 245ms
P95 AI first-token: 720ms
P95 Search: 268ms
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Top Categories (today):
1. Health — 34,567 views
2. Education — 23,456 views
3. FinTech — 18,234 views
4. Agriculture — 15,678 views
5. Retail — 12,345 views
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Alerts: None
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Cross-Category Link Validation:
text
Cross-Category Links · Validation
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Total links tested: 156
Passing: 156 3
Failing: 0
Sample validations:
Education → Technology
"4GB RAM Lenovo laptop" → 14 businesses
Health → Pharmacy
"Medications" → 56 pharmacies
Agriculture → FinTech
"Crop insurance" → 34 insurers
Real Estate → Home Improvement
"Cleaning" → 78 businesses
Events → Media
"Photography" → 56 photographers
Travel → Hospitality
"Hotels" → 234 hotels
Automotive → FinTech
"Auto insurance" → 24 insurers
Retail → FinTech
"BNPL" → 12 providers
Anchor persistence: 100% 3
Quote bundling: 100% 3
Return-to-context: 100% 3
EXPECTED FUNCTIONALITY
•
All 20 categories live
•
All shared admins working
•
All cross-category links functional
•
Performance budgets met
•

Security audit passed
•
Accessibility compliant
•
Multi-language working
•
SEO configured
•
Analytics tracking
•
Documentation complete
•
Deployment successful
•
Monitoring active
•
Launch checklist 100% green
KPIs
Technical:
•
Lighthouse mobile: ≥ 90
•
Lighthouse desktop: ≥ 95
•
API uptime: ≥ 99.9%
•
Error rate: ≤ 0.1%
•
P95 API: ≤ 300ms
•
P95 AI: ≤ 800ms
•
P95 search: ≤ 300ms
•
Tests passing: 100%
•
Critical security issues: 0
•
WCAG AA: 100%
Product:
•
Categories live: 20/20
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

# Prompt 026 — - KPIS: CROPS ACTIVE, LIVESTOCK COUNT, HARVEST EXPECTED, SALES

> Source prompt number: 23. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

THIS SEASON, ALERTS
OBJECTIVE: Build the following bounded part of Agriculture and Farming from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 47–49.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- KPIs: crops active, livestock count, harvest expected, sales this season, alerts
- Weather alerts
- Disease alerts
- Market prices
- Recent activity
- Today's tasks
3. /agriculture/admin/cooperative/dashboard
- KPIs: members, shares, contributions, distributions, meetings
- Shared equipment status
- Bulk sales progress
- Recent activity
4. FARM ADMIN PAGES
- plots — CRUD
- crops — CRUD, progress tracking, yield recording
- livestock — CRUD, health records, production
- inputs — log inputs used
- equipment — owned equipment, maintenance, rent out
- harvest — record, list for sale
- sales — active listings, buyer inquiries, mark as taken
- weather — configure preferred weather systems, forecasts, alerts
- disease — AI Agronomist reports, history, order treatments
- extension — advisories, training, message officer
- loans — view available, apply, repayments
- insurance — crop, livestock, policies
- certifications — view, apply, track
- requirements/templates — manage templates for crops/plots
- business-links — external system links, supplier links, analytics
- handoffs — manage handoffs for large farms
- settings
5. COOPERATIVE ADMIN PAGES
- members — CRUD, member profiles
- shares — issue, transfer, value
- contributions — track money, produce, labor
- distributions — distribute proceeds
- equipment — shared equipment booking
- bulk-sales — aggregate produce, negotiate
- meetings — schedule, agenda, attendance, minutes
- votes — proposals, voting, results
- training — schedule, attendance, materials
- certifications — group certifications
- settings
6. CASCADING ADMIN ENGINE
- Super Admin creates ONLY top-level admins
- Each top-level admin creates their own sub-admins

- Every role type has ONE dashboard layout (replicated)
- Visibility inherited downward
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

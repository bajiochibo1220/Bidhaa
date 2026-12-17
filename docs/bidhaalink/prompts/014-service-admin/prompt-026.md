# Prompt 026 — - TRAINER ASSIGNMENT

> Source prompt number: 23. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Service Admin - Shared Across Seven Categories from scratch, in the new
BidhaaLink monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 47–50.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Trainer assignment
- Membership signup
- Package redemption
- Attendance tracking
Professional:
- Consultation booking
- Client intake
- Engagement letter
- Time tracking
- Billing
Media:
- Brief intake
- Quote
- Kickoff
- Draft delivery
- Revision rounds
- Final delivery + license
6. STAFF MANAGEMENT:
- Add staff (name, role, specializations, certifications, availability)
- Per-staff schedule
- Per-staff services
- Per-staff ratings
- Per-staff earnings
- Staff-specific analytics

7. AVAILABILITY MANAGEMENT:
- Weekly schedule per staff
- Blocked times
- Holidays
- Emergency slots
- Overbooking rules
- Multi-staff coverage
8. CASCADING ADMIN:
- Super Admin creates:
- Service Manager (per service type)
- Location Manager (per location)
- Staff Manager
- Booking Manager
- Customer Service Manager
- Marketing Manager
- Finance Officer (view-only, private)
- Each creates own sub-admins
- Every role type replicated
- No sideways visibility
9. FINANCE PRIVACY:
- Finance visible only to Super Admin
- No Finance Admin role
10. PACKAGES AND MEMBERSHIPS:
- Create packages (e.g., 10-session package)
- Create memberships (monthly/annual)
- Track client memberships
- Auto-renew
- Redemption tracking
11. PROMOTIONS:
- Discount codes
- Seasonal promotions
- First-time customer discount
- Referral program
- Loyalty rewards
12. ANALYTICS:
Category-specific metrics:
- Beauty: Top stylists, service popularity, no-show rate
- Food: Table turnover, average party size, peak hours
- Home Improvement: Quote conversion, job duration
- Hardware (contractor): Project profit, on-time %
- Sports: Class attendance, membership retention
- Professional: Billable hours, engagement win rate
- Media: Project revisions, on-time delivery
13. HANDOFF MANAGEMENT:
- Book Online → booking system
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

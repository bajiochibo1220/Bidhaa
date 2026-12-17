# Prompt 011 — 3. HOME IMPROVEMENT & SERVICES (CLEANING, PLUMBING, ELECTRICAL,

> Source prompt number: 10. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

RENOVATION, SECURITY,
OBJECTIVE: Build the following bounded part of Service Admin - Shared Across Seven Categories from scratch, in the new
BidhaaLink monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 18–19.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
3. HOME IMPROVEMENT & SERVICES (cleaning, plumbing, electrical, renovation, security,
pest control, gardening)
Extra service fields: jobType (repair/install/renovate/maintain), materialsIncluded,
materialsExcluded, serviceArea, warranty, emergency24h, licenseType,
insuranceCoverage, teamSizeRequired
Booking flow: describe job → upload photos → site visit request → quote → approval →
schedule → work → completion
Staff: Individual providers (plumbers), teams (renovation crews)
Compliance: contractor license, insurance, worker safety
Special features: site visits, quotes, milestones, emergency response
4. HARDWARE & CONSTRUCTION (contractor side)

Extra service fields: contractType (fixed/estimate), projectScope, materialsResponsibility,
licenseType, insurance, subcontractors, milestoneBilling
Booking flow: brief → site visit → estimate → contract → milestones → completion
Staff: Project managers, subcontractors
Compliance: contractor license, insurance, safety
Special features: milestone billing, project timeline, subcontractor management
5. SPORTS & FITNESS (gym, personal trainer, yoga, coaching, sports academy)
Extra service fields: classType, level (beginner/intermediate/advanced),
trainerCertification, equipmentProvided, groupOr1on1, membershipOptions,
trialAvailable, duration
Booking flow: class/trainer → date → time → confirm (or membership signup)
Staff: Trainers, Instructors (each with specializations + schedules)
Compliance: trainer certifications, safety equipment, insurance
Special features: class schedules, memberships, packages, trainer booking
6. PROFESSIONAL SERVICES (legal, accounting, consulting, HR, marketing, architecture,
engineering)
Extra service fields: hourlyRate or projectBased, confidentiality, licenseType,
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

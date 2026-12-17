# Prompt 008 — GENDER STRING?

> Source prompt number: 7. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Health from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 13–15.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
gender String?
insuranceAccepted String[]
priceRange String?
bio String? @db.Text
status String @default("active")
createdAt DateTime @default(now())
facility Facility @relation(fields: [facilityId], references: [id], onDelete: Cascade)
department Department? @relation(fields: [departmentId], references: [id])
@@index([facilityId])
@@index([departmentId])
@@index([specialty])
}
model Service {
id String @id @default(cuid())
facilityId String
departmentId String?
name String
description String? @db.Text
duration Int? // in minutes
price Int? // in smallest currency unit
currency String @default("KES")
priceVisibility String @default("public")
preparation String? @db.Text
whatToExpect String? @db.Text
risks String? @db.Text
benefits String? @db.Text
alternatives String? @db.Text
requirements String[] // array of requirement template IDs
videoUrl String?
images String[]
relatedServices String[]
similarServices String[]
status String @default("active")
createdAt DateTime @default(now())
facility Facility @relation(fields: [facilityId], references: [id], onDelete: Cascade)
department Department? @relation(fields: [departmentId], references: [id])
@@index([facilityId])
@@index([departmentId])
}
model Technology {
id String @id @default(cuid())
facilityId String
departmentId String?
name String
category String
description String? @db.Text
conditionsTreated String[]
howItWorks String? @db.Text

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

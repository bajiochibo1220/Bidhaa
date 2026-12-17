# Prompt 001 — THE KERNEL — DEEP DESCRIPTION

> Source prompt number: 1. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 1–2.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
THE KERNEL — DEEP DESCRIPTION
PART 1 — WHAT THE KERNEL IS
The One Truth
The kernel is the shared foundation of the entire platform. It is built once. Every category
inherits it. Nothing is ever duplicated. Nothing is ever rebuilt per category.
Think of the kernel like the foundation, plumbing, and electrical system of a building:
•
The building has many tenants (20 categories)
•
Each tenant fits out their own space (category-specific UI, data models, workflows)
•
But all tenants share: the foundation, plumbing, electricity, elevators, security,
lobby, mail room, parking
•
Nobody builds their own elevator. Nobody digs their own well. Nobody installs their
own power plant.

That is the kernel. It is the shared infrastructure that makes every category work.
Why the Kernel Matters
Without a kernel:
•
20 categories each build their own identity system → 20 user tables → users need 20
accounts
•
20 categories each build their own wallet → 20 payment systems → money is
fragmented
•
20 categories each build their own inbox → 20 message streams → users are
overwhelmed
•
20 categories each build their own AI → 20 AIs → impossible to maintain
•
20 categories each build their own search → 20 indexes → inconsistent results
•
Code duplication is 20x. Bugs are 20x. Cost is 20x. Speed is 1/20th.
With a kernel:
•
One identity system → one account → one user everywhere
•
One wallet → one balance → one payment system
•
One inbox → one message stream → one place to talk to anyone
•
One AI → one bot → context-aware across all categories
•
One search → one index → consistent results everywhere
•
Code is written once. Bugs are 1x. Cost is 1x. Speed is 20x.
The kernel is the single greatest architectural decision. It is the difference between 20
apps and one platform.
The Kernel's Role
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

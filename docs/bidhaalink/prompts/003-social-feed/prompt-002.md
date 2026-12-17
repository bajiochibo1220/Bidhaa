# Prompt 002 — THE USER CONTROLS WHAT THEY SEE.

> Source prompt number: 2. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 2–3.

FEATURES AND EXACT REQUIREMENTS TO BUILD:
2. Category-aware.
Every other platform is a single-category feed. Ours has a 20-category filter at the top. One
tap filters the feed to only Health, only Education, only Beauty, only Events, only FinTech.
The user controls what they see.
3. Commerce-native.
On Instagram, you scroll, you like, you leave. You go to a separate "shop" tab to buy. On our
feed, every business card has commerce actions built in. Add to cart. Book. Apply. Buy
ticket. View property. Let's talk. No leaving the feed. No separate shop. Transaction
happens inline.
4. Business + User mixed.
Every platform treats businesses and users differently. Some are business-only (LinkedIn),
some are user-only (TikTok). Ours mixes both — a friend's photo next to a hospital's free
screening announcement next to a shop's product next to an employer's job post. Both are
first-class citizens.
5. Calm, not addictive.
TikTok is engineered for maximum dopamine. Facebook for maximum time-on-platform.
Ours is engineered for respect. No infinite scroll traps. No dark patterns. No manipulation.
The user gets what they need and can leave feeling good.
6. Verified-first.
Every business has a prominent 3 badge. Users always know they are dealing with a real,
verified business.
7. Location-smart.
The Nearby feed uses landmarks ("near Safaricom House"), not just coordinates. Because
in most of the world, people navigate by landmarks, not addresses.
8. Knowledge-mixed.
A health tip can appear next to entertainment next to a course announcement next to a
product. Users learn while they scroll.
9. Distinct visual identity.
Our cards have a signature look. Not copied from any platform. The card anatomy is
consistent across every content type, but each type has its own flavor.
10. Never-lost navigation.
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

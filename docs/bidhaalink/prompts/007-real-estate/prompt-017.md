# Prompt 017 — n PROPERTY n

> Source prompt number: 13. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Real Estate and Property from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 28–31.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
n Prime Homes 3 · 2h n
n PROPERTY n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n [Property image carousel] n
n n
n 3-Bed Apartment · Kilimani n
n KES 45M · 3 bed · 2 bath n
n l Available n
n n
n [ View] [ Talk] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n 234 18 89 n 45 n
n Save to Favourites n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Phone — AI Property Search:
text
← AI Assistant
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
You: Find 3-bedroom apartments
in Kilimani under 50M
AI: Here are matching properties:
1. 3-Bed Apartment
Kilimani · KES 45M
180 sqm · Near Yaya Centre
l Available
[View] [Contact Agent]
2. 3-Bed Apartment
Kilimani · KES 48M
195 sqm · Near Prestige Plaza
l Available
[View] [Contact Agent]
3. 3-Bed Townhouse
Kilimani · KES 49M
[View] [Contact Agent]
Want me to compare them?
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn

[Type a message...]
Phone — Quote with Cross-Category Items:
text
← Quote · 3-Bed Kilimani
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Property: KES 45,000,000
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Requirements:
• Moving · MoveIt KES 45,000
• Cleaning · CleanCo KES 8,000
• Furniture · HomePlus KES 250,000
• Insurance · InsureCo KES 120,000
Subtotal: KES 423,000
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Legal:
• Conveyancing · LawFirm KES 250,000
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
TOTAL: KES 45,673,000
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Pay with wallet]
[Pay with mortgage]
[Finance]
[Book everything]
EXPECTED FUNCTIONALITY
•
Content flows to feed
•
Active/Taken status in feed
•
Requirement links work
•
Quote builds with cross-category items
•
AI search works
•
Matching fires notifications
•
Comparison works
KPIs
•
Content posted: ≥ 30% of agents
•
Feed engagement: ≥ 5%
•
Requirement link: ≥ 20%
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

# Prompt 013 — CONFIRMATION:

> Source prompt number: 11. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Travel and Leisure from scratch, in the new BidhaaLink monorepo. This is
a real implementation task, not a documentation rewrite. Original source pages: 20–23.

FEATURES AND EXACT REQUIREMENTS TO BUILD:
Same pattern.
TESTS:
- Integration: each page loads
- E2E: search → destination → package → book → confirmation
- E2E: handoff → disclaimer → return
- E2E: visa guidance works
CONFIRMATION:
Report files, pages, tests, KPIs, screenshots.
EXPECTED LAYOUT
Phone — Travel Homepage:
text
Nairobi EN
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[ Search destinations, packages...]
[Safari][Beach][Adventure][Cultural]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Featured destinations See all →
[Card] [Card] [Card]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Featured packages See all →
[Card] [Card] [Card]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Safari packages See all →
[Card] [Card] [Card]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Beach holidays See all →
[Card] [Card] [Card]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[ ][ ][ ][ ][ ]
Phone — Package Detail:
text
← 7-Day Kenya Safari 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Cover photo]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
7-Day Kenya Safari
Masai Mara · Amboseli · Lake Nakuru
7 days · KES 250,000/person
[Inquire] [ Save]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Itinerary][Inclusions][Photos][Reviews][Requirements]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Day 1: Nairobi → Masai Mara
Day 2-3: Masai Mara game drives
Day 4: Lake Nakuru
Day 5-6: Amboseli
Day 7: Return to Nairobi
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Inclusions:
3 Accommodation
3 All meals
3 Game drives
3 Park fees
3 Transport in 4x4
Exclusions:
7 International flights
7 Visa
7 Travel insurance

7 Tips
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Requirements:
• Passport
[Government] →
• Visa
[Visa services (12)] →
• Travel insurance
[FinTech (34)] →
• Luggage
[Retail (56)] →
• Safari clothing
[Clothing (78)] →
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Inquire about this package]
Phone — Visa Guidance:
text
← Visa Guidance
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Your nationality: [Kenya n]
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

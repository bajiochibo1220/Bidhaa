# Prompt 035 — 2.3 KM · 4.6H

> Source prompt number: 31. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Service Admin - Shared Across Seven Categories from scratch, in the new
BidhaaLink monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 67–71.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
2.3 km · 4.6H
Haircut from KES 1,500
Slots: Sat 11:00, Sun 3:00
[Book] [View]
3. Beauty Bar (Parklands)
3.1 km · 4.9H
Haircut from KES 3,000
Slots: Sat 9:00
[Book] [View]
Which one?
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Type a message...]
Phone — AI Cross-Sell (Beauty):
text
← AI Assistant
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
You: What goes well with a
haircut?
AI: Complete your look:
1. Deep Conditioning
KES 800 · +30 min
[Add to booking]
2. Facial Treatment
KES 2,500 · 45 min
[Book now]
3. Manicure
KES 1,500 · 45 min
[Book now]

Bundle price (all 3 + haircut):
Original: KES 7,300
Bundle discount (15%): KES 6,205
[Add all to booking]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Type a message...]
Phone — AI Restaurant Booking:
text
← AI Assistant
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
You: Romantic dinner for 2
in Westlands this Friday
AI: Here are matching restaurants:
1. Fogo Gaucho
Brazilian · KES 3,500/person
4.8H · Westlands
Slots: Fri 7:00 PM, 8:30 PM
3 Romantic ambiance
3 Alcohol available
[Reserve] [View]
2. Sankara Nairobi
Fine Dining · KES 5,000/person
4.9H · Westlands
Slots: Fri 7:30 PM
3 Rooftop view
[Reserve] [View]
3. About Thyme
Continental · KES 4,000/person
4.7H · Westlands
Slots: Fri 6:30 PM, 8:00 PM
[Reserve] [View]
Want to compare menus?
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Type a message...]
Phone — AI Contractor Quote:
text
← AI Assistant
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
You: I need a kitchen renovation
quote
AI: Let me help. A few questions:
1. Kitchen size (sqm)?
2. What needs to change?
n Cabinets
n Countertops
n Appliances
n Flooring
n Plumbing
n Electrical
3. Budget range?
4. Timeline?
You: 15 sqm. Cabinets + countertops
+ flooring. Budget 500k-800k.
Timeline 6 weeks.
AI: Based on your requirements:
Estimated cost breakdown:
• Cabinets: KES 300,000
• Countertops: KES 150,000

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

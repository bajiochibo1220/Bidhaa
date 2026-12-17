# Prompt 036 — - BUY TICKET → TICKET IN ACCOUNT

> Source prompt number: 30. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 74–77.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Buy ticket → ticket in account
E2E:
- Full purchase flow from feed
- Full booking flow from feed
- Full application flow from feed
- Full handoff flow (large institution)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CONFIRMATION
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Report:
1. All commerce actions work
2. Cart works
3. Let's talk works with context
4. Book, apply, buy, view all work
5. Checkout works
6. Handoff integration works
7. Tests pass
8. Screenshots
EXPECTED LAYOUT
Phone — Cart:
text
← Cart (3 items)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
TechHub Ltd
Lenovo ThinkPad 45,000
Qty: [-] 1 [+] [ ]
Flash drive 8GB 1,200
Qty: [-] 1 [+] [ ]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Aga Khan Hospital
Consultation 3,000
Qty: [-] 1 [+] [ ]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Subtotal: KES 49,200
Delivery: KES 500
Tax: KES 7,456
TOTAL: KES 57,156
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn

[Checkout]
Phone — Let's Talk (from product card):
text
← TechHub Ltd 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnn
n [Product thumbnail] n
n Lenovo ThinkPad 4GB n
n KES 45,000 n
nnnnnnnnnnnnnnnnnnnnnnnnnnn
You: Hi, I'm interested in
this Lenovo ThinkPad. Can
you tell me more?
2:30 PM
TechHub: Hello! Yes, it's
in stock. Would you like
delivery or pickup?
2:35 PM
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Type a message...]
EXPECTED FUNCTIONALITY
•
Add to cart instant (≤ 1s)
•
Cart persists across sessions
•
Let's talk opens DM with card context
•
Booking flow complete
•
Application flow complete
•
Checkout works across multiple businesses
•
Confirmations sent per item
•
Handoff flow works with disclaimer
•
Return-to-context works
KPIs
•
Cart add: ≤ 1s
•
Let's talk context preserved: 100%
•
Checkout completion: ≥ 70%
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

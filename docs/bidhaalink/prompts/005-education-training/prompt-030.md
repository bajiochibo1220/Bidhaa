# Prompt 030 — SALARY: KES 80K-250K/MO

> Source prompt number: 25. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Education and Training from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 50–53.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Salary: KES 80k-250k/mo
Alumni: 92% employed
Scholarship available 3
[View] [Apply]
2. BSc Software Engineering
Strathmore University
Cut-off: B+ 3
Fees: KES 280k/year
[View] [Apply]
Phone — AI Course Tutor (Guardrail):
text
← AI Course Tutor
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
You: Explain Dijkstra's
algorithm
AI: Dijkstra's algorithm
finds the shortest path...
[detailed explanation]
[example]
[source citation]
You: Write my assignment
on Dijkstra
AI: I cannot write your
assignment for you — that
would violate academic
integrity. But I can help
you understand the topic
and structure your thoughts.
Shall I explain the key
points you should cover?
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Type a message...]
Phone — Quote with Cross-Category Items:
text
← Quote
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
BSc Computer Science
University of Nairobi
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Tuition:
Semester 1: KES 120,000
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Requirements:
• Laptop · TechHub 45,000

• Flash · CompuWorld 1,200
• Calc · Stationery 2,500
• Lab coat · MedCloth 3,500
• Textbook · BookStore 6,500
Subtotal: KES 58,700
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Hostel: KES 35,000
Insurance: KES 8,000
Transport: KES 12,000
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Scholarship: -KES 100,000
HELB: -KES 50,000
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
TOTAL: KES 83,700
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Pay with wallet]
[Pay with M-Pesa]
[Finance]
[Book everything]
EXPECTED FUNCTIONALITY
•
Career Advisor produces correct recommendations
•
Attachment Finder matches
•
Scholarship Matcher matches
•
Job Matcher matches
•
Course Tutor refuses assignments
•
Requirement templates work
•
Quote builds with cross-category items
•
Notifications fire
•
Course requirements link to businesses
KPIs
•
Career Advisor completion: ≥ 60%
•
Match relevance: ≥ 85%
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

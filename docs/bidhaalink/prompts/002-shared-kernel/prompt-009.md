# Prompt 009 — WHAT IT CONTAINS

> Source prompt number: 9. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 11–13.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Users should never feel lost. Every page should have breadcrumbs, back button, command
palette, related content, state preservation.
What It Contains
•
AppShell — responsive (phone, tablet, desktop)
•
TopBar — logo, search, notifications, messages, help, profile
•
BottomNav (phone) — 5 slots, icon + label, role-aware
•
Sidebar (desktop) — 260px, collapsible, sections, active states
•
Breadcrumbs — auto-generated, clickable
•
Contextual back button — shows destination
•
Command palette — Cmd+K, search everything
•
Internal history — last 50 pages
•
Where-can-I-go panel — compass icon
•
Deep links — every state has URL
•
State preservation — scroll, filters, tabs, forms
•
Return-to-context — after external, payment, modal
•
Anchor window — persistent context
3.12 Icons — The One Icon System
What It Is
One set of icons. Universal digital actions only. Full words for concepts.
Why It Matters
Not everyone knows what a tooth icon means. Everyone understands "Dental." So icons
only for universal actions, words for everything else.
What It Contains
Universal icons: Like, Comment, Save, nn Share, n More, Notifications,
Messages, Search, Home, Create, Profile, Cart, Calendar/Book,
Note/Apply, Ticket, Read, Let's Talk, 3 Verified, Live, Public, Private,
Friends, ← Back, Favourites.
Words for concepts: Dental, Eye, Mental Health, Cardiology, Laboratory, Pharmacy,
Radiology, Forms, Patients, Courses, Scholarships, Attachments, Requirements, etc.
3.13 AI Chatbot — The One AI
What It Is
One AI. Context-aware. All categories. It knows where you are, what you're doing, and what

you need.
Why It Matters
Users should not need 20 AIs. They need one AI that understands everything and adjusts to
context.
What It Contains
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

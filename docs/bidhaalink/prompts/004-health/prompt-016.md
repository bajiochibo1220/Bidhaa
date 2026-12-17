# Prompt 016 — - USES KERNEL SEARCH WITH HEALTH FILTERS

> Source prompt number: 14. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Health from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 28–30.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Uses kernel Search with Health filters
- Filters: distance, price, rating, availability, insurance, language, gender, telehealth, home
visit, emergency, accessibility, free, walk-in, verification, specialty
- Natural language: "hospital near Safaricom"
- AI symptom search: "chest pain" → results + SOS banner
3. /health/facility/[id] — Facility public profile
Header:
- Logo, cover, name, type, verification badge
- Rating, distance, open/closed
- Languages, insurance accepted, price visibility
- Quick actions: Book (if enabled), Call, Message, Directions, Save to Favourites
- Status chips: Open now | Emergency | Telehealth | Free services
Tabs:
1. About — vision, mission, history, leadership (public bios), welcome video, virtual tour,
external links
2. Departments — links to each department
3. Services — links to each service
4. Doctors — public provider bios
5. Technologies — public descriptions
6. Reviews — verified reviews + facility responses
7. Photos — gallery
8. Jobs — job vacancies
9. Requirements — inline links to businesses
10. Insurance & Payment — accepted insurance, payment methods, financial aid
11. Handoffs — Quick Actions: Patient Portal, Book Appointment, Lab Results,
Telehealth, Health Records, Insurance Claims, Prescription Refill
12. Contact — phone, email, WhatsApp, address with landmarks, map, directions, visiting
hours, emergency contact

Sticky bottom: Book Appointment
Anchor window (if requirements exist)
4. /health/facility/[id]/department/[deptId] — Department public profile
- Hero with head of department
- Welcome video (if provided)
- Mission and scope
- Services list (links to service pages)
- Providers list (links to provider pages)
- Technologies (links)
- Reviews
- FAQs
- Requirements section (with inline links to businesses)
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

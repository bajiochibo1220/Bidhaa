# Prompt 033 — - "BLOOD PRESSURE MONITOR" → PHARMACIES, TECH STORES

> Source prompt number: 28. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Health from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 60–61.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- "blood pressure monitor" → pharmacies, tech stores
- "wheelchair" → medical equipment suppliers, hardware stores
- "medical transport" → ambulance services, medical transport
- Condition → Care team
- "cancer" → oncologists, radiation, nutritionists, counselors, wigs, support groups,
transport
- Referral matching
- Find partner facility by capability, distance, availability, insurance
4. HEALTH REQUIREMENT TEMPLATES (150+):

[Same list as Prompt 34]
5. QUOTE INTEGRATION:
- Treatment plan → quote
- Prescription → quote
- Service requirements → quote
- Cross-category (medications + transport + equipment + insurance)
- One payment, one confirmation
6. NOTIFICATION INTEGRATION:
- New specialist joins → notify patients with matching needs
- New facility opens → notify nearby users
- Price drop on medication → notify patients
- Free service announcement → notify nearby users
- Health warning → notify area users
- Health camp → notify area users
- New business partner → notify patients with open requirements
7. CROSS-CATEGORY EXAMPLES TO TEST:
- Health Service → Transport (Automotive)
- Health Service → Accommodation (Hospitality)
- Health Prescription → Pharmacy
- Health Surgery → Home Care (Home Improvement)
- Health Requirement → Insurance (FinTech)
- Post-chemo → Wig (Beauty)
- Herbal medicine → Agriculture + Alternative Medicine
8. EMERGENCY INTEGRATION:
- SOS → nearest ER list → call + share location
- Ambulance request → dispatch → live tracking
- Emergency transfer → pre-notification → ambulance → records pushed
- Break-glass access → log + review
9. AI CHATBOT IN HEALTH CONTEXT (test cases):
- "chest pain" → SOS + cardiologists + ERs
- "diabetes care team" → full list
- "BP monitor for home" → 18 businesses
- "nearest hospital to Safaricom" → landmark search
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

# Prompt 018 — 2. COMMERCE ACTIONS:

> Source prompt number: 14. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Hospitality and Accommodation from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 31–33.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- ReviewHighlight → UserPostCard (guest review)
- DestinationHighlight → ArticleCard

2. COMMERCE ACTIONS:
- Property → View, Book, Let's talk
- Room Promotion → Book, Talk
- Special Offer → Book, Talk
- Event → RSVP, Talk
3. CROSS-CATEGORY FROM FEED:
- Hotel card requirements → Anchor Window
- Airport transfer, tours, dining, spa, etc.
4. NOTIFICATIONS:
- Special offer → interested users notified
- Price drop on favourite → user notified
- New property in saved area → user notified
- Event announcement → followers notified
5. AI CAPABILITIES:
- Find stays by natural language
- Compare two hotels side-by-side
- Recommend based on trip type (business, family, romantic, budget)
- Neighborhood insights (attractions, restaurants, safety)
- Seasonal price advice
- Suggest nearby attractions
- Estimate total cost (including taxes, extras)
6. MATCHING:
- Property → Guest (property listed → matching travelers)
- Guest → Property (guest posts requirements → matching properties)
- Requirement → Service
- Event → Hotel (conference attendees → matching hotels)
- Favourite → Alert (user favourites a hotel → notified on special offers)
7. REQUIREMENT TEMPLATES (30+):
Airport transfer → Automotive, Travel
Tours → Travel, Events
Dining → Food & Dining
Spa → Beauty
Shopping → Retail
Medical → Health
Currency exchange → FinTech
Travel insurance → FinTech
Luggage → Retail
Clothing → Clothing & Footwear
8. QUOTE INTEGRATION:
- Hotel stay + airport transfer + tours + dining + spa = one quote
- One checkout
9. AI TEST CASES:
- "hotel in Mombasa under KES 10k with pool" → matching hotels
- "Compare Serena and Voyager" → side-by-side
- "Find a hotel near JKIA for one night" → landmark search
- "Family-friendly hotel in Diani" → matching properties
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

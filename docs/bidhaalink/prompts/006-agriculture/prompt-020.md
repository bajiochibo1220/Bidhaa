# Prompt 020 — - SEARCH: "SEARCH CROPS, SEEDS, EQUIPMENT, PRODUCE, WEATHER

> Source prompt number: 18. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

SYSTEMS"
OBJECTIVE: Build the following bounded part of Agriculture and Farming from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 34–36.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Search: "Search crops, seeds, equipment, produce, weather systems"
- Quick chips: Near me | Weather | Inputs | Equipment | Buyers | Systems
- Featured farms rail
- Produce for sale rail (Active/Taken status)
- Equipment for rent rail
- Input suppliers rail

- Weather alerts banner
- Disease alerts banner
- Market prices widget (live)
- Featured external systems rail
- Cooperatives rail
- Articles grid
- Jobs rail (farm jobs)
- My Requirements (active farm requirements with quick links)
- Recommended for you (AI)
- Footer
2. /agriculture/search — Search
- Filters: distance, crop, region, price, availability, certification, organic, coop
- Natural language: "tractors near Kisumu"
- AI search
3. /agriculture/weather — Weather Prediction Hub (KILLER PATTERN)
- Search "weather prediction [month/region]"
- Returns verified weather systems
- Each entry: name, link, description, coverage, 3 badge, rating, users count
- Click → external disclaimer → redirect
- Save preferred systems to Favourites
- Compare systems
- Reviews
4. /agriculture/disease — Disease Detection Hub
- Same structure as weather
- Verified disease systems
- AI Agronomist direct access
- Report a disease (upload photo, symptoms)
- View recent reports in your area
- Save preferred systems
5. /agriculture/market-prices — Market Price Hub
- Verified market price systems
- Current prices for common crops
- Price trends (chart)
- Regional prices
- Best markets for your crop
6. /agriculture/produce — Produce Marketplace
- List produce for sale
- Filters: crop, quantity, quality, price, location, availability
- Active (green) / Taken (gray) status
- Grouped: Active at top, Taken collapsed below
- Contact seller (Let's Talk)
- Save to Favourites
7. /agriculture/equipment — Equipment Marketplace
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

# Prompt 010 — - QUICK CHIPS: BUY | RENT | LAND | COMMERCIAL | NEAR ME

> Source prompt number: 8. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Real Estate and Property from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 15–18.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Quick chips: Buy | Rent | Land | Commercial | Near me
- Featured properties rail (Active/Taken status)
- New listings rail
- Price drops rail
- Land for sale rail
- Commercial spaces rail
- Neighborhood highlights
- Articles grid
- Recommended for you
2. /real-estate/search — Search
- Filters: type, listing type, price, bedrooms, bathrooms, size, location, amenities, status
- Natural language: "3-bedroom in Kilimani under 50k"
- Map view (pins)
- List view
- Grid view

3. /real-estate/property/[id] — Property detail
- Image carousel + video + virtual tour
- Title, price, size, bedrooms, bathrooms
- Status: Available (green dot) / Taken (gray) / Reserved (amber) / Sold
- Amenities
- Location with landmarks ("near Sarit Centre")
- Map
- Agent info + contact
- [Request Viewing] [Let's Talk] [ Save to Favourites]
- Handoffs (if large agency): Property Management Portal, Tenant Portal, etc.
- Similar properties
- Market insights
4. /real-estate/plot/[id] — Plot detail
- Title deed status
- Zoning
- Utilities
- Landmarks
- Status: Available / Taken / Reserved / Sold
5. /real-estate/agent/[id] — Agent profile
- Bio, ratings, listings count
- Active listings
- Recent sales
- Contact
6. /real-estate/agency/[id] — Agency profile
- About, team, portfolio
- Active listings
- Handoffs (Property Management Portal, Tenant Portal, etc.)
- Contact
7. /real-estate/neighborhood/[id] — Neighborhood page
- Overview
- Available properties
- Schools, hospitals, malls nearby
- Market data
8. /real-estate/viewings — My viewings
9. /real-estate/favourites — Saved properties, plots, agents
ACTIVE/TAKEN UI:
- Green blinking dot for "Available"
- Gray "Taken" text
- Amber "Reserved"
- Crossed-out "Sold"
- Grouped sections: Active at top, Taken collapsed
- Filter: "Show only active" default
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

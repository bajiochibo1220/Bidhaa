# Prompt 042 — - EMERGENCY, HOME VISIT, DELIVERY

> Source prompt number: 35. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 66–68.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Emergency, home visit, delivery
- Defined by administrative, geographic, or landmark
- Visualized on map
8. Hooks:
- useLocation() — user's current location
- useLandmarks(query) — search landmarks
- useNearby(landmarkId) — find entities near landmark
- useAdministrativeAreas(parentId) — hierarchy browse
- useDirections(from, to)
9. API:
- GET /api/location/hierarchy
- GET /api/location/landmarks
- POST /api/location/reverse-geocode
- POST /api/location/forward-geocode
- GET /api/location/nearby
- GET /api/location/directions
- POST /api/location/entity
- POST /api/location/landmark

10. Events:
- location.entity.updated
- location.landmark.created
11. Seed data:
- Continent → Region → Country → State → Sub-county → Ward → City
- Landmarks from OpenStreetMap for major cities
- At least 3 countries fully seeded
12. UI:
- Location picker (cascade + landmarks + GPS)
- Map view
- Directions panel
- Indoor maps
13. Tests:
- Unit: landmark matching
- Integration: search "near Safaricom" → entities
- E2E: reverse geocode → address + landmarks
Confirm with demo:
- Add facility → set location → add 5 "near" landmarks
- Search "hospital near Safaricom" → returns facilities near any Safaricom
- Show map → pins cluster → click pin → popup
- Directions from A to B → turn-by-turn
Report files, API, hooks, tests, KPIs.
EXPECTED LAYOUT
Phone — Location Picker:
text
← Location
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[ Search or add landmark]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Recent:
Near Safaricom House
Westlands
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Administrative:
Country: [Kenya n]
County: [Nairobi n]
Sub-County:[Westlands n]
Ward: [Parklands n]
City: [Nairobi n]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Near (multiple):
• Near Safaricom House 5
• Near Sarit Centre 5
[+ Add landmark]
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

# Prompt 041 — (CONTINENT/REGION/COUNTRY/STATE/SUB_COUNTY/WARD/CITY/NEIGHBOR

> Source prompt number: 34. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

HOOD/STREET/BUILDING),
OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 64–66.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
(continent/region/country/state/sub_county/ward/city/neighborhood/street/building),
parentId, code, coordinates, timezone
- Landmark: id, name, aliases[], type
(commercial/transport/market/government/education/health/religious/residential/industri
al/natural/financial), coordinates, radiusMeters, parentAreaId, popularityScore, verified,
createdBy
- EntityLocation: id, entityType, entityId, administrativeChain[], coordinates, plusCode,
what3words, directionsText, directionsVideoUrl, directionsImages[], accessibilityNotes,
parkingInfo, publicTransportInfo
- EntityLandmark: id, entityLocationId, landmarkId, distanceMeters, direction,
description, isPrimary, priority
2. Landmark types with examples:
- commercial: Safaricom, Total, Equity Bank, Naivas
- transport: CBD, bus station, airport, matatu stage
- market: Kenyatta Market, Gikomba
- government: Parliament, County Hall
- education: University of Nairobi, Strathmore
- health: Aga Khan Hospital, KNH
- religious: Holy Family Basilica
- residential: Kilimani, Kileleshwa
- industrial: Industrial Area
- natural: Nairobi River, Ngong Hills
- financial: Westlands, Upper Hill, CBD
3. Multiple "near" landmarks per entity (5-10):
- Each entity can declare multiple landmarks
- Primary landmark marked
- Search matches any landmark
4. GPS activation:
- Browser Geolocation API
- Reverse geocoding (coordinates → address + landmarks)
- Consent required
- Fallback to IP-based

5. Map features:
- Mapbox GL JS
- Pins with clusters
- Popups
- Filters (category, type)
- Radius search
- Draw area search
- Isochrone (travel time)
- Indoor maps (for large facilities)
6. Directions:
- Turn-by-turn
- Photos/videos of route
- ETA
- Alternatives
7. Service areas (for businesses/facilities):
- Primary, secondary, tertiary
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

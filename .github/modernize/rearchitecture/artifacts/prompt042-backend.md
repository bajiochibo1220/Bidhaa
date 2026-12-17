# Prompt 042 - Emergency, Home Visit, Delivery Location Closure

## Summary
Closed the Shared Kernel emergency/location slice for Prompt 042 only. Emergency activation now distinguishes detected, awaiting-SOS, activated, missing-location, and provider-unavailable states; requires explicit SOS consent; preserves owner/actor isolation; records notification and audit evidence; and rejects break-glass access that lacks provider actor, break-glass ID, and consent scope. Location hierarchy and entity-landmark search contracts were completed on the existing Shared Kernel store.

## Deliverables
- `packages/shared-kernel/src/emergency/index.ts`
- `packages/shared-kernel/src/location/index.ts`
- `packages/shared-kernel/test/prompt-042.test.mjs`
- `packages/database/prisma/schema.prisma`
- `packages/database/prisma/migrations/20261214000500_prompt042_emergency_location/migration.sql`
- `docs/bidhaalink/implementation-progress.md`

## Upstream Artifacts Consumed
- `docs/bidhaalink/prompts/002-shared-kernel/prompt-042.md` - exact Prompt 042 bounded location/emergency requirements.
- `packages/shared-kernel/src/emergency/index.ts` - existing emergency activation and isolation implementation.
- `packages/shared-kernel/src/location/index.ts` - existing hierarchy, landmark, entity-location, and provider adapters.
- `packages/database/prisma/schema.prisma` - existing EmergencyEvent and EmergencyNotificationRecord models.
- `packages/database/prisma/migrations/20261214000002_prompt016_emergency_response/migration.sql` - existing emergency persistence baseline.
- `.github/modernize/rearchitecture/learnings/backend/emergency-response-boundary.md` - existing emergency provider boundary.
- `.github/modernize/rearchitecture/learnings/backend/location-provider-boundary.md` - existing location provider boundary.

## Evidence Mapping
- Prompt 042 emergency states -> `EmergencyStatus` and activation/provider/missing-location branches in `packages/shared-kernel/src/emergency/index.ts`.
- Explicit SOS consent -> `sosTapped` plus `sosConsentGranted` validation in `EmergencyResponseService.activate`.
- Break-glass boundaries -> provider-role, distinct actor, break-glass ID, and consent-scope validation.
- Nearest ER candidates -> Haversine sorting and available-ER filtering in `EmergencyResponseService.activate`.
- Missing location -> `location_missing` status and no provider notification evidence.
- Unconfigured providers -> `UnconfiguredEmergencyNotificationAdapter` and existing unconfigured location/geocoding/map/directions adapters.
- Audit evidence -> `auditLogId`, `EmergencyDeliveryEvidence`, and owner-scoped delivery evidence access.
- Owner/actor isolation -> `getEmergency`, `getDeliveryEvidence`, and authenticated subject checks.
- Location hierarchy and entity/landmark matching -> `getLocationHierarchy`, `lookupAreas`, `findLandmarks`, `filterEntityLandmarks`, and `searchLocationEntities`.

## Test Results
- Command: `node --experimental-strip-types --test packages/shared-kernel/test/prompt-042.test.mjs`
- Passed: 3
- Failed: 0
- Skipped: 0
- Command: `npm.cmd --workspace @bidhaalink/shared-kernel test`
- Passed: 137
- Failed: 0
- Skipped: 0
- Command: `npm.cmd --workspace @bidhaalink/shared-kernel run typecheck`
- Passed: 1 command, 0 failures
- Command: `$env:DATABASE_URL='postgresql://placeholder:placeholder@localhost:5432/bidhaalink'; npm.cmd --workspace @bidhaalink/database run db:validate`
- Passed: Prisma schema valid
- Command: `npm.cmd test`
- Passed: workspace/config/mobile/package boundary validations
- Web build: not run; no web files changed

## Live Emergency/Location Provider Gaps
- SMS, voice, and WhatsApp delivery providers remain unconfigured; only unconfigured/queued/failed adapter states exist.
- GPS activation, browser geolocation, reverse/forward geocoding, ER directory/live availability, route/directions, maps, cluster/popups, indoor maps, radius/isochrone services, and telemetry remain unconfigured or source-bounded.
- No live delivery, route ETA, geocoding accuracy, ER availability, map, or provider latency KPI can be claimed.

## Scope
Prompt 042 only; Prompt 043 was not implemented.

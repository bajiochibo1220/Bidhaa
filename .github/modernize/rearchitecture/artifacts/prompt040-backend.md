# Prompt 040 - Location Boundary

## Summary
Implemented the source-bounded location boundary in the existing `SharedLocationStore`: administrative hierarchy types, landmark types and relations, entity locations, permission-aware precision projection, invalid/missing/unauthorized behavior, and an explicitly unconfigured geocoding adapter.

## Upstream Artifacts Consumed
- `docs/bidhaalink/prompts/002-shared-kernel/prompt-040.md` - Prompt 040 source requirements
- `packages/shared-kernel/src/location/index.ts` - Existing location owner
- `.github/modernize/rearchitecture/learnings/backend/kernel-build-sequence.md` - Exact kernel ownership convention
- `.github/modernize/rearchitecture/learnings/backend/search-provider-boundary.md` - External provider disclosure convention

## Evidence Mapping
- prompt-040.md#hierarchy -> `AdministrativeAreaLevel`, `AdministrativeAreaType`, `AdministrativeArea.level/type`
- prompt-040.md#landmarks -> `LandmarkType`, `EntityLandmark.relation`, `findLandmarksByName`
- prompt-040.md#entity locations -> `EntityLocation`, `setEntityLocation`, `getEntityLocation`, `viewEntityLocation`
- prompt-040.md#geocoding adapter -> `GeocodingAdapter`, `UnconfiguredGeocodingAdapter`
- prompt-040.md#precision and authorization -> exact, approximate, landmark, and hidden projections
- prompt-040.md#invalid/missing/unauthorized -> coordinate validation and typed `missing`/`unauthorized` views

## Deliverables
- `packages/shared-kernel/src/location/index.ts`
- `packages/shared-kernel/test/prompt-040.test.mjs`
- `packages/database/prisma/schema.prisma`
- `packages/database/prisma/migrations/20261214000300_location_boundary/migration.sql`
- `docs/bidhaalink/implementation-progress.md`

## Test Results
- Command: `node --experimental-strip-types --test packages/shared-kernel/test/prompt-040.test.mjs`
- Passed: 8
- Failed: 0
- Skipped: 0
- Command: `npm.cmd run test --workspace=@bidhaalink/shared-kernel`
- Passed: 126
- Failed: 0
- Skipped: 0
- Command: `npm.cmd run typecheck --workspace=@bidhaalink/shared-kernel`
- Passed: 1 package typecheck, 0 failures
- Command: `$env:DATABASE_URL='postgresql://postgres:postgres@localhost:5432/bidhaalink'; npm.cmd run db:validate --workspace=@bidhaalink/database`
- Result: Prisma schema valid
- Command: `npm.cmd test`
- Passed: workspace validation and root test gates, 126 tests, 0 failures
- Web build: not run because no web files changed

## External Dependencies
- Live geocoder/reverse-geocoder credentials and provider configuration remain unconfigured.
- Live GPS activation, map view, directions, and indoor-map providers remain unimplemented external dependencies.
- No live geocoding success or location/KPI measurement is claimed.

## Unresolved Findings
- Prisma migration requires the normal target environment before deployment.
- Live geocoding accuracy, latency, and coverage cannot be measured locally.

## Next Prompt
- 041

# Prompt 041 - Location Hierarchy and Geospatial Boundary

## Summary
Implemented the Prompt 041 bounded location contracts in the existing Shared Location owner: full hierarchy depth and parent rules, code/timezone/coordinate metadata, landmark service fields, entity location fields and service areas, lookup/near/radius/type/category filters, privacy-safe public approximate precision, 5–10 relation bounds, primary landmark resolution, and unconfigured geolocation/map/directions adapters.

## Upstream Artifacts Consumed
- `docs/bidhaalink/prompts/002-shared-kernel/prompt-041.md` - Prompt 041 source requirements
- `packages/shared-kernel/src/location/index.ts` - Existing location owner
- `packages/database/prisma/migrations/20261214000300_location_boundary/migration.sql` - Prompt 040 persistence baseline
- `.github/modernize/rearchitecture/artifacts/prompt040-backend.md` - Prompt 040 implementation evidence
- `.github/modernize/rearchitecture/learnings/backend/location-provider-boundary.md` - Location provider privacy convention
- `.github/modernize/rearchitecture/learnings/backend/kernel-build-sequence.md` - Shared Kernel ownership convention

## Evidence Mapping
- prompt-041.md#hierarchy -> `AdministrativeAreaLevel`, `AREA_DEPTH`, `getAreaDepth`, `getAdministrativeChain`, `isValidParentLevel`
- prompt-041.md#landmark fields/types -> `Landmark`, `LandmarkType`, `findLandmarks`, `findNearbyLandmarks`
- prompt-041.md#entity location fields -> `EntityLocation`, `ServiceArea`, `setEntityLocation`, `getEntityLocation`
- prompt-041.md#multiple near landmarks -> `EntityLandmark`, `addEntityLandmark`, `listPrimaryLandmarks`, `filterEntityLandmarks`
- prompt-041.md#lookup and filter -> `lookupArea`, `lookupAreas`, `findLandmarks`, `findNearbyLandmarks`
- prompt-041.md#privacy -> `publiclyApproximate`, rounded projections, landmark field omission, exact/hidden authorization
- prompt-041.md#provider gaps -> `UnconfiguredGeolocationAdapter`, `UnconfiguredMapAdapter`, `UnconfiguredDirectionsAdapter`

## Deliverables
- `packages/shared-kernel/src/location/index.ts`
- `packages/shared-kernel/test/prompt-041.test.mjs`
- `packages/database/prisma/schema.prisma`
- `packages/database/prisma/migrations/20261214000400_location_contracts/migration.sql`
- `docs/bidhaalink/implementation-progress.md`

## Test Results
- Command: `node --experimental-strip-types --test packages/shared-kernel/test/prompt-041.test.mjs`
- Passed: 8
- Failed: 0
- Skipped: 0
- Command: `npm.cmd run test --workspace=@bidhaalink/shared-kernel`
- Passed: 134
- Failed: 0
- Skipped: 0
- Command: `npm.cmd run typecheck --workspace=@bidhaalink/shared-kernel`
- Passed: 1 package typecheck, 0 failures
- Command: `$env:DATABASE_URL='postgresql://postgres:postgres@localhost:5432/bidhaalink'; npm.cmd run db:validate --workspace=@bidhaalink/database`
- Result: Prisma schema valid
- Command: `npm.cmd test`
- Result: workspace, root configuration, mobile boundaries, and package boundaries passed
- Web build: not run because no web files changed

## External Dependencies
- Live Browser Geolocation requires user consent, but no production activation adapter is configured.
- Reverse/forward geocoding, Mapbox GL JS, clusters, popups, radius/draw/isochrone/indoor maps, and directions remain unconfigured.
- Live ETA, alternatives, route photos/videos, provider coverage, GPS accuracy, and geospatial KPI baselines are unresolved.

## Next Prompt
- 042

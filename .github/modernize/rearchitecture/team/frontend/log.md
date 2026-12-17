## [Prompt 039] Implemented static search demo view
- Added `/search` with an accessible search form, All/Facilities/Doctors/Professional Services tabs, category/location filters, local fixture results, and loading/no-results/error states.
- Kept Meilisearch/live search explicitly unconfigured and presented KPI values only as unresolved targets, not measurements.
- Focused tests: 3 passed, 0 failed. Full Shared Kernel suite: 118 passed, 0 failed. Shared and web typechecks passed. Web build generated `/search` statically. Root npm test passed.
- Learnings consumed: backend/search-provider-boundary, backend/search-index-lifecycle, frontend/static-demo-provider-boundaries.
- Learning written: frontend/static-demo-provider-boundaries.

## [prompt-036] Implemented static calendar demo view
- Added `/calendar` with phone/desktop layouts and local-only view/category state.
- Kept provider and KPI messaging honest: all providers unconfigured and live KPI measurements unresolved.
- TypeScript 7 required non-undefined phone destination entries; explicit `phoneDestinations` resolved the issue.
- Learnings consumed: none

## [Prompt 043] Implemented emergency location and nearest-ER demo
- Added accessible `/emergency` UI with `Use my location`, `Pick on map`, `Save`, missing-location, explicit SOS confirmation/cancellation, nearest-ER fixtures, and target KPI disclosure.
- Reused Prompt 042 emergency/provider boundaries; no live dispatch, GPS, map, ER-directory, directions, call, or notification provider was simulated.
- Focused tests: 3 passed, 0 failed. Full Shared Kernel suite: 140 passed, 0 fail. Shared and web typechecks passed. Web build statically prerendered `/emergency`. Prisma validation and root npm test passed.
- Learnings consumed: frontend/static-demo-provider-boundaries, backend/emergency-response-boundary, backend/location-provider-boundary.
- Learning written: frontend/emergency-demo-state.

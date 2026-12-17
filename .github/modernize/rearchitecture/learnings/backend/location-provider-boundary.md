# Location Provider Boundary

Prompt 040 keeps location hierarchy and privacy behavior in the existing SharedLocationStore while external geocoding remains unconfigured.

## What Happened
Prompt 040 added exact, approximate, landmark, and hidden location projections, explicit missing/unauthorized states, and an adapter boundary for forward/reverse geocoding. It also added only the source-required AdministrativeArea Prisma model and migration.

## Takeaway
Keep location ownership in `SharedLocationStore`; do not expose raw coordinates through public projections. Approximate coordinates are rounded, landmark views omit exact fields, and hidden/exact views require owner or location-admin/editor authorization. A geocoder adapter must return `unconfigured` until real provider credentials and implementation exist.

## History
- 2026-12-14 (BidhaaLink/prompt042): reused the existing location store for hierarchy browse and landmark/entity search; provider adapters remain unconfigured and search is source-bounded.
- 2026-12-14 (BidhaaLink/prompt040): added location privacy and unconfigured geocoding boundaries.
- 2026-12-14 (BidhaaLink/prompt041): added hierarchy depth/parent validation, lookup and near/filter contracts, 5–10 primary/enriched landmark relations, public opt-in approximate projection, service areas, Prisma mirrors, and consent/provider boundaries for GPS, Mapbox, isochrone/draw/indoor maps, and directions.

# Database package

Contains the PostgreSQL/Prisma package boundary, schema, baseline migration marker, and secure client factory.

The package does not open a connection at import time and refuses to create a client without `DATABASE_URL`. The
PostgreSQL adapter normalizes legacy `sslmode=prefer`, `require`, and `verify-ca` options to `verify-full`. The current
driver treats these as `verify-full`; making that behavior explicit avoids a deprecation warning and prevents a future
driver upgrade from silently weakening TLS verification. Prisma CLI connections use the same normalization.

The
Shared Kernel directory models store published listings, arbitrary JSON comparison attributes, and curated best-of
lists by category and country/region. Real directory results require the Prompt 077 migration and an authorized data
source; the same migration stores directory usage events without user identifiers. Demo event responses explicitly state
that events are not persisted. No business listings are seeded from fixtures. Saved comparison IDs are currently stored only in the user's
browser; server-side user-owned saves require a trusted identity provider.

For local UI exploration only, set `BIDHAALINK_DIRECTORY_MODE=demo` to opt into the clearly labelled five-record
fixture catalog. Without that explicit setting or `DATABASE_URL`, directory endpoints return `503` rather than silently
serving fixtures as complete data.

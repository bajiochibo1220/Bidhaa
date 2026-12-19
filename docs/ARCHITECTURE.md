# BidhaaLink architecture

## Runtime layers

- `apps/web` owns the Next.js routes, page composition, API handlers and presentation.
- `packages/shared-kernel` owns cross-category contracts such as identity roles, permissions and the ordered category registry.
- `domains/*` owns sector rules. Health appointment data encryption lives in `domains/health`; it never stores diagnoses or medical records.
- `packages/database` owns Prisma models and ordered SQL migrations. Apply migrations before starting database-backed workflows, then seed category configuration with `npm run db:seed:category-config`.
- `packages/security` owns password, TOTP and signed-session primitives. Session signing and health encryption require independent environment secrets.

## Identity and authorization

The login API issues an HttpOnly signed session cookie. Server route handlers resolve the session through the shared auth runtime and check role and resource-specific permissions before writes or protected reads. Client supplied identity headers are not an authorization source. Health facility owners retain full access; managers and staff are scoped to facility memberships, and appointment access is separately permissioned. Personal-data reads create audit entries.

## Category configuration

The TypeScript registry is the bootstrap source for the ordered 20 categories. Its records describe subtype and registration choices, approval, commerce mode, profile sections and dashboard modules. The seed command copies the records into `BusinessCategoryConfigRecord`; the category API serves database records only when the complete set exists and otherwise uses the registry defaults.

## Social feed

The feed API returns published, non-demo records in stable timestamp/ID cursor pages of ten. It supports view and category/type/source/location/search filters. The page fetches subsequent cursors as the user approaches the end of the feed and retains a manual load fallback. Mutations resolve identity on the server; commerce prices are read from the published business product record.

## Health workflows

Public facility reads require active, verified, non-demo Health records. Appointment intake stores only name, phone, department, preferred time, optional short reason and consent. Name, phone and reason are AES-GCM encrypted using `HEALTH_DATA_ENCRYPTION_KEY`; expiration is enforced by the daily retention endpoint. Facility staff access is scoped and audited. Admin catalog/profile mutations are audit logged.

## Operational boundaries

Local schema/type checks do not apply migrations to a deployed database. Browser screenshots and deployed preview checks require an accessible deployment and Playwright/browser runtime. Payment, SMS/email delivery, cloud media upload and live AI remain provider integrations and must report unavailable until configured and verified.

# BidhaaLink build progress

## Current milestone: shared kernel, Social feed and Health

### Implemented in the workspace

- Shared signed-session/password/MFA primitives and customer/business registration and login routes; business owners must have an approved application, while authorized Health staff use facility membership. Super-admin creation is a server-side seed command, not a public form.
- Shared role/permission contracts, 20-category configuration and database seed command. Health is first in registry order.
- Social home feed with ten-item cursor pagination, view/category/type/location filters, unified search tabs, optimistic like/save/favourite, comments, business chat with post context, server-validated cart pricing, media controls and mobile snap layout.
- Hardened Social engagement interactions: like/save network failures now surface errors and roll back optimistic state, and follow failures are surfaced. Comments appear optimistically, restore the draft and count after a failed request, support up to three nested levels, and have explicit loading/empty/error states. Added SMS/email share destinations and a user-triggered download for same-origin or Cloudinary media, capped at 50 MiB. Fixed the mobile comment/share sheet being covered by the fixed bottom navigation.
- Added Social post reactions (`like`, `love`, `support`, `celebrate`, `insightful`, `curious`) with a press-and-hold and ArrowDown-accessible picker, optimistic selection/count changes, transactional persistence, one reaction per user/post, and feed reaction counts. Verified the picker and counts in a mocked local browser at mobile and desktop sizes; production persistence remains unverified.
- Health public discovery/profile with verified and non-demo filtering, booking intake, configurable facility information, departments, providers and services.
- Health dashboard with facility-scoped appointments, profile/catalog editing, owner-managed staff permissions, audit events and encrypted minimum appointment data. Retention endpoint and daily schedule are defined.
- Added architecture, category extension, Health and shared-kernel traceability notes. Full worktree contains earlier user changes; no existing changes were discarded.
- Connected the super-admin Social report queue to stored `SocialReport` records. Admins can review report context, dismiss reports, remove the reported post from published feed results, or record an account action; each decision is saved with an audit log entry.
- Added facility-scoped Health admin workflows for upcoming camps, Health job listings and facility notices. Authorized facility managers can create, list and archive records; validation and audit entries are applied, and the existing verified public profile surfaces active records.
- Added Health referral-partner management using the shared handoff-link records. Facility managers can publish and deactivate secure HTTPS partner links; the verified public profile displays them with an external-site disclosure. No patient referral or diagnosis data is collected.
- Added a private Health facility asset register for equipment category, tag, condition, location and maintenance dates. Records are facility-scoped, permission-checked, auditable, and soft-disposed rather than deleted. Migration `20261220000200_health_facility_assets` was applied successfully to the configured PostgreSQL database.
- Added a Health referral request option that reuses encrypted, consented, minimal contact/scheduling data. Public users can start referral intake from the verified facility profile; staff can distinguish referrals from appointments and manage both through the same permissioned queue. Migration `20261220000300_health_referral_requests` was applied successfully. No diagnosis or medical-record fields were added.
- Replaced Social composer pasted-media links with signed Cloudinary photo/video uploads. Images are resized and compressed client-side; server signing is rate-limited and account-scoped; confirmation verifies storage metadata, format, size and video duration; post creation re-verifies asset ownership. Photos allow up to 10 images; video allows one MP4/WebM up to 50 MB and 90 seconds.
- Added a product-level “Similar products” panel backed by published, public, non-demo Social product posts in the same category. Updated the Social action-contract expectations to include Favourite and verified all 30 Social domain tests pass.
- Rebuilt the business Social composer around signed-in approved workspaces. Removed its fake identity headers and native select; businesses now publish category-scoped posts/listings with product prices, event times, optional signed media, and server-authorized ownership.
- Added minimum and maximum KSh price filters to the feed controls and server query, alongside the existing category, content type, source, and location filters.
- Seeded all 20 source-defined category configurations into the configured PostgreSQL database. The admin category editor now validates and audits config changes and persists display names and sort order. Business registration, category-specific approval, Health type/ownership filters, and business dashboard module labels consume the database config, with safe static defaults. Registry responses use a short 30-second cache.
- Added scheduled Social posts for customer and approved-business composers. The API validates a publish time 10 minutes to 90 days ahead; posts stay out of public feed queries while scheduled, then a protected idempotent Vercel cron promotes due posts. Migration `20261220000400_scheduled_social_posts` was applied successfully.

### Local verification

- Web, shared-kernel and security TypeScript checks pass.
- Prisma schema validation and client generation passed. The pending migration `20261220000100_shared_kernel_health_workflows` was applied successfully to the configured database; Prisma reported all migrations successfully applied.
- Production build passed: 119 routes/pages generated. Local HTTP smoke checks returned 200 for `/`, `/businesses/health`, `/health/admin`, `/health/book/nonexistent` and `/health/facility/nonexistent`; these are route response checks only. The root `.env.local` had a configured database URL, while `apps/web/.env.local` was blank; the configured value has been copied into the ignored app-local file without printing it. Post-migration direct API checks returned HTTP 200 for Social feed and public Health directory (both currently return zero public records); Health admin access returned 401 without a signed-in session. A follow-up Prisma migration status check hit a schema-engine connectivity error after the deploy succeeded.
- Security suite: 10 passed. Database schema test: 1 passed. Root workspace validators: passed.
- PostgreSQL SSL warning from Vercel logs: legacy `prefer`, `require` and `verify-ca` modes are normalized to `verify-full` for runtime adapter and Prisma CLI connections. Database package tests pass (4/4); read-only `SELECT 1` against the configured database succeeded with the normalized connection and emitted no SSL deprecation warning; production build passed (119 routes).
- Vercel build log fix: added `@bidhaalink/security` as a web workspace dependency and assigned the workspace version `0.0.0`, updating the npm lockfile. Verified the local workspace link, web typecheck, package/root checks and production build (119 routes).
- Moderation queue increment: web TypeScript check passes and production build passes with 120 routes, including `/api/admin/reports`. Decisions persist to report status and audit log; post removal sets the post status to `removed`.
- Health operations increment: web TypeScript check and production build pass with 121 routes, including `/api/health/admin/operations`. Camp/job/notice data uses the existing Health schema and appears on the existing public facility profile after publishing.
- Health referral partner increment: TypeScript and production build pass; the profile filters referral links to active `https:` destinations and clearly indicates the external handoff.
- Health asset register increment: Prisma schema validation/client generation pass; migration applied; web typecheck and production build pass with 121 routes.
- Health referral intake increment: migration applied; web typecheck and production build pass with 123 routes. Referral source is limited to 120 characters, personal fields remain encrypted, and audit/retention behavior is shared with appointment requests.
- Social media upload increment: Cloudinary credentials are present in local ignored environment files (values not displayed); web typecheck and production build pass with 123 routes, including signed-upload and confirmation endpoints. No real media upload was sent to the external storage provider during this verification.
- Similar products increment: no demo candidates are returned; web build passes with 123 routes, Social domain tests pass (30/30), and Social domain build passes.
- Business composer and filter increment: signed-in approved business applications are loaded and selected via the shared picker; web TypeScript check passes. Price ranges are validated and applied in the database query.
- Social audit update: public `/api/feed` no longer falls back to demo records; an empty configured feed remains empty. Fixed the mobile card-height/flex layout and added accessible names to guest Login/Register icons. Social domain suite passes 47/47, Social domain build and web typecheck pass, and web production build passes with 127 routes. A browser-only fixture verified product price formatting, comments-panel opening, and guest Like/Add-to-cart redirects without database writes.
- Prompt 001 restart: focused checks pass (3/3); full Social Feed suite passes (47/47); web typecheck and production build pass (127 routes). The local browser rendered the feed empty state at 1366x768 and 390x844, with one search input, the expected desktop/mobile navigation, and no document-width overflow. The configured database has no public posts, so real populated-feed and signed-in UI journeys were not demonstrated; no accounts or records were created. Desktop and mobile screenshots were captured and attached during this run.
- Prompt 002: replaced the buried category picker with a visible, horizontally scrollable category strip; its labels come from the registry and each button filters with one tap. Browser checks at 1366x768 and 390x844 found 20 categories plus “All categories,” verified Health selection sends `category=health`, keyboard focus moves through chips, and found no document horizontal overflow. The DB remains empty, so results show the expected empty state. Social tests pass 47/47; web typecheck and production build pass (127 routes). Desktop and mobile screenshots were captured and attached.
- Prompt 003 doorways and favourites increment: feed avatars open user, Health facility, or category business profiles; product titles open detail; DM redirects and detail/profile returns preserve the feed position at the nearest snap point. Fixed the mobile sticky-controls hit target and favourite error rollback. Replaced the demo-only Favourites page with a session-scoped, database-backed list of public non-demo feed favourites and a remove action; added its authenticated GET endpoint, plus loading, empty, retry, and sign-in states. Browser-only route fixtures (no database writes) verified profile/detail navigation, exact snap restoration (500px saved and restored), favourite failure rollback/retry/removal, and guest DM redirection. Real production-mode browser checks returned 200 for `/` and `/api/feed`, and 401 for unauthenticated favourites and DM actions. Playwright proof screenshots are saved at the requested 390x844 and 1366x768 sizes for both the feed and guest Favourites screen under `docs/proof/step-4/`; the real feed is empty and no sample content was persisted. Prompt 003 tests pass 4/4; full Social suite passes 48/48; web lint/typecheck, workspace validation, Social domain build, and production web build (128 routes) pass. Authenticated customer journeys and configured institution handoff/click logging remain unverified, so Prompt 003 is not yet accepted.
- Social engagement hardening increment (Prompts 029–032 remain partial): browser-only mocked routes verified optimistic like/save rollback on network failure, favourite, copy-link/share destinations, three-level comment rendering/reply, and downloading one owner-supplied local JPEG at 390x844 and 1366x768. The routes were intercepted before reaching the configured remote database; no account or post was created. Focused engagement contracts pass 2/2; full Social domain suite passes 48/48; web TypeScript check and root validators pass. Production build passes after supplying a disposable local `DATABASE_URL` placeholder for Prisma client generation (no database connection). Exact-size screenshots: `docs/proof/step-4/prompt-029-390x844.png` and `docs/proof/step-4/prompt-029-1366x768.png`. Reaction breakdown/liked-by list, comment likes/edit/delete/report/media/mentions, save collections, in-app/story/DM and Facebook/Twitter sharing, follow/unfollow state and notification delivery, and real authenticated persistence remain unverified or incomplete.
- Social reaction picker increment (Prompt 029 remains partial): added six typed reaction choices and `POST /api/feed/posts/[id]/reaction`, which authenticates, limits access to published public non-demo posts, and transactionally toggles/switches a member’s single reaction without removing favourites. Feed response counts include all reaction types and return the viewer’s current reaction. Mocked local browser checks passed for mobile long-press, desktop presentation, ArrowDown keyboard access, focus return, switching, unlike, and optimistic count values; no remote writes were made. Focused contracts and web typecheck pass. Proof screenshots: `docs/proof/step-4/prompt-029-reaction-picker-390x844.png` and `docs/proof/step-4/prompt-029-reaction-picker-1366x768.png`. Real authenticated database behavior and the remaining Prompt 029 requirements are not yet verified.
- Shared category config increment: web and shared-kernel typechecks pass; Next.js production build passes with 124 routes. All 20 configs were synchronized into the configured database. Visual/admin edit journey and deployed behavior are not yet browser-verified.
- Scheduled Social publishing increment: database migration applied; Prisma client generation, web typecheck, production build (125 routes) and Social domain tests (30/30) pass. The cron endpoint fails closed unless `CRON_SECRET` is configured. That variable is absent from the local root `.env.local`; deployed Vercel configuration and cron execution remain unverified. For Vercel Hobby compatibility, scheduled post publishing now runs daily at 03:00 UTC; due posts may be published up to nearly 24 hours after their scheduled time.
- Shared-kernel test suite currently passes 317/326. Nine prompt checks fail: 036 (legacy navigation link), 043 (emergency UI contract), 071 (favourites UI contract), two 077 aggregation/search contracts, 082 (registry read API contract), 086 (explanation UI contract), 087 (security-vault UI contract), and 088 (data-governance UI contract). These need individual triage; no full shared-kernel acceptance claim is made.
- `git diff --check` reports no whitespace errors (only Windows line-ending conversion warnings).

### Not verified / not complete

- Current local production screenshots are valid at 390x844 and 1366x768 and show the actual empty-feed and guest Favourites states; browser checks found no horizontal overflow. Earlier integrated-preview screenshot exports were cropped. Full visual review with real feed posts and source-defined performance/engagement KPIs remain unverified.
- No deployed preview URL is available in this task; full production route journeys, real customer/business accounts and Health appointment journeys have not been run. The shared-kernel/Health migration was applied to the configured database.
- Health staff invites only grant access to an existing active account; no SMS/email invitation delivery exists. Referral intake and partner-link management are implemented; insurance verification workflows and emergency response dispatch are not. Insurance/referral/emergency public information is editable in the facility profile; notices, camps, jobs and assets now have management workflows.
- The moderation account action currently records a review outcome; it does not suspend/ban an account. Social Feed moderation and authenticated customer/business journeys have not been end-to-end browser-verified. The category editor is an audited JSON configuration editor with editable display name and order; it does not yet provide structured per-field editing, category creation, or deletion.
- Social customer photo/video upload and compression are wired to signed Cloudinary endpoints locally; actual external upload, deployed storage configuration, story/reel uploads and live ranking remain unverified or unimplemented. Similar product recommendations are implemented from public database records but have no seeded data to demonstrate results.
- Scheduled posts are implemented in the local app. Vercel Hobby accepts the once-daily cron schedule, but posts can be delayed nearly 24 hours; production publication remains unverified until `CRON_SECRET` is configured and the deployed Cron run is observed.
- Account deletion is not yet connected to a complete production data-rights workflow. Confirm existing data-governance request APIs before treating deletion as available.
- All 20 categories have source-defined configs and their DB rows have been seeded. Config-driven registration and dashboard foundations exist, but category-specific module workflows for the remaining 19 categories have not been built. Do not start Education until this milestone's verification gate is accepted.
- Live reference CSS cannot be inspected from this environment; design values based on the six local screenshots remain estimates.

## Earlier project foundation

- Six owner screenshots are preserved in `docs/reference/owner-screenshots/` and reference limitations/known bugs are recorded in `docs/REFERENCE.md` and `docs/REFERENCE_BUGS.md`.
- The current app retains the Next.js/workspace stack, category sections, shared mobile navigation, Jobs route and verified-only Health directory foundation.

## Preview and proof

- Preview: not deployed for this milestone.
- `docs/proof/step-7/` contains earlier screenshots; they are not proof of the current shared kernel, Social, or Health milestone.
- Older screenshots under `docs/proof/step-4/` are stale/cropped. Current local production proof is saved as `prompt-003-390x844.png`, `prompt-003-1366x768.png`, `prompt-003-favourites-390x844.png`, and `prompt-003-favourites-1366x768.png`; the real database remains empty.

## Shared Kernel verification

- Prompts 001–093 are covered by the Shared Kernel acceptance suite.
- Shared Kernel tests pass 326/326.
- Shared Kernel and web typechecks pass.
- Prisma validation and the Next.js production build pass with 125 routes.
- External-provider state remains explicitly unconfigured where no authorized provider integration exists.
- Evidence is recorded in `docs/bidhaalink/002-shared-kernel-verification.md`.

## 002A Trust, Safety, and Privacy verification

- Prompts 1–9 are individually covered and verified.
- 002A focused suite passes 28/28.
- Complete Shared Kernel suite passes 335/335.
- Session-authenticated admin moderation decisions are wired with audit evidence.
- Critical unresolved safety and provider states remain launch blockers.
- Evidence is recorded in `docs/bidhaalink/002A-trust-safety-privacy-verification.md`.

## Repository architecture verification

- Prompts 001–047 have repository evidence and boundary checks.
- Root test, lint, typecheck, mobile-boundary, package-boundary and configuration validators pass.
- Web typecheck and production build pass; the development server returned HTTP 200 for `/` and `/api/feed`.
- Security tests pass 10/10, database tests pass 4/4, and Social domain tests pass 30/30.
- Full verification evidence is recorded in `docs/bidhaalink/001-repository-architecture-verification.md`.
- The Shared Kernel suite remains 317/326; its nine failures are tracked for the Shared Kernel module sequence, not reported as repository-architecture passes.

## Working decisions

- Follow `The fixing prompts.pdf` and the root `AGENTS.md` order: finish shared kernel, Social, and Health before Education or other categories.
- Keep all unresolved external integrations and verification gaps explicit. Source presence is not production evidence.

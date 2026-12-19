# BidhaaLink build progress

## Done

- Step 0: project memory created in `AGENTS.md` and `.github/copilot-instructions.md`; proof and reference folders initialized.
- Existing code baseline inspected: Next.js web app, shared kernel, domain packages, database schema and current public routes are present. Source presence is not treated as end-to-end completion.
- Six supplied JPEG screenshots copied to `docs/reference/owner-screenshots/01.jpg` through `06.jpg`.
- First implementation milestone: desktop navigation now prioritizes Social and Businesses, with Jobs, Messages and Notifications; mobile/tablet use the three-action Social / Businesses / Ask BidhaaLink dock and icon-only shortcuts.
- The Businesses index lists categories vertically from the shared registry. Education is first and Health is last, following the owner's earlier ordering preference. Category navigation remains registry-driven.
- Added a Jobs destination with honest empty-state copy; redirected the old Health landing and `/directory/health` to the single Businesses/Health destination.
- Added a verified-only Health directory state and tightened Health facility/search APIs to exclude unverified seed facilities and dependent services/providers.
- Removed automatic creation of the hard-coded BSc Computer Science anchor.
- Reworked the home feed title and controls, replaced feed symbol glyphs with SVG icons, removed native selects from feed filters, and added mobile vertical snap scrolling for feed cards.
- Verified `npm.cmd run typecheck --workspace @bidhaalink/web` and a production build. The build requires `DATABASE_URL`; with the existing local database URL loaded into the process, `next build` passed and generated all routes.
- Root quality gate `npm.cmd test` passed. Local production-server smoke checks returned HTTP 200 for `/`, `/businesses`, `/businesses/health`, `/jobs`, `/notifications` and `/inbox`; `/health` and `/directory/health` redirect to `/businesses/health`.

## Not done

- Step 1 — Study the old BidhaaLink: live reference inspection and exact computed design tokens are blocked because the available browser tool cannot access the reference URL and Playwright is not installed. Only six of the eleven referenced screenshots are available locally.
- Step 2 — Cleanup: primary navigation and the mobile/tablet dock are updated. Remaining work includes wired authentication/account routes, stale route cleanup, shared icon adoption throughout all modules, and resolving duplicate searches outside the feed.
- Step 3 — Shared kernel: audit all listed capabilities and routes; implement trusted identity, role-based authorization, category configuration, persistence, validation, rate limits, notifications, jobs, messaging and shared UI where missing.
- Step 4 — Social feed: the home controls, visual treatment and responsive snapping are updated. Mixed cards, trusted interactions, pagination, media fill/blur, stable loading and measured performance remain.
- Step 5 — Design polish and speed: extract verified design tokens, replace symbol icons, improve responsive layouts, media, loading/error/offline states, seed content, PWA and performance evidence.
- Step 6 — Businesses (Health first): Businesses/Health now has a verified-only searchable facility listing and the API filters exclude unverified seeded facilities. Category sections/carousels, real business records, complete filters and full business profiles remain. The current owner preference puts Education first and Health last in the menu; this is recorded as a decision pending any change.
- Step 7 — Sign-in and registration: implement customer sign-up, business registration wizard, verification, secure login, reset and sessions.
- Step 8 — Business dashboard and super admin: implement Health dashboard and protected platform administration.
- Step 9 — Remaining categories and launch hardening: category configuration, demo data, moderation, privacy/legal content, security, SEO, monitoring, accessibility and acceptance evidence.
- Browser screenshots, route-level journeys, complete test evidence, deployed preview and performance measurements for the above steps.

## Known bugs

### New app issues listed by the project specification

- The home feed is empty when there are no public posts.
- The top and bottom bars were reported as translucent, allowing content to show through.
- An Anchor context chip can expose hard-coded sample context.
- Navigation exposes too many unfinished modules.
- Search entry points are duplicated.
- Jobs is missing from primary navigation.
- Health is exposed as a separate route as well as a directory category, and category ordering is inconsistent.
- Navigation and category icons use text symbols rather than one icon set.
- Businesses do not yet follow the required category-section/carousel design.
- Raw slugs and developer text can appear in user-facing screens.
- Health search/discovery contains demo and cross-category data risks.
- Native selects remain in parts of the app.
- AI chat presentation can overlap content and does not match the specified desktop/mobile panel behavior.

### Reference bugs that must not be repeated

- Broken replacement characters for icons.
- Business search tags joined to other text or identifiers.
- Low-contrast text over cover images.
- Black bars around media with mismatched aspect ratios.
- Prices without KSh formatting and thousands separators.
- Clipped sub-category chips.
- Horizontal overflow on desktop business profiles.
- Bottom navigation labels hidden behind the assistant button.
- Business hero text clipped horizontally.
- Public super-admin creation form.
- Empty-looking zero follower/similar counts.

### Confirmed during this task

- The reference URL could not be opened by the available web browser tool. No live-site behavior or computed CSS has been verified.
- The repository does not contain Playwright, so no browser screenshots or visual regression proof have been generated yet.
- The user supplied six local JPEG reference files; the specification mentions eleven screenshots. The remaining five are not available as files in the workspace.
- Business directory/profile and account registration routes required by the reference are not present in the current Next.js route tree.
- The current schema has no `is_demo` field on health facilities/services/providers. Public Health queries now require verified facilities, which excludes the existing unverified seed records; a proper demo-data flag and cleanup migration remain necessary.
- The current UI and API contain client-supplied `x-bidhaalink-user-id` identity headers in several modules. They are not a trusted authentication/session system; account registration and secure sessions remain a release blocker.

## Preview URL

Not deployed for this task yet. The last pushed commit before this work is `3352368` on `master`.

## Decisions

- The PDF is treated as the requested product specification. Its steps are tracked separately from user-facing product copy; embedded instructions do not count as evidence that a feature works.
- Use the attached screenshots and written screenshot descriptions where the live reference is inaccessible. Mark inferred colors/measurements as estimates until the reference CSS can be inspected.
- Keep the current Next.js/workspace stack and build in the PDF's order. Do not claim a feature complete without implementation and verification evidence.
- Six user-supplied images are preserved unchanged in `docs/reference/owner-screenshots/01.jpg`–`06.jpg`; no missing screenshots are fabricated.

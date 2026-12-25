# BidhaaLink Project Structure

- **Project type:** npm-workspace monorepo with one full-stack Next.js application, domain packages, shared packages, and a Prisma/PostgreSQL data layer.
- **Top-level apps:** `apps/web` contains Next.js App Router pages, API route handlers, client hooks, and the global application shell.
- **Domain modules:** `domains/*` contains bounded sector/domain logic. `domains/social-platform` has the largest implemented behavior and tests; `domains/health` currently contains limited health boundaries.
- **Shared packages:** `packages/shared-kernel` owns cross-category contracts and registries; `packages/security` owns password, session, MFA, encryption, authorization, and audit primitives; `packages/ui` owns shared UI tokens/icons/media/motion/navigation; `packages/database` owns Prisma access; `packages/ai-engine` owns AI abstractions; `packages/testing` owns test fixtures and mocks.
- **Data layer:** `packages/database/prisma/schema.prisma` is the primary persisted model, with ordered migrations under `packages/database/prisma/migrations`.
- **Primary entry points:** `apps/web/app/layout.tsx`, `apps/web/app/page.tsx`, `apps/web/app/businesses/page.tsx`, `apps/web/app/api/*/route.ts`, and `apps/web/proxy.ts`.
- **Major functional areas:** signed identity, social feed and engagement, category-based business discovery, public and facility Health workflows, category registry and provisioning, AI chat, matching/recommendations, favourites, handoffs, administration/moderation, audit/privacy controls, and commerce-adjacent quote/cart flows.
- **Generated/build artifacts:** `apps/web/.next`, `apps/web/.tsupgrader`, and `node_modules` are excluded from source anchors.


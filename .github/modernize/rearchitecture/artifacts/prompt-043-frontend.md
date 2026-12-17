# Prompt 043 - Emergency Location and Nearest-ER Demo

## Summary
Implemented the smallest accessible `/emergency` demo with location selection/save, missing-location state, explicit SOS confirmation/cancellation, demo nearest-ER cards, and provider/KPI disclosure.

## Deliverables
- `apps/web/app/emergency/page.tsx`
- `apps/web/app/AppShell.tsx`
- `apps/web/app/globals.css`
- `packages/shared-kernel/test/prompt-043.test.mjs`
- `docs/bidhaalink/implementation-progress.md`

## Upstream Artifacts Consumed
- `docs/bidhaalink/prompts/002-shared-kernel/prompt-043.md`
- `docs/bidhaalink/prompts/002-shared-kernel/prompt-042.md`
- `packages/shared-kernel/src/emergency/index.ts`
- `packages/shared-kernel/src/location/index.ts`
- `apps/web/app/AppShell.tsx`
- `apps/web/app/globals.css`

## Evidence Mapping
- Prompt 043 location picker layout -> `apps/web/app/emergency/page.tsx`
- Prompt 043 SOS and confirmation/cancellation states -> `apps/web/app/emergency/page.tsx`
- Prompt 043 nearest-ER demo and missing-location state -> `apps/web/app/emergency/page.tsx`
- Prompt 043 provider and KPI disclosure -> `apps/web/app/emergency/page.tsx`
- Prompt 042 explicit SOS/missing-location/provider contracts -> `packages/shared-kernel/src/emergency/index.ts`
- Prompt 043 focused source/UI behavior -> `packages/shared-kernel/test/prompt-043.test.mjs`

## Test Results
- Focused: `node --experimental-strip-types --test packages/shared-kernel/test/prompt-043.test.mjs`
- Passed: 3
- Failed: 0
- Skipped: 0
- Shared Kernel suite: `npm.cmd --workspace @bidhaalink/shared-kernel test`
- Passed: 140
- Failed: 0
- Skipped: 0
- Shared Kernel typecheck: `npm.cmd --workspace @bidhaalink/shared-kernel run typecheck` - pass
- Web typecheck: `npm.cmd --workspace @bidhaalink/web run typecheck` - pass
- Web build: `npm.cmd --workspace @bidhaalink/web run build` - pass; `/emergency` statically prerendered
- Prisma validation: `npm.cmd --workspace @bidhaalink/database run db:validate` - pass with local placeholder `DATABASE_URL`
- Root test: `npm.cmd test` - workspace/config/mobile/package boundary validation passed

## Findings
- Live GPS, reverse geocoding, map, ER directory, directions, call, notification, and emergency-dispatch providers remain unconfigured.
- Live landmark recognition, search-by-landmark, GPS accuracy, map-load, and directions-accuracy KPIs are unresolved; no measurements were invented.
- No live emergency or provider success state is represented by the demo.

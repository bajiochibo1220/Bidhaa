# Prompt 016 - Emergency Chest Pain Response

## Summary
Implemented a bounded Shared Kernel emergency response workflow for chest-pain/classified emergencies. It requires authenticated self-activation and an explicit SOS tap, captures typed GPS input, finds available ER candidates by distance, alerts registered emergency contacts through an explicit adapter, records immutable audit evidence, and exposes break-glass linkage.

## Key Deliverables
- [packages/shared-kernel/src/emergency/index.ts](../../../../../packages/shared-kernel/src/emergency/index.ts)
- [packages/shared-kernel/test/prompt-016.test.mjs](../../../../../packages/shared-kernel/test/prompt-016.test.mjs)
- [packages/shared-kernel/src/index.ts](../../../../../packages/shared-kernel/src/index.ts)
- [packages/database/prisma/schema.prisma](../../../../../packages/database/prisma/schema.prisma)
- [packages/database/prisma/migrations/20261214000002_prompt016_emergency_response/migration.sql](../../../../../packages/database/prisma/migrations/20261214000002_prompt016_emergency_response/migration.sql)

## Upstream Artifacts Consumed
- `docs/bidhaalink/prompts/002-shared-kernel/prompt-016.md` - exact emergency-response requirements.
- `docs/bidhaalink/002-shared-kernel.md` - identity, consent, location, matching, notification, audit, and external-adapter boundaries.
- `docs/bidhaalink/prompts/002-shared-kernel/prompt-015.md` - preceding registry contract context.

## Evidence Mapping
- Chest-pain detection -> `EmergencyResponseService.detectEmergency` test.
- Explicit SOS activation -> `activate({ sosTapped })` authorization test.
- GPS capture -> typed `EmergencyLocation` and missing-location status.
- Nearest ER matching -> Haversine distance sort test.
- Emergency contacts -> registered contacts and notification adapter call test.
- Audit log -> `auditLogId` field and immutable event mapping.
- Emergency break-glass -> `breakGlassId` linkage plus existing ConsentStore break-glass review contract.
- Isolation -> `getEmergency` rejects another user's subject.
- Live provider boundary -> `UnconfiguredEmergencyNotificationAdapter` reports `unconfigured`; no production success is fabricated.

## Test Results
- Command: `node --experimental-strip-types --test packages/shared-kernel/test/prompt-016.test.mjs`
- Passed: 3
- Failed: 0
- Skipped: 0
- Command: `$env:DATABASE_URL='postgresql://...'; npm.cmd run db:validate --workspace @bidhaalink/database`
- Passed: 1
- Failed: 0
- Skipped: 0
- Command: `npm.cmd run lint`
- Passed: 1 root validation sequence
- Failed: 0
- Command: `npm.cmd run typecheck`
- Passed: 1 root validation sequence
- Failed: 0
- Command: `npm.cmd run test`
- Passed: 1 root validation sequence
- Failed: 0
- Command: `npm.cmd run build`
- Passed: 1 root validation sequence
- Failed: 0

## Unresolved Decisions / Dependencies
- Live GPS/browser permission adapter is not configured.
- Live ER directory/provider is not connected; ER candidates are locally registered.
- Live SMS/voice/WhatsApp delivery is not configured and remains `unconfigured`/`queued`-by-adapter only, never a fabricated delivery.
- Emergency break-glass legal review/authorization policy remains a regulated external decision.
- No live database migration was applied; Prisma schema validation passed with a placeholder URL.

## Next Prompt
017

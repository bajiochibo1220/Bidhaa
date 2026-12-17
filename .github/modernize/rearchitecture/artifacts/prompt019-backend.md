# Prompt 019 - Consent

## Summary
Completed the Shared Kernel consent slice with existing granular scope and break-glass behavior plus Prisma persistence contracts.

## Owner and Boundaries
- Owner: Shared Kernel `ConsentStore`.
- Identity: stable `userId`/`actorSubjectId` subject boundaries remain explicit.
- Consent: scope checks require matching subject, recipient, category, data type, purpose, channel, active status and expiry.
- Break-glass: provider initiation and separate reviewer approval remain role gated and auditable.
- External dependencies: no live provider or live regulated record system is configured; external success is not fabricated.

## Deliverables
- [packages/shared-kernel/src/consent/index.ts](../../../../packages/shared-kernel/src/consent/index.ts)
- [packages/database/prisma/schema.prisma](../../../../packages/database/prisma/schema.prisma)
- [packages/database/prisma/migrations/20261214000003_prompt019_consent/migration.sql](../../../../packages/database/prisma/migrations/20261214000003_prompt019_consent/migration.sql)
- [packages/shared-kernel/test/prompt-019.test.mjs](../../../../packages/shared-kernel/test/prompt-019.test.mjs)

## Evidence Mapping
- ConsentScope fields/status/channel -> `ConsentScope` and `ConsentScopeStatus`/`ConsentChannel` Prisma contracts.
- ConsentAudit fields/action/reason/device/IP -> `ConsentAudit` and `ConsentAuditAction` Prisma contracts.
- BreakGlassAccess fields/review/status -> `BreakGlassAccess` and `BreakGlassStatus` Prisma contracts.
- Granular grant/revoke/expiry/isolation -> focused Prompt 019 test.
- Break-glass provider/reviewer role gates and audit -> focused Prompt 019 test.

## Test Results
- `node --experimental-strip-types --test packages/shared-kernel/test/prompt-019.test.mjs`: 2 passed, 0 failed, 0 skipped.
- `npm.cmd run typecheck --workspace @bidhaalink/shared-kernel`: passed.
- `npm.cmd exec --workspace @bidhaalink/database prisma validate -- --schema prisma/schema.prisma`: passed.
- `npm.cmd run lint`: passed.
- `npm.cmd run typecheck`: passed.
- `npm.cmd run test`: passed (root validation sequence).
- `npm.cmd run build`: passed (root validation sequence).

## Unresolved Decisions / Dependencies
- Retention periods and jurisdiction-specific legal basis remain open architecture decisions.
- External provider/facility adapters and regulated record storage are not configured.

## Next Prompt
020

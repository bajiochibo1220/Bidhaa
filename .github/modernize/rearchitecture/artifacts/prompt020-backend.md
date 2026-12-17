# Prompt 020 - Consent Service

## Summary
Extended the existing Shared Kernel ConsentStore with exact service operations, channel values, expiry, audit, ownership, and break-glass review queue aliases.

## Owner and Boundaries
- Owner: Shared Kernel `ConsentStore`.
- No domain-owned consent service or competing consent store was added.
- API routes and React Consent Center UI are not present in this repository slice; no route/UI success is fabricated.
- Notification delivery to the patient remains an unconfigured external/provider dependency.

## Upstream Artifacts Consumed
- `docs/bidhaalink/prompts/002-shared-kernel/prompt-020.md` - exact consent service requirements.
- `docs/bidhaalink/002-shared-kernel.md` - Kernel ownership and integration boundaries.
- [artifacts/prompt019-backend.md](./prompt019-backend.md) - prior consent persistence evidence.

## Evidence Mapping
- Prompt service methods -> existing `ConsentStore` wrappers.
- Active/filter/expiry/revoke/ownership -> focused Prompt 020 test.
- Break-glass/review queue -> existing break-glass records plus exact aliases.
- WhatsApp/push channels -> Shared type and Prisma enum/migration.
- API/UI/hooks -> no existing route/component owner found; dependency blocked, not simulated.

## Test Results
- `node --experimental-strip-types --test packages/shared-kernel/test/prompt-020.test.mjs`: 2 passed, 0 failed, 0 skipped.
- `npm.cmd run typecheck --workspace @bidhaalink/shared-kernel`: passed.
- `npm.cmd exec --workspace @bidhaalink/database prisma validate -- --schema prisma/schema.prisma`: passed.
- `npm.cmd run lint`: passed.
- `npm.cmd run typecheck`: passed.
- `npm.cmd run test`: passed (root validation sequence).
- `npm.cmd run build`: passed (root validation sequence).

## Unresolved Decisions / Dependencies
- Consent API route framework and authenticated request context are absent.
- React hooks and `/account/consent` UI have no existing owner implementation in this backend slice.
- Patient notification provider and review queue persistence adapter remain unconfigured.

## Next Prompt
021

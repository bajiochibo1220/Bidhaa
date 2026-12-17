# Prompt 017 - One Cross-Category Discovery Search

## Summary
Added an explicit `discoverAcrossCategories` entry point to the existing `SharedSearchStore`. It uses the same indexed entities, ranking, visibility, invalid-input, and isolation contracts without creating a category-specific search subsystem.

## Key Deliverables
- [packages/shared-kernel/src/search/index.ts](../../../../../packages/shared-kernel/src/search/index.ts)
- [packages/shared-kernel/test/prompt-017.test.mjs](../../../../../packages/shared-kernel/test/prompt-017.test.mjs)

## Upstream Artifacts Consumed
- `docs/bidhaalink/prompts/002-shared-kernel/prompt-017.md` - exact cross-category discovery requirements.
- `docs/bidhaalink/002-shared-kernel.md` - search, isolation, and cross-domain boundary rules.
- `docs/bidhaalink/prompts/002-shared-kernel/prompt-007.md` - preceding Universal Search implementation context.

## Evidence Mapping
- One place for discoveries -> `SharedSearchStore.discoverAcrossCategories` delegates to the existing `search` contract.
- Cross-category aggregation -> test indexes public fintech and health entities and receives both categories.
- Protected isolation -> authorized-only entity omitted for anonymous discovery.
- Invalid input -> empty query rejected.
- Provider boundary -> existing `UnconfiguredSearchProviderAdapter` remains the external-provider fallback.

## Test Results
- Command: `node --experimental-strip-types --test packages/shared-kernel/test/prompt-017.test.mjs`
- Passed: 2
- Failed: 0
- Skipped: 0
- Command: `node --experimental-strip-types --test packages/shared-kernel/test/prompt-007.test.mjs`
- Passed: 3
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
- No live external search provider is configured; the existing unconfigured adapter remains explicitly unconfigured.
- No new database model or migration was required because the prompt reuses the existing Universal Search contract and no new fields/statuses are specified.

## Next Prompt
018

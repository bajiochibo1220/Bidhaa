# Prompt 038 - Search Index Lifecycle

## Summary
Implemented the source-bounded Meilisearch lifecycle contract in the existing SharedSearchStore. Public entities can be sent, updated, removed, reindexed, and verified through a provider adapter. Authenticated and authorized entities remain local and are skipped by provider indexing.

## Upstream Artifacts Consumed
- `docs/bidhaalink/prompts/002-shared-kernel/prompt-038.md` - Prompt 038 source requirements
- `packages/shared-kernel/src/search/index.ts` - Existing Prompt 037 search owner and provider boundary
- `.github/modernize/rearchitecture/learnings/backend/search-provider-boundary.md` - Provider boundary conventions
- `.github/modernize/rearchitecture/learnings/backend/cross-category-discovery.md` - Existing universal search owner convention

## Evidence Mapping
- `prompt-038.md#indexEntity/update/remove/reindexAll` -> `SharedSearchStore.sendEntity`, `updateEntity`, `removeEntity`, `reindexAll`
- `prompt-038.md#provider adapter` -> `SearchProviderAdapter.send/update/delete/verify` and `UnconfiguredSearchProviderAdapter`
- `prompt-038.md#visibility` -> public provider eligibility and protected visibility skips
- `prompt-038.md#error/retry boundaries` -> bounded 1-5 attempts, explicit failed/unconfigured results, and retry-safe successful operation keys
- `prompt-038.md#tests` -> `prompt-038.test.mjs` lifecycle, visibility, invalid input, update/remove, unconfigured, and retry cases

## Deliverables
- `packages/shared-kernel/src/search/index.ts`
- `packages/shared-kernel/test/prompt-038.test.mjs`
- `docs/bidhaalink/implementation-progress.md`

## Test Results
- Command: `node --experimental-strip-types --test test/prompt-038.test.mjs`
- Passed: 5
- Failed: 0
- Skipped: 0
- Full Shared Kernel command: `npm.cmd run test --workspace=@bidhaalink/shared-kernel`
- Passed: 115
- Failed: 0
- Skipped: 0
- Shared Kernel typecheck: passed
- Root npm test: passed
- Web build: not run; no web source changed

## External Dependencies
- Live Meilisearch URL, API key, index configuration, and provider network are unresolved.
- Live provider adapter dependencies remain unconfigured.
- Measurable live 300ms search, 100ms autocomplete, 1s index update, and exact reliability baselines are not locally measurable.

## Unresolved Findings
- No live index/provider success is claimed.
- The implementation remains source-bounded and in-memory for the search lifecycle.

## Next Prompt
- 039

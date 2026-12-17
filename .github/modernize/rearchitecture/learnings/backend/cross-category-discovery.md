# Cross-Category Discovery

One discovery contract belongs on the existing SharedSearchStore; category-specific search services create competing indexes and bypass Kernel visibility rules.

## What Happened
Prompt 017 added `discoverAcrossCategories` as an explicit convenience entry point. It delegates to the existing search implementation, so category aggregation does not introduce a second ranking, visibility, or provider abstraction.

## Takeaway
Use `SharedSearchStore.search` and `discoverAcrossCategories` for cross-category public discovery. Keep protected records behind subject-specific authorization and do not add category-specific discovery stores.

## History
- 2026-12-14 (BidhaaLink/prompt017): explicit cross-category discovery entry point.

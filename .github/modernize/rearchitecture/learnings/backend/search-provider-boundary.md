# Search Provider Boundary

Prompt 037 closes search contracts in the existing SharedSearchStore while keeping provider and persistence runtime integrations explicitly unconfigured.

## What Happened
Prompt 037 needed typo-tolerant matching, synonyms, location filters, transparent ranking and protected visibility. The implementation remained in the existing Shared Kernel search owner and did not add category-specific stores or duplicate contracts.

## Takeaway
Keep universal search behavior in `SharedSearchStore`; preserve `nearLandmark` as ranking, use explicit country/region/location-text fields for hard location filters, and do not claim live Meilisearch indexing until an adapter and configuration exist. Add SearchIndex/SearchProvider Prisma models only when a persistence requirement is introduced.

## History
- 2026-12-14 (BidhaaLink/prompt037): closed Prompt 037 source-only search contract without live provider or migration additions.

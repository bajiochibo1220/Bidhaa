# Wallet Safeguards

Prompt 025 wallet safeguards belong in security primitives and the existing wallet owner, not in route-local helpers.

## What Happened
Fixed-window rate limiting and HMAC webhook verification were implemented in `@bidhaalink/security`. Wallet reconciliation was added to `SharedWalletStore` and restricted to the Super Admin role.

## Takeaway
Return observable retry and mismatch evidence. Never infer provider success from a webhook format or signature alone, and never expose reconciliation to a non-Super-Admin role.

## History
- 2026-12-14 (BidhaaLink/prompt025): added rate-limit, webhook verification, and reconciliation boundaries.

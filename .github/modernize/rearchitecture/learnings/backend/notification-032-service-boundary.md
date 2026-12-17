# Notification 032 Service Boundary

Prompt 032 operations stay on the existing Shared Kernel NotificationStore and use typed notify routing instead of live provider or web runtime implementations.

## What Happened
Prompt 032 added notify, owner-scoped filtering/count/read-all/dismiss/delete operations, preference updates, routing records, event records, and typed route/hooks contracts to the existing NotificationStore.

## Takeaway
Keep category-to-notification integration behind `notify`; preserve owner isolation and preference/quiet-hour routing in NotificationStore; expose route/hook shapes as contracts only until Next.js handlers or React hooks exist. Use unconfigured adapters for external channels.

## History
- 2026-12-14 (BidhaaLink/prompt032): established Prompt 032 service-operation boundary.

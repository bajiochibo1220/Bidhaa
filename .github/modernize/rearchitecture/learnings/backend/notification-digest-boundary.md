# Notification Digest Boundary

Digest batching belongs in the existing Shared Kernel NotificationStore and must preserve user and preference isolation.

## What Happened
Prompt 030 added a notification-center alias and owner-scoped digest contract. The focused test verified category filtering, read and preference isolation, medium/low opt-in delivery, critical external-channel acceptance, and unconfigured adapter behavior.

## Takeaway
Include only medium or low priority notifications in a digest. A digest item must match the owner's enabled preference type, selected daily or weekly cadence, optional category, and inclusive time window. Keep critical and high priority notifications outside batching so they are not silently downgraded.

## History
- 2026-12-14 (BidhaaLink/prompt030): established notification digest boundary and owner isolation.

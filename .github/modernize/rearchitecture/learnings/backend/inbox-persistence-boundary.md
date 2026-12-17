# Inbox Persistence Boundary

The unified Inbox belongs to the existing Shared Kernel Inbox owner; persistence mirrors it without creating category-local threads.

## What Happened
Prompt 027 found an existing participant-isolated `SharedInboxStore` and extended the exact “Let’s talk” prefill. Prisma thread, participant, message, and read-receipt models were added as persistence mirrors.

## Takeaway
Thread authorization comes from participant membership, not category names. Channel delivery adapters stay unconfigured until provider credentials exist. Feed-card context is attached to the Shared Inbox thread, not copied into a domain-local subsystem.

## History
- 2026-12-14 (BidhaaLink/prompt027): aligned Let's-talk copy and added Inbox persistence boundary.

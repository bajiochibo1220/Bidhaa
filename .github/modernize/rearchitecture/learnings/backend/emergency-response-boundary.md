# Emergency Response Boundary

Shared Kernel emergency orchestration must require explicit activation and preserve the boundary between detection, location, provider matching, notifications, consent, and audit.

## What Happened
Prompt 016 added `EmergencyResponseService` to compose existing kernel responsibilities for a chest-pain emergency flow. The implementation requires the authenticated subject to match the emergency owner and an explicit SOS tap, sorts available ER candidates by Haversine distance, and exposes missing location/provider state instead of pretending live integrations succeeded.

## Takeaway
Keep emergency orchestration domain-neutral in the Shared Kernel. ER records, GPS sources, and delivery channels are provider/domain adapters, while identity, consent, matching, notifications, and audit remain kernel contracts. Never expose an emergency event to another subject and never report provider delivery as successful from an unconfigured adapter.

## History
- 2026-12-14 (BidhaaLink/prompt016): initial emergency orchestration boundary and unconfigured-provider rule.
- 2026-12-14 (BidhaaLink/prompt042): added explicit SOS consent, provider-unavailable evidence, break-glass actor/consent checks, and delivery evidence while preserving owner isolation.

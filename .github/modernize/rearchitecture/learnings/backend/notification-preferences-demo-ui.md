# Notification Preferences Demo UI

Keep notification preference screens explicitly demo-scoped unless a live provider and API contract are supplied.

## What Happened
Prompt 033 requires a notification-preferences matrix, quiet hours, digest, language, and KPI targets. BidhaaLink implemented the Next.js view from static demo state while reusing the Shared Kernel category/channel/digest contract names and leaving delivery adapters unconfigured.

## Takeaway
- Label static matrices and staged updates as demo state.
- Display KPI targets only; do not turn targets into measured values or delivery success claims.
- Keep provider API calls and route claims absent until `NOTIFICATION_ROUTE_CONTRACT.runtimeImplemented` and a configured adapter boundary exist.
- Test source contracts for matrix labels, controls, update-progress text, accessibility structure, and provider-neutral behavior.

## History
- 2026-12-14 (BidhaaLink/Prompt 033): initial

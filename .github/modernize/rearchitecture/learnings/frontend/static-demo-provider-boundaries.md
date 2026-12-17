# Static Demo Provider Boundaries

One-sentence description: Calendar demo screens must keep provider controls visibly unconfigured and avoid live provider or KPI claims.

## What Happened

Prompt 036 added a `/calendar` demo with static events and local controls. Provider buttons show explicit unconfigured status and the existing shared `UnconfiguredCalendarSyncAdapter` contract remains untouched.

## Takeaway

Preserve the demo-only boundary by using local UI state only, source-contract tests for provider text, and explicit unresolved live KPI disclosure. Do not wire provider handlers to fabricated success responses.

## History

- 2026-12-14 (BidhaaLink/prompt-036): initial
- 2026-12-14 (BidhaaLink/prompt-039): extended the static-demo rule to `/search`; local fixtures may demonstrate layout and states, but provider/KPI copy must remain explicitly unconfigured.

# Navigation Context

Use typed local helpers for shell state and preserve provider boundaries.

## What Happened
Prompts 050-052 enhanced the existing AppShell with role-sensitive bottom navigation, bounded history, breadcrumbs, return/deep-link state, and KPI targets.

## Takeaway
Do not fabricate live navigation telemetry or external login/payment success. Keep role and haptic behavior local until real session, provider, and telemetry contracts exist.

## History
- 2026-12-14 (BidhaaLink/045-052): established bounded navigation context helpers.

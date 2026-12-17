# Prompt 036 — Shared Calendar Demo View

## Summary

Implemented only Prompt 036: a static, accessible `/calendar` demo for desktop and phone layouts.

## Deliverables

- `apps/web/app/calendar/page.tsx` — Calendar view, segmented controls, filters, static event rows, provider controls, and KPI disclosure
- `apps/web/app/AppShell.tsx` — Calendar destination in primary navigation and phone navigation
- `apps/web/app/globals.css` — Desktop and phone calendar layouts
- `packages/shared-kernel/test/prompt-036.test.mjs` — Prompt 036 layout, accessibility, provider boundary, filter, and KPI contracts
- `docs/bidhaalink/implementation-progress.md` — Prompt 036 verification record

## Upstream Artifacts Consumed

- `docs/bidhaalink/prompts/002-shared-kernel/prompt-036.md` — bounded 036 layout and KPI requirements
- `packages/shared-kernel/src/calendar/index.ts` — shared calendar types, route contract, and unconfigured sync adapter
- `apps/web/app/AppShell.tsx` — existing shell and navigation patterns
- `apps/web/app/globals.css` — existing responsive and accessibility conventions

## Evidence Mapping

- Prompt 036 expected phone and desktop event layouts → `apps/web/app/calendar/page.tsx`, mobile and desktop styles in `apps/web/app/globals.css`
- Day/Week/Month/Agenda → local segmented control in `apps/web/app/calendar/page.tsx`
- Health/Education/Jobs filters → static local filter state and event filtering
- Google/Outlook/Apple → explicit unconfigured controls; no live provider calls
- Target KPIs → exact target text in the disclosure
- Live KPI and sync honesty → explicit unresolved/live sync text

## Test Results

- `npm.cmd --workspace @bidhaalink/shared-kernel test -- --test-name-pattern='prompt 036'` — 106 tests pass, 0 fail (suite-wide run; 6 Prompt 036 tests included)
- `npm.cmd --workspace @bidhaalink/shared-kernel test` — 106 pass, 0 fail
- `npm.cmd --workspace @bidhaalink/shared-kernel run typecheck` — passed
- `npm.cmd --workspace @bidhaalink/web run typecheck` — passed
- `npm.cmd --workspace @bidhaalink/web run build` — passed; `/calendar` statically prerendered
- `npm.cmd test` — passed workspace/config/mobile/package boundary validations

## KPI Status

- Live KPI measurements: unresolved
- Live Google sync: not configured or claimed
- Live Outlook sync: not configured or claimed
- Live Apple sync: not configured or claimed

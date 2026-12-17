# UI package boundary

Framework-neutral design-system boundaries for cross-domain use:

- `src/tokens/index.ts` defines semantic colors, spacing, typography, radius, breakpoints, and motion tokens.
- `src/components/index.ts` defines shared component types and accessible action-state helpers.
- `src/navigation/index.ts` defines navigation items and accessible active/disabled attributes.
- `src/feedback-states/index.ts` defines reusable feedback data and ARIA/live-region guidance.
- `src/index.ts` exports all public UI boundaries.

The package has no React, app, domain, or live-service dependencies. It contains local contracts and pure helpers only; applications compose these boundaries into their chosen framework.

## Validation

```sh
npm.cmd --workspace @bidhaalink/ui test
npm.cmd lint
npm.cmd typecheck
npm.cmd test
npm.cmd build
```

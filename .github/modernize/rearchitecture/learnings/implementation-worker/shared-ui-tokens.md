# Shared UI Tokens

Keep shared design-system tokens exact and source-bounded.

## What Happened
Prompt 047 showed that existing app-local UI tokens differed from the Shared Kernel design scale. The implementation added exact brand, feedback, spacing, radius, shadow, breakpoint, z-index, and motion values in `packages/ui/src/tokens`.

## Takeaway
When upgrading a design-system package, preserve old public aliases only when they do not conflict, but make explicit prompt contracts first-class exported values. Keep provider and visual-audit dependencies outside source code until configured.

## History
- 2026-12-14 (BidhaaLink/045-052): established exact shared UI token scale.

# Prompt Source-Bounded UI Imports

Keep package barrel conventions compatible with boundary validators while importing a new UI module directly from Next.js when Turbopack cannot resolve barrel .js specifiers.

## What Happened
Prompt 054 added icons to the shared UI package and consumed them in `/design-system`. Changing all UI barrel exports to extensionless paths fixed the Next build but broke the existing UI/package boundary tests.

## Takeaway
Preserve the repository's existing `.js` UI barrel exports. Import a new UI module directly at the web page boundary only if package barrel consumption fails; keep source-bounded provider and runtime disclosures explicit.

## History
- 2026-12-15 (BidhaaLink/053-065): preserve barrel export style, use direct icon module import, and keep provider/routes unconfigured.

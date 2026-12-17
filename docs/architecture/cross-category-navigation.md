# Cross-category navigation contract

Cross-category routes use one canonical segment per category:

`/<category-id>/<resource>/<identifier?>`

## Context return

- A navigation handoff carries a bounded return-context reference.
- The return context is optional and must not contain credentials or secrets.
- Users return to the originating task state through an explicit, validated return route.
- A missing or invalid context falls back to the category root without redirect loops.

No Next.js routes, session state, persistence, or domain workflow is implemented by this prompt.

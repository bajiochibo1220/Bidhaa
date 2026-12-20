# Reference and current-app bugs to prevent

This list is transcribed from the owner's fixing-prompts PDF, supplemented only with limitations observed while reviewing the current repository. Items are requirements to check, not claims that every bug is currently reproduced.

## Known problems in the new app (from the fixing prompts)

- Home is described as an empty Community page rather than a compelling social feed.
- Top and bottom bars were reported as transparent.
- A floating Anchor chip exposes hard-coded example context.
- Too many unfinished modules are exposed in navigation.
- Search is duplicated across shell, feed and Search page.
- Jobs is missing from primary navigation.
- Health has duplicate standalone and directory routes and incorrect category ordering.
- Text symbols stand in for icons and categories share icons.
- Businesses are not presented as category sections/carousels.
- Raw URL slugs, typos and developer copy can leak into user-facing screens.
- Health discovery can contain non-health or demo listings.
- Some forms use native selects.
- Assistant presentation overlaps content instead of using a responsive panel/sheet.

## Reference bugs explicitly called out by the owner

- `??` replacement characters where icons should be.
- Search tags joined to IDs/numbers, e.g. `285GEMA SHOES`.
- Cover text without enough contrast.
- Letterboxing/black bars when media aspect ratio differs from its frame.
- Prices such as `2500` without `KSh` or thousands separators.
- Clipped or overlapping sub-category chips.
- Horizontal overflow on desktop profile.
- Mobile Cart label hidden behind Ask BidhaaLink.
- Business hero content clipped on the right.
- Public first-super-admin creation form.
- Empty `0 followers` / `Similar (0)` counts.

## Acceptance checks from the PDF

- No horizontal scrolling or overlap from 360px through 1536px.
- Fixed headers/bars have opaque or intentionally blurred surfaces and sufficient stacking order.
- Every icon-only action has an accessible name; one icon set is used consistently.
- Filter UI is designed rather than a native select.
- Actions communicate authentication/provider gaps honestly.
- Demo records are explicitly marked and removable.
- Health discovery contains only Health businesses.
- All prices use `KSh 2,500` formatting.
- Legal documents are not invented or represented as published before review.

## Current repository limitations confirmed in this audit

- There are no `/businesses`, business profile, login, register, jobs, dashboard or `/admin` pages in the current web route tree.
- `/inbox` and `/terms` were recently added as transparent unconfigured/placeholder pages; they are not complete messaging or legal systems.
- Feed API currently returns published public DB records and an empty list when there are no posts; trusted post author authentication is unconfigured.
- Social feed design is not the full-screen reference layout, and the PDF's snapping, cursor pagination, action counts, media gating and performance targets are not evidenced.
- Shared-kernel source modules do not establish provider wiring or durable production behavior.
- The live reference URL is confirmed accessible in Playwright at 390x844 and 1366x768. Capture paths are `docs/proof/step-1/reference-marketplace-mobile-390x844.png` and `docs/proof/step-1/reference-marketplace-desktop-1366x768.png`.
- Live public markup confirmed real listing content, guest Login/Register controls, icon-only phone navigation, one feed search, dark media-first posts and commerce actions. One live video request aborted and should not be treated as a successful media implementation check.

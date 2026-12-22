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

- The app has routes for Social, Businesses/category profiles, customer and business registration, login, Jobs, profiles/settings, and `/admin`; route presence is not evidence of complete user journeys.
- `/inbox` states that secure sign-in and the inbox service are not connected. `/terms` states that Terms of Service are not published; messaging and legal systems remain incomplete.
- Social APIs use database-backed records and signed-session checks. The customer-profile migration and authenticated local API journey passed; the temporary account and its Social content were removed. Browser-level and deployed journeys remain unverified.
- Full reference parity, all Social prompt requirements, authenticated persistence, media gating, and performance targets remain unverified. Social is still partial.
- Shared-kernel source modules do not establish provider wiring or durable production behavior.
- The reference URL was reachable for read-only inspection, but exact CSS/computed styles and pixel-level parity were not measured.

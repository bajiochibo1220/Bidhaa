# BidhaaLink visual tokens

## Evidence label

The reference app's computed CSS was not available: the reference URL could not be opened by the browser tool. The attached screenshots and owner prompt provide visual guidance but not exact sampled color values. The tokens marked **verified** come from the PDF; all other hex values below are **working estimates** and should be replaced with measured values when the reference is accessible. Do not describe estimates as exact reference values.

## Color

| Token | Value | Evidence |
|---|---|---|
| `--brand-green` | `#15803D` | Verified in the PDF |
| `--header-sage` | `#B9DCC2` | Estimate from screenshots |
| `--nav-link` | `#2563EB` | Estimate from screenshots |
| `--feed-canvas` | `#000000` | Screenshot visually black |
| `--business-sand` | `#E9D9AD` | Estimate from screenshots |
| `--profile-navy` | `#111B31` | Estimate from screenshots |
| `--card` | `#FFFFFF` | Screenshot visually white |
| `--ink` | `#172033` | Working estimate |
| `--muted` | `#667085` | Working estimate |
| `--line` | `#E5E7EB` | Working estimate |

## Type, space and shape

- One sans-serif family across the product. The precise reference family is **unverified**; use the current chosen family only until computed styles can be read.
- Spacing scale: 4, 8, 12, 16, 24, 32 px (specified in the PDF).
- Standard card radius: 12 px; sheet radius: 20 px (specified in the PDF).
- White cards use soft shadows; green commerce controls use outlined pill styles in the feed.
- Warm beige Businesses background uses a low-contrast diamond pattern.
- Fixed navigation surfaces are solid or blurred and have a clear stacking context.

## Iconography and interaction

- One icon set: Lucide (specified in the PDF). Never use emoji or text characters as icons.
- Visible keyboard focus; icon-only controls have accessible labels.
- Respect reduced motion. Animate transform and opacity only for scroll-related transitions.
- Feed surfaces are black; text over images requires a dark gradient/solid panel and WCAG AA contrast.
- Product prices use `KSh 2,500` formatting.

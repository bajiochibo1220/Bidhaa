# Prompt 054 — - FOR MEDICAL AND CATEGORY CONCEPTS

> Source prompt number: 43. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 86–89.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- For medical and category concepts
6. Sizing rules:
- Phone bottom nav: 24px + 10px label
- Phone cards: 24px (social), 28px (commerce)
- Desktop sidebar: 20px + 14px label
- Desktop cards: 20px
- Desktop toolbar: 18px + tooltip
- Tap target: ≥ 44×44px
7. Color rules:

- Social icons: neutral gray, active = primary
- Commerce icons: primary color, prominent
- Status icons: semantic (red = live, green = verified)
- Disabled: 30% opacity
- Active: full color + subtle background
8. Showcase at /design-system/icons:
- All icons with labels
- All word-nav items
- Phone vs desktop rendering
9. Tests:
- Each icon has one meaning
- Each meaning has one icon
- Accessibility
Build. Confirm with showcase. Report files, icons, KPIs.
EXPECTED LAYOUT
Icon showcase:
text
Icons
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Social
Like Comment Save nn Share n More
Communication
Notif Msg Search Home
Commerce
Cart Book Apply Buy Talk
Status
3 Verified Live Public Private
Favourites
Save to Favourites
Words (no icons)
Dental · Eye · Mental Health · Cardiology ·
Laboratory · Forms · Patients · Courses ·
Scholarships · Attachments · Requirements · ...
KPIs
•
One icon per meaning: 100%
•
One meaning per icon: 100%
•
Tap targets: ≥ 44×44px
•
Accessibility: 100%


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

# Prompt 017 — nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn

> Source prompt number: 15. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 30–32.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
ProductCard
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n TechHub Ltd 3 · 3h · n
n [Product image] n
n Lenovo ThinkPad · KES 45,000n
n [ Cart] [ Talk] n
n Save to Favourites n
n 189 12 28 nn6 n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
ServiceCard
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Aga Khan 3 · 3h · n
n [Service image] n
n Coronary Angiography · 120k n
n [ Book] [ Talk] n
n Save to Favourites n
n 234 18 45 nn12 n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
... (all 14 types)
EXPECTED FUNCTIONALITY

•
Every card renders correctly
•
Every icon displays properly
•
Every interaction works
•
Commerce vs social actions visually distinct
•
Skeleton states match layout
•
No layout shift on image load
•
Screen reader announces correctly
•
Keyboard navigable
KPIs
•
Card render: ≤ 50ms
•
Zero layout shift: 100%
•
Accessibility score: ≥ 95
•
Card types shipped: 14
•
Commerce vs social distinction: 100%
•
Tap target: ≥ 44×44px
•
Contrast ratio: ≥ 4.5:1


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

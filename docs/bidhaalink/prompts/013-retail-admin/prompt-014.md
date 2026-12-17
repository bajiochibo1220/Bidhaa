# Prompt 014 — 3. CATEGORY CONFIGS CREATED (8)

> Source prompt number: 13. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Retail Admin - Shared Across Eight Categories from scratch, in the new
BidhaaLink monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 24–26.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
3. Category configs created (8)
4. Content types registered for each category
5. Requirement templates registered
6. Seed data loaded (4000+ products)
7. Ready for Prompt 75
CONFIRM: Retail Admin is at /admin-layouts/retail (NOT in any category folder)
CONFIRM: 8 categories reference this admin via Category Registry
CONFIRM: Category-specific fields are declarative (from config)
EXPECTED LAYOUT
No UI — data + registration only.
EXPECTED FUNCTIONALITY
•
Migration succeeds
•
Retail Admin registered for 8 categories
•
8 CategoryConfigs created
•
Content types registered for each category
•
Requirement templates registered
•
Seed data loaded (4000+ products)
KPIs
•
Migration: ≤ 120s
•
Categories registered: 8
•
CategoryConfigs: 8
•
Products seeded: ≥ 4000
•
Zero duplication of admin code


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

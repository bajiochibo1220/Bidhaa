# Prompt 016 — 6. SEED DATA

> Source prompt number: 15. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Service Admin - Shared Across Seven Categories from scratch, in the new
BidhaaLink monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 25–28.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Training (Education)
Certifications (Professional Services)
6. SEED DATA

- For each of the 7 categories: 20 businesses
- 100 services per category (700 total)
- 500 staff across all
- 2000 bookings
- 500 customers
- 7 CategoryConfigs
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CONFIRMATION
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Report:
1. Migration succeeds
2. Service Admin registered for 7 categories
3. Category configs created (7)
4. Content types registered for each category
5. Requirement templates registered
6. Seed data loaded
7. Ready for Prompt 79
CONFIRM: Service Admin is at /admin-layouts/service (NOT in any category folder)
CONFIRM: 7 categories reference this admin via Category Registry
CONFIRM: Category-specific fields are declarative (from config)
EXPECTED LAYOUT
No UI — data + registration only.
EXPECTED FUNCTIONALITY
•
Migration succeeds
•
Service Admin registered for 7 categories
•
7 CategoryConfigs created
•
Content types registered for each category
•
Requirement templates registered
•
Seed data loaded
KPIs
•
Migration: ≤ 120s
•
Categories registered: 7
•
CategoryConfigs: 7
•
Services seeded: ≥ 700
•
Staff seeded: ≥ 500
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

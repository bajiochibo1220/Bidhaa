# Prompt 018 — 6. SEED DATA

> Source prompt number: 17. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Agriculture and Farming from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 31–34.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
}
6. SEED DATA
- 5 countries
- 20 crops (maize, beans, tomatoes, potatoes, rice, wheat, coffee, tea, sugarcane, etc.)
- 50 requirement templates
- 10 external weather systems
- 10 external disease systems
- 5 external market price systems
- 5 cooperatives
- 100 farms (small, medium, large)
- 50 equipment dealers
- 100 input suppliers
- 200 buyers
7. EXTERNAL SYSTEM REGISTRY
Each external system:
{
name, description, url, coverage, verified, rating, ratingCount,
usersCount, submittedBy, verifiedAt, category (weather/disease/market_price)
}
Verification workflow:
- Anyone submits link
- Platform admin reviews
- Approved → 3 badge
- Re-verified annually
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CONFIRMATION
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Report:
1. Migration succeeds
2. Agriculture registered (no sub-types)
3. Content types registered (9)
4. Requirement templates registered (100+)
5. External system registry created
6. Cooperative models created
7. Seed data loaded
8. Ready for Prompt 45
EXPECTED LAYOUT
No UI — data + registration only.
EXPECTED FUNCTIONALITY
•
Migration succeeds
•
9 content types registered
•
100+ requirement templates

•
External system registry created
•
Cooperative models created
•
Seed data loaded
KPIs
•
Migration: ≤ 60s
•
Requirement templates: ≥ 100
•
External systems registered: ≥ 25
•
Seed data: 100%
•
Zero kernel duplication


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

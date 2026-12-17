# Prompt 008 — 5. REGISTER REQUIREMENT TEMPLATES (50+)

> Source prompt number: 7. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Real Estate and Property from scratch, in the new BidhaaLink monorepo.
This is a real implementation task, not a documentation rewrite. Original source pages: 13–15.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
{ name: "MarketUpdate", cardType: "article", actions: ["read", "save"] },
{ name: "PropertyTour", cardType: "video", actions: ["like", "comment", "share", "save",
"talk"] },
{ name: "NeighborhoodHighlight", cardType: "article", actions: ["read", "save"] },
{ name: "SuccessStory", cardType: "user_post", actions: ["like", "comment", "share"] }
]);
5. REGISTER REQUIREMENT TEMPLATES (50+)
Moving services (Automotive, Home Improvement)
Cleaning (Home Improvement)
Furniture (Furniture & Home Decor)
Appliances (Home Appliances)
Insurance (FinTech)
Legal (Professional Services)
Mortgage (FinTech)
Utility setup (Home Improvement)
Interior design (Furniture, Home Improvement)
Painting (Home Improvement)
Security services (Home Improvement)
Solar installation (Technology, Home Improvement)
Water tanks (Hardware)
Internet setup (Technology)
6. SEED DATA
- 3 countries
- 5 cities
- 10 landmarks
- 100 properties (mix of houses, apartments, land, commercial)
- 20 agents
- 10 agencies
- 50 requirement templates
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CONFIRMATION
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Report files, models, registry integration, seed data.
EXPECTED LAYOUT
No UI — data + registration.
EXPECTED FUNCTIONALITY
•
Migration succeeds
•
Category registered (no sub-types)
•
7 content types registered
•
50+ requirement templates
•

Seed data loaded
KPIs
•
Migration: ≤ 60s
•
Content types: 7
•
Requirement templates: ≥ 50
•
Seed data: 100%


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

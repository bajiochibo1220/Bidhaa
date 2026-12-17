# Prompt 009 — 5. REGISTER REQUIREMENT TEMPLATES (30+)

> Source prompt number: 8. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Hospitality and Accommodation from scratch, in the new BidhaaLink
monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 15–18.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
{ name: "EventAnnouncement", cardType: "event", actions: ["rsvp", "talk"] },
{ name: "ReviewHighlight", cardType: "user_post", actions: ["like", "share"] },
{ name: "DestinationHighlight", cardType: "article", actions: ["read", "save"] }
]);
5. REGISTER REQUIREMENT TEMPLATES (30+)
Airport transfer (Automotive, Travel)
Tours and activities (Travel, Events)
Dining (Food & Dining)
Spa (Beauty & Personal Care)
Shopping (Retail)
Medical services (Health)
Currency exchange (FinTech)
Travel insurance (FinTech)
Luggage (Retail)
Clothing (Clothing & Footwear)
6. SEED DATA
- 3 countries, 5 cities
- 10 landmarks
- 50 properties (mix of hotels, lodges, guesthouses, Airbnbs)
- 200 room types
- 30 requirement templates
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CONFIRMATION
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Report files, models, registry integration, seed data.
EXPECTED LAYOUT
No UI — data + registration only.
EXPECTED FUNCTIONALITY
•
Migration succeeds
•
Category registered (no sub-types)
•
6 content types registered
•
30+ requirement templates
•
Seed data loaded
KPIs
•
Migration: ≤ 60s
•
Content types: 6
•

Requirement templates: ≥ 30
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

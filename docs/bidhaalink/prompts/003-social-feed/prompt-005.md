# Prompt 005 — REVIEWHIGHLIGHT

> Source prompt number: 5. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 6–7.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
ReviewHighlight
Travel: DestinationShowcase, PackagePromotion, TravelTip, CustomerStory,
EventAnnouncement
Real Estate: NewListing, PriceDrop, OpenHouse, MarketUpdate, PropertyTour,
SuccessStory
Events: EventAnnouncement, LineupReveal, BehindTheScenes, TicketSaleAlert,
EventRecap
FinTech: ProductAnnouncement, FinancialTip, MarketUpdate, RateUpdate,
RegulatoryNotice
Automotive: VehicleForSale, RentalOffer, MaintenanceTip, RouteAnnouncement,
ServicePromotion
Retail (Beauty, Clothing, Food, Furniture, Appliances, Hardware, Tech, Sports):
ProductPost, Promotion, BehindTheScenes, Tutorial, Review
Service (Beauty, Food, Home, Hardware, Sports, Professional, Media): ServicePost,
Availability, Transformation, Testimonial, Promotion
The Feed's KPIs
Engagement:
•
Daily active users: growing
•
Time in feed: ≥ 8 min/day
•
Sessions per day: ≥ 3
•
Scroll depth: ≥ 30 cards/session
•
Like rate: ≥ 5% of views
•

Comment rate: ≥ 0.5% of views
•
Share rate: ≥ 0.3% of views
•
Save rate: ≥ 1% of views
Commerce:
•
Add to cart rate: ≥ 5% of product views
•
Book rate: ≥ 3% of service views
•
Apply rate: ≥ 2% of job views
•
Let's talk rate: ≥ 4% of business card views
•
Conversion to transaction: ≥ 1% of feed views
•
Cross-category click: ≥ 25%
Content:
•
Posts per day: growing
•
Businesses posting: ≥ 40% of listed
•
Users posting: ≥ 10% of registered
•
Content diversity: ≥ 10 categories/day
Quality:
•
Report rate: ≤ 0.5% of content
•
Moderation response: ≤ 24h
•
False positive moderation: ≤ 5%
Favourites:
•
Favourites from feed: ≥ 20% of feed sessions
•
Favourite → handoff: ≥ 30%
THE 11 SOCIAL FEED PROMPTS


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

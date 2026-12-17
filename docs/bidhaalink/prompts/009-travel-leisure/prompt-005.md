# Prompt 005 — THE AI IN TRAVEL

> Source prompt number: 5. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Travel and Leisure from scratch, in the new BidhaaLink monorepo. This is
a real implementation task, not a documentation rewrite. Original source pages: 7–9.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Event → Travel (conference attendees → travel packages)
The AI in Travel
•
Find packages by natural language ("7-day safari in Kenya for a family of 4")
•
Plan trips from scratch ("I want to go to Zanzibar for 5 days in December")
•
Compare packages side-by-side
•
Estimate total cost (flights + hotels + tours + visa + insurance)
•
Suggest destinations based on interests
•
Visa requirements lookup
•
Best time to visit
•
Weather at destination
•

Currency conversion
The Favourites in Travel
Users save:
•
Dream destinations
•
Preferred travel agencies
•
Favorite tour operators
•
Saved packages
•
Travel guides
The Aggregation in Travel
•
"All safari packages in Kenya"
•
"All beach holidays in Zanzibar"
•
"All budget tours under $500"
•
"All cultural tours in Ethiopia"
•
"All adventure packages in East Africa"
The KPIs for Travel
Booking KPIs:
•
Bookings per day
•
Booking value
•
Conversion rate (view → inquiry → booking)
•
Cancellation rate
•
Repeat bookings
•
Referral rate
Package KPIs:
•
Packages listed
•
Package views
•
Inquiries per package
•
Bookings per package
•
Customer satisfaction
Ecosystem KPIs:
•
Handoff clicks
•
Cross-category conversions (hotel, transport, insurance)
•
Visa processing time
•
Insurance policies sold


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

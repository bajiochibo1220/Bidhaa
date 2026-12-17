# Supplemental prompt 012 — BUSINESS MODEL & MONETIZATION

> Original source prompt number: 94. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

DEEP ANALYSIS
Every platform that survives has a clear way to make money. Every platform that dies either has no model, or a
model that betrays users. This prompt defines how the platform makes money without selling users, without betraying
trust, and without limiting access for the poor.
Core principles:
Users are never the product. No data selling. No behavioral manipulation. No ads disguised as content.
Small businesses are never priced out. Free tier must be genuinely useful.
Large businesses pay for what they use. Volume-based, feature-based.
Government and NGO contracts fund public goods. Health, Education, Emergency.
Revenue grows with value, not with extraction.
Revenue streams (12):
Business Subscriptions — Free / Basic / Pro / Enterprise
Transaction Commission — 1-3% on in-platform transactions (small)

Featured Listings — Clearly labeled, not disguised
Verification Fees — Business verification (small, one-time)
API Access Fees — For large partners, high-volume API
White-Label Licensing — For governments, telcos
Data as a Service — Anonymized, aggregate, consent-gated
Payment Processing — Small markup on payments
Advertising — Carefully, labeled, limited to relevant categories
Government Contracts — Public health, disaster response, national platforms
NGO Partnerships — Health, Education, Rural access
Enterprise Contracts — Chains, franchises, corporates
THE PROMPT
text
Build the Business Model & Monetization system.
GOES IN: /kernel/business-model
PURPOSE: Define, implement, and manage the platform's revenue streams. Transparent pricing. Fair to users and
businesses.
DELIVERABLES:
1. SUBSCRIPTION TIERS
Define 4 tiers per business type:
• Free: Basic profile, limited listings, basic analytics
• Basic: Verified badge, more listings, standard analytics
• Pro: Unlimited listings, advanced analytics, API access, priority support
• Enterprise: Custom, SLA, dedicated support, custom integrations
Tier features matrix defined per category.
2. COMMISSION SYSTEM
• Configure per category (Health: 1%, Retail: 2%, Service: 3%)
• Calculated on transaction value
• Auto-deducted from business payout
• Transparent to businesses (shown in reports)

• Configurable per business (negotiated)
3. FEATURED LISTINGS
• Business can pay to feature a listing
• Clearly labeled "Sponsored" or "Featured"
• Position based on payment, not organic
• Prevents disguised manipulation
• Analytics for featured listings
4. VERIFICATION FEES
• Business verification: one-time fee (KES 1,000)
• ID verification: one-time fee (KES 500)
• License verification: per license
• Free for the first 6 months (adoption)
5. API ACCESS FEES
• Free tier: 1,000 requests/day
• Basic: 10,000 requests/day (KES 5,000/month)
• Pro: 100,000 requests/day (KES 25,000/month)
• Enterprise: unlimited (custom)
6. WHITE-LABEL LICENSING
• For governments: custom pricing
• For telcos: revenue share
• For large institutions: annual license
7. DATA AS A SERVICE
• Aggregate, anonymized only
• Consent-gated
• Sold to researchers, governments, NGOs
• Never sold to advertisers
• Never sold to data brokers
• Pricing per dataset, per period
8. PAYMENT PROCESSING
• Small markup (0.5%) on top of provider fees
• For M-Pesa, Airtel, card
• Transparent

• Optional for businesses (they can use their own)
9. ADVERTISING
• Only relevant categories
• Clearly labeled
• No misleading ads
• No political ads
• No gambling ads (except licensed operators, with responsible gambling)
• No crypto scam ads
• No health misinformation ads
• Pricing: CPM, CPC, or flat
10. GOVERNMENT CONTRACTS
• Public health dashboards
• Disease surveillance
• Disaster response coordination
• National health ID integration
• Public education campaigns
11. NGO PARTNERSHIPS
• Free or subsidized access for NGOs
• Health, Education, Rural
• Reporting for funders
12. ENTERPRISE CONTRACTS
• Custom pricing for large chains
• Dedicated support
• Custom SLAs
• Volume discounts
13. PRICING ENGINE
• Dynamic pricing rules
• Multi-currency support
• Regional pricing (purchasing power parity)
• Discount codes
• Promo periods
• Trials

14. BILLING SYSTEM
• Recurring billing
• Invoicing
• Receipts
• Dunning (failed payments)
• Proration
• Cancellation
• Refunds
15. REVENUE ANALYTICS
• MRR (Monthly Recurring Revenue)
• ARR (Annual Recurring Revenue)
• ARPU (Average Revenue Per User)
• LTV (Lifetime Value)
• CAC (Customer Acquisition Cost)
• Churn rate
• Revenue by stream
• Revenue by category
• Revenue by region
16. FINANCIAL PROJECTIONS
• 3-5 year model
• Unit economics per category
• Payback period
• Path to profitability
17. INVESTOR DASHBOARD
• Real-time metrics
• Cohort analysis
• Growth metrics
• Unit economics
• Board reports
18. ADMIN UI
• Pricing configuration
• Subscription management
• Commission rates per category
• Feature flags per tier

• Revenue dashboards
• Forecasting tools
19. TEST
• Integration: subscription flow
• Integration: commission calculation
• Integration: billing cycle
• E2E: upgrade/downgrade flow
CONFIRMATION:
Report files, tiers, revenue streams, tests, KPIs, screenshots.
EXPECTED LAYOUT
Desktop — Revenue Dashboard:
text
n Revenue Dashboard
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
MRR: KES 12.4M
ARR: KES 148.8M
Growth: +18% MoM
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Revenue by Stream:
Subscriptions: 45% (KES 5.6M)
Commissions: 30% (KES 3.7M)
Featured: 10% (KES 1.2M)
Verification: 5% (KES 0.6M)
API: 5% (KES 0.6M)
Data: 5% (KES 0.6M)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Revenue by Category:
Health: 25%
Retail: 22%
Education: 18%
FinTech: 15%
Other: 20%
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Unit Economics:
ARPU: KES 450/month

CAC: KES 800
LTV: KES 5,400
LTV:CAC: 6.75 3
Payback: 1.8 months 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Subscriptions][Commissions][Featured]
[Verification][API][Data][Analytics]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
KPIs
MRR growth: ≥ 15% MoM
LTV:CAC: ≥ 5
Payback: ≤ 3 months
Gross margin: ≥ 75%
Free-to-paid conversion: ≥ 5%
Churn: ≤ 3%/month
Revenue from users (data): $0
Revenue from businesses: 100%


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

# Supplemental prompt 026 — ANALYTICS & BUSINESS INTELLIGENCE

> Original source prompt number: 108. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

DEEP ANALYSIS
Every decision — product, marketing, operations, finance — must be data-driven. This requires a proper analytics
and BI layer, not just basic dashboards.
What's needed:
Event tracking — Every user action captured
Data warehouse — Central store for analysis
ETL pipelines — Move data from production to warehouse
BI tools — Looker, Tableau, Metabase

Cohort analysis — Retention, churn, LTV
Funnel analysis — Conversion at each step
Attribution — Which channel drove which conversion
Experimentation — A/B testing framework
Feature flags — Gradual rollouts
Real-time dashboards — Executive, product, marketing, ops
Self-serve analytics — Non-technical teams query data
THE PROMPT
text
Prompt 107 (Enterprise) is complete.
NOW BUILD: Analytics & Business Intelligence.
GOES IN: /kernel/analytics
PURPOSE: Data-driven decision making. Event tracking, data warehouse, BI, experimentation.
DELIVERABLES:
1. EVENT TRACKING
• Event schema (name, properties, user, timestamp, context)
• SDK (JS, mobile) for automatic tracking
• Backend event emission
• Event validation
• Batch ingestion
• Real-time streaming option
Event types:
• User events (signup, login, profile view, settings change)
• Content events (post, like, comment, share, save)
• Commerce events (view, add to cart, checkout, purchase, refund)
• Booking events (search, book, cancel, complete)
• Category events (per category)
• AI events (chat, recommendation, matching)
• Search events (query, click, result)
• Error events
• Performance events

2. DATA WAREHOUSE
• BigQuery, Snowflake, or Redshift
• ETL pipelines (Airbyte, Fivetran, or custom)
• Data models (star schema, normalized)
• Data quality checks
• Data lineage
• Access controls
• Data retention
3. COHORT ANALYSIS
• User cohorts (by signup date, channel, category, behavior)
• Retention curves
• LTV by cohort
• Churn by cohort
• Engagement by cohort
4. FUNNEL ANALYSIS
• Signup funnel
• Search → view → book → pay funnel
• Browse → add to cart → checkout funnel
• Application → interview → hire funnel
• Onboarding funnel
• Per-category funnels
5. ATTRIBUTION
• Channel attribution (organic, paid, referral, social, email)
• Multi-touch attribution
• First-touch, last-touch, linear
• Cohort-based attribution
• Revenue attribution
6. EXPERIMENTATION
• A/B testing framework
• Multivariate testing
• Feature flags (per user, per segment)
• Rollout (1%, 5%, 25%, 50%, 100%)
• Rollback
• Statistical significance

• Guardrail metrics
• Long-term holdouts
7. REAL-TIME DASHBOARDS
• Executive (KPIs, growth, revenue)
• Product (feature usage, funnels, retention)
• Marketing (CAC, LTV, ROAS, channel performance)
• Operations (uptime, latency, errors, support)
• Finance (revenue, margin, cash)
• Category-specific dashboards
8. SELF-SERVE ANALYTICS
• SQL editor (Metabase, Mode, or custom)
• Query library
• Saved queries
• Sharing
• Row-level security
• Data catalog
9. ADMIN UI
• Dashboard builder
• Event explorer
• Cohort builder
• Funnel builder
• A/B test manager
• Data catalog
• Access management
10. PRIVACY
• Anonymization (PII removed at ingestion)
• Consent-gated tracking
• Data retention (per policy)
• Right to erasure
• Data export for users
• GDPR/ODPC compliance
11. TEST
• Unit: event emission

• Integration: ETL pipeline
• Integration: dashboard
• E2E: A/B test end-to-end
CONFIRMATION:
Report files, features, tests, KPIs, screenshots.
EXPECTED LAYOUT
Desktop — Executive Dashboard:
text
n Executive Dashboard
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Today] [Week] [Month] [Quarter] [Year]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Key Metrics:
Users: 12.4M (↑18% MoM)
Businesses: 45k (↑12%)
Transactions: 234k (↑22%)
Revenue: KES 245M (↑15%)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Growth:
New Users: 456k
New Businesses: 1,234
Churn: 2.3%
NPS: 47
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Revenue by Category:
Health: 25% (KES 61M)
Education: 18% (KES 44M)
Retail: 22% (KES 54M)
FinTech: 15% (KES 37M)
Other: 20% (KES 49M)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Funnel (Search → Book):
Search: 100%
View: 45%
Book: 12%
Pay: 8%

nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Cohort Retention (D30):
Jan: 42%
Feb: 44%
Mar: 46%
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Export] [Share] [Schedule]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Desktop — Event Explorer:
text
Event Explorer
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Event: [booking.created t]
Filter: [Category = Health] [Date = Last 7 days]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Results: 12,456 events
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Sample events:
Time | User | Category | Provider | Value
14:23:45 | U-12345 | Health | Aga Khan | 3,000
14:23:12 | U-12346 | Health | Nairobi | 2,500
14:22:56 | U-12347 | Health | MP Shah | 1,800
...
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Export CSV] [Visualize] [Save Query]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
KPIs
Data completeness: 100%
Event latency: ≤ 5 min (batch), ≤ 1s (stream)
Dashboard load: ≤ 2s
Query response: ≤ 5s
A/B test significance: p < 0.05
Privacy compliance: 100%


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

# Supplemental prompt 034 — THE FLEXIBLE TIME-BANK VISIBILITY ENGINE

> Original source prompt number: 134. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

text
Build the Flexible Time-Bank Visibility Engine.

GOES IN: /kernel/visibility-engine
PURPOSE: Implement a pay-as-you-go visibility bank for users and businesses. Pay hourly, daily, monthly, or yearly.
DELIVERABLES:
1. PRISMA MODELS
• VisibilityPlan: id, name, baseMonthlyPrice (default 1500), yearlyDiscount (0.3), dailyMarkup (10), hourlyMarkup (7.5),
currency
• VisibilityWallet: id, userId, businessId, balanceSeconds (BigInt), status (active/expired), lastTopUpAt
• VisibilityTransaction: id, walletId, amount, type (top_up, deduction), reference (job_apply/business_boost), createdAt
2. PRICING CALCULATION ENGINE
• Yearly: baseMonthlyPrice * 12 * (1 - yearlyDiscount)
• Monthly: baseMonthlyPrice
• Daily: (baseMonthlyPrice / 30) + dailyMarkup
• Hourly: (Daily / 24) + hourlyMarkup
3. TIME BANKING LOGIC
• When user pays, convert money to `balanceSeconds`.
• 1 Hour of visibility = 3600 seconds.
• When user performs a gated action (e.g., apply for job, boost a post), deduct time based on action cost (e.g., Apply =
1 hour, Boost = 24 hours).
• Real-time countdown: "You have 6 months, 12 days, 4 hours left."
4. GATED ACTIONS (What requires Time-Bank)
• Job Seekers: Viewing AI-matched jobs, applying to jobs, downloading CV.
• Businesses: Getting verified badge, boosting posts, appearing in "Featured" directory.
• Professionals: Appearing in top search results.
5. FREE ACTIONS (What does not require Time-Bank)
• Scrolling social feed.
• Liking, commenting, sharing normal posts.
• Chatting with friends.
• Posting text/images (organic feed).
• Employers posting jobs (Free to build the job pool).
6. UI/UX
• **Top-Up Modal:** Shows 4 options:
• Yearly (KES 12,600) - Save 30%
• Monthly (KES 1,500)
• Daily (KES 60)

• Hourly (KES 10)
• **Time Bank Widget:** A floating widget or a card in the Profile showing:
• "Visibility Bank"
• "6 Months, 12 Days, 4 Hours"
• [Top Up] button
• **Gated Prompt:** When a user tries to apply for a job with 0 balance:
• "Insufficient visibility time. Top up KES 10 for 1 hour of access."
7. API
• POST /api/visibility/top-up
• GET /api/visibility/balance
• POST /api/visibility/deduct
• GET /api/visibility/pricing
8. TESTS
• Unit: Math calculation (make sure hourly, daily, monthly, yearly math is accurate).
• Integration: Top up via M-Pesa -> balance increases -> apply for job -> balance decreases.
• E2E: User with 0 balance -> prompted to pay -> pays -> applies.
CONFIRMATION:
Report files, math logic, tests, KPIs.


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

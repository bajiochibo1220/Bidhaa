# Supplemental prompt 045 — SUPER ADMIN SUBSCRIPTION & PRICING ENGINE

> Original source prompt number: 145. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

text
Build the Super Admin Subscription & Pricing Engine.
GOES IN: /kernel/platform-admin/pricing
PURPOSE: Ensure that ONLY the Super Admin (Founder) can create, edit, or delete subscription tiers and visibility
pricing (Time-Bank).
DELIVERABLES:
1. PRISMA MODELS
• PricingPlan: id, name (e.g., "Standard Monthly", "Hourly Access"), basePrice, discountRate, isActive, createdBy
(must be Super Admin ID), updatedAt.
• PricingAuditLog: id, changedBy, previousData, newData, timestamp.
2. ACCESS CONTROL
• ONLY the Super Admin (Level 1) can access this dashboard.
• Any other admin gets a 403 Forbidden error.
3. UI FEATURES
• **Pricing Matrix:** A table showing Hourly, Daily, Monthly, Yearly pricing.

• **Edit Mode:** The Super Admin can type a new Monthly base price. The system automatically recalculates the
Hourly, Daily, and Yearly prices using the formula.
• **Publish Changes:** A button to push the new prices to production.
• **Time-Bank Sandbox:** A calculator where the Super Admin can type in "100 KES" and see exactly how many
hours/days of visibility the user will get.
4. TESTS
• Integration: Super Admin can change the price.
• Security: A Level 2 Manager tries to access the pricing route -> Access Denied.
CONFIRMATION:
Report files, UI, tests.


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

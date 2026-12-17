# Prompt 026 — SKU: [NIV-001]

> Source prompt number: 23. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Retail Admin - Shared Across Eight Categories from scratch, in the new
BidhaaLink monorepo. This is a real implementation task, not a documentation rewrite. Original source pages: 52–55.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Stock: [120]
SKU: [NIV-001]
Category: [Body Care n]
Subcategory: [Lotions n]
Tags: [#lotion #body-care]
Status: [Active n]
Beauty-specific:
Brand: [Nivea]
Skin Type: [All n]
Hair Type: [N/A]
Ingredients: [..........]
Expiry Date: [2027-06-30]
Cruelty-Free: n
Volume: [400ml]
Shade: [N/A]
Badges (auto-applied):
n Cruelty-Free
n Organic
n Vegan
n New
[Save] [Preview] [Publish]
Desktop — Category-Specific Product Form (Technology):
text
Add Product · Technology & Electronics
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Basic:
Name: [iPhone 15 Pro Max]
Description: [..........]
Images: [Upload]
Video: [Upload]
Price: [KES 189,000]
Currency: [KES n]
Discount: [0%]
Stock: [25]
SKU: [APL-IP15PM]
Category: [Phones n]
Subcategory: [Smartphones n]
Tags: [#apple #iphone #5g]
Status: [Active n]
Technology-specific:
Brand: [Apple]
Specs: [..........]
Warranty: [1 year Apple]
Condition: [New n]
Color: [Blue n]
Model: [iPhone 15 Pro Max]
Connectivity: [5G, WiFi 6E, Bluetooth 5.3]
Badges (auto-applied):
n Original

n Refurbished
n Warranty
n Trade-In
Options (customer-facing):
n Offer device setup (+KES 2,000)
n Accept trade-in
n Offer extended warranty (+KES 15,000)
[Save] [Preview] [Publish]
EXPECTED FUNCTIONALITY
•
All 8 categories' admin works
•
Category-specific product form works
•
Category-specific order processing works
•
Inventory management works (with category-specific rules)
•
Order management works
•
Returns processing works
•
Promotions work
•
Analytics work (category-specific)
•
Handoffs work
•
Cascading works
•
Finance private
KPIs
•
Scope: 100%
•
Product creation: ≤ 5 min (per category)
•
Order processing: ≤ 2 min
•
Category-specific flows: 100% (8/8)
•
Field injection: 100%
•
Handoff clicks: ≥ 30%
•
Finance privacy: 100%


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

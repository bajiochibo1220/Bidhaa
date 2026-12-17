# Supplemental prompt 008 — TRUST & SAFETY ADMIN

> Original source prompt number: 90. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

THE PROMPT
text
Prompt 89 (Security Admin) is complete.
NOW BUILD: Trust & Safety Admin.
GOES IN: /kernel/platform-admins/trust-safety
PURPOSE: Keep the platform safe. Content moderation. Fraud detection. CSAM. Fake accounts.
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
DELIVERABLES
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
1. CONTENT MODERATION
• Per category
• Per content type (posts, products, services, reviews, images, videos)
• Automated moderation (AI)
• Human moderation queue
• Appeals
• Transparency reports
2. CSAM DETECTION
• Hash-matching (PhotoDNA, NCMEC)
• Automated flagging
• Immediate removal
• Law enforcement reporting

• User notification
• Account termination
3. FRAUD DETECTION
• Fake accounts
• Fake businesses
• Fake reviews
• Payment fraud
• Refund fraud
• Identity theft
• Account takeover
• ML-based detection
• Manual review
4. MISINFORMATION
• Medical misinformation (Health)
• Financial misinformation (FinTech)
• Election misinformation
• General misinformation
• Fact-checking
• Warning labels
• Removal
5. HARASSMENT
• Detection
• Reporting
• Removal
• User protection
• Blocking
• Muting
6. SPAM
• Detection
• Removal
• Rate limiting
• Account suspension
7. REVIEW MANIPULATION

• Fake review detection
• Review bombing detection
• Incentivized review detection
• Pattern analysis
8. ADMIN UI
• Moderation queue
• Review dashboard
• Fraud dashboard
• CSAM dashboard
• Appeals
• Transparency
9. TESTS
• Unit: each detection
• Integration: full moderation flow
• E2E: report → review → action → appeal
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CONFIRMATION
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Report files, tests, KPIs.
EXPECTED LAYOUT
Desktop — Trust & Safety:
text
nn Trust & Safety
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Content (24h):
Reported: 234
Auto-flagged: 456
Removed: 45
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CSAM (24h):
Detected: 3
Removed: 3 3
Law enforcement notified: 3 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Fraud (24h):

Fake accounts: 12
Fake reviews: 34
Fake businesses: 5
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Misinformation (24h):
Flagged: 12
Labeled: 8
Removed: 4
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Appeals (24h): 12
Resolved: 8
Pending: 4
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Moderation][CSAM][Fraud][Misinfo][Appeals]
[Transparency]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
KPIs
Content moderation response: ≤ 24h
CSAM detection: ≥ 99%
CSAM removal: ≤ 1h
Fraud detection: ≥ 90%
False positive: ≤ 5%
Appeal resolution: ≤ 72h
Transparency report: quarterly


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

# Supplemental prompt 039 — THE VERIFICATION, EDITORIAL & TRUST TEAMS

> Original source prompt number: 139. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

text
Build the Verification, Editorial, and Trust & Safety dashboards.
GOES IN: /kernel/platform-admin/operations
PURPOSE: Give your internal teams the tools to keep the platform safe, verified, and jargon-free.
DELIVERABLES:
1. THE VERIFICATION DASHBOARD
• Queue of pending businesses waiting for the Blue Checkmark.
• View uploaded documents (Business License, Tax ID, Owner ID).
• Side-by-side comparison of license name vs. registered business name.
• [Approve] / [Reject] buttons.
• Reject reasons: "Blurry image", "License expired", "Name mismatch".
• On approval -> System sends notification to business -> Badge appears.
2. TRUST & SAFETY (MODERATION) DASHBOARD
• Queue of reported content (posts, reviews, users).
• AI auto-flags (e.g., CSAM, hate speech).
• Human reviewer views the post.
• Actions: [Keep] [Remove] [Warn User] [Ban User] [Escalate to Law Enforcement].
• Audit log of every decision.
3. THE EDITORIAL & PLAIN LANGUAGE TEAM DASHBOARD

• Queue of AI-generated "Simple English" translations.
• Reviewers check if the AI simplified the medical, legal, or technical jargon correctly.
• Edit the text if the AI made a mistake.
• Approve the translation so it appears on the feed.
• Manage the Universal Glossary (Add new words, fix definitions).
4. CUSTOMER SUPPORT DASHBOARD
• Ticket queue (filtered by category, urgency, language).
• User profile side-panel (shows Time-Bank balance, verification status).
• Canned responses (quick replies in multiple languages).
• Escalation button to Level 2 (Engineering/Tech).
5. TESTS
• Integration: Verify a business -> Badge appears on their profile.
• Integration: Remove a post -> disappears from feed, user gets notified.
• E2E: Full cycle of a support ticket.
CONFIRMATION:
Report files, UI, tests, KPIs, screenshots.


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

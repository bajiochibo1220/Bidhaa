# Supplemental prompt 043 — THE CHIEF OFFICER & ESCALATION DASHBOARD

> Original source prompt number: 143. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

text
Build the Chief Officer & Escalation Dashboard.
GOES IN: /kernel/platform-admin/executives
PURPOSE: A dedicated dashboard for the C-Suite to handle VIPs, Legal Threats, PR Crises, and extreme
escalations.
DELIVERABLES:
1. THE EXECUTIVE INBOX
• Only visible to Level 1 and Level 2 (You, CEO, CTO, CMO, Legal Counsel).
• Filtered strictly for:
• **Legal Threats** (Keywords: "lawyer", "sue", "court", "police").
• **PR/Media** (Keywords: "journalist", "press", "reporter", "Twitter").
• **VIP Users** (High-value businesses, major investors, government officials).
• **Data Breaches / Security** (Keywords: "hacked", "stolen data", "bug bounty").
2. SENTIMENT ANALYSIS (AI-Powered)

• The AI reads every incoming ticket.
• If it detects extreme anger, distress (mental health), or high-profile PR risk, it automatically flags it with a n RED
ALERT and routes it to the Executive Inbox.
• AI Summary: "User is extremely angry because their account was hacked. They are threatening to post on X
(Twitter). Needs immediate CTO review."
3. THE CRISIS COMMAND CENTER
• A private chat room (like Slack) built into the dashboard.
• If a PR crisis hits, the CEO, CMO, and Legal can chat in real-time inside the dashboard to draft a response.
• [Lock Platform] button (Kill switch).
4. EXECUTIVE REPLIES
• When a Chief Officer replies, it is badged with "Executive Office" (e.g., "Reply from the Office of the CEO").
• This instantly calms down angry users.
5. TESTS
• Integration: AI sentiment analysis flags an angry post.
• E2E: A legal threat ticket routes directly to Legal Counsel.
CONFIRMATION:
Report files, UI, tests, KPIs.


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

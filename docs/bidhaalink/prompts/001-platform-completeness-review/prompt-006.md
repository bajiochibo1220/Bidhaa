# Supplemental prompt 006 — USER MANAGEMENT ADMIN

> Original source prompt number: 88. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

THE PROMPT
text
Prompt 87 (AI Admin) is complete.
NOW BUILD: User Management Admin.
GOES IN: /kernel/platform-admins/user-management
PURPOSE: Manage users at scale. Support, verification, disputes, suspensions, appeals.
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
DELIVERABLES
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
1. USER SUPPORT
• Tier 1 (front line, multi-language)
• Tier 2 (escalations)
• Tier 3 (engineering support)
• SLA: 24h first response
• Ticket management
• Knowledge base
• Canned responses
• CSAT tracking
2. USER VERIFICATION
• Email verification
• Phone verification
• ID verification (KYC for high-trust)
• Document review
• Ongoing monitoring
3. USER DISPUTES
• Between users
• Between user and business
• Between business and business
• Dispute resolution process
• Escalation paths

• Arbitration
4. USER SUSPENSIONS
• Temporary suspension
• Permanent ban
• Reasons
• Appeal process
• Notification
5. USER APPEALS
• Submission
• Review
• Decision
• Notification
• Transparency
6. ADMIN UI
• Dashboard (users, tickets, disputes)
• User search
• User profile view
• Action panel
• Audit log
7. TESTS
• Unit: each action
• Integration: full dispute flow
• E2E: suspension → appeal
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CONFIRMATION
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Report files, flow, tests, KPIs.
EXPECTED LAYOUT
Desktop — User Management:
text
n User Management
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Users: 12.4M

Active: 4.5M
New (24h): 4,567
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Support Tickets:
Open: 234
In Progress: 89
Resolved (24h): 456
SLA Compliance: 98% 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Disputes:
Open: 45
In Mediation: 12
Resolved (30d): 234
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Suspensions (24h): 12
Appeals (24h): 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Users][Tickets][Disputes][Suspensions][Appeals]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
KPIs
First response: ≤ 24h
Resolution: ≤ 72h
CSAT: ≥ 4.5/5
Dispute resolution: ≤ 30 days
Appeal resolution: ≤ 7 days
SLA compliance: ≥ 95%


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

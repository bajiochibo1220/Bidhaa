# Supplemental prompt 038 — PLATFORM ADMIN HIERARCHY & RBAC (Role-Based Access Control)

> Original source prompt number: 138. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

text
Build the Platform Admin Hierarchy and Role-Based Access Control.
GOES IN: /kernel/platform-admin
PURPOSE: Create a strict internal hierarchy for platform employees. Ensure every team has a dashboard but cannot
access data outside their permission level.
DELIVERABLES:
1. PRISMA MODELS
• PlatformDepartment: id, name (e.g., "Engineering", "Data", "Verification", "Support"), description
• PlatformRole: id, departmentId, name (e.g., "CTO", "Lead Developer", "Data Scientist", "Verification Officer"),
permissions (JSON), level (1-5)
• PlatformEmployee: id, userId, departmentId, roleId, status (active/suspended), joinedAt
• PlatformActionLog: id, employeeId, action, target (e.g., User ID, Business ID), ipAddress, timestamp
2. HIERARCHY LEVELS
• Level 1: Super Admin (You) - Access to everything.
• Level 2: Managers (CTO, CISO, CDO, COO) - Access to their specific department's dashboards and logs.
• Level 3: Team Leads - Can approve actions, cannot change system settings.
• Level 4: Staff (Support agents, moderators, verifiers) - View only specific tasks, cannot see PII (Personally
Identifiable Information) like full credit cards.
3. ACCESS CONTROL (RBAC)
• Only Level 1 can: Delete databases, change global pricing, access the Time-Bank revenue.
• Only Level 2/3 can: Approve business verifications, ban users, push code to production.
• Only Level 4 can: Reply to support tickets, flag content for review.
• Everyone: Must have MFA enabled. Every action is logged.
4. THE MASTER SUPER ADMIN DASHBOARD (For You)
• Global KPIs: Total Users, Total Revenue, Platform Uptime, Active Alerts.
• Department Overview: What is each team doing right now?
• System Health: API status, DB status, AI usage limits.
• Emergency Kill Switch: Button to disable the feed, disable transactions, or lock down the platform.
5. DEPARTMENT DASHBOARDS
• Engineering: Git commits, server load, error logs.
• Data & AI: Model accuracy, API costs, matching success rates.

• Verification: Queue of IDs and licenses waiting for approval.
• Support: Open tickets, response times.
• Trust & Safety: Moderation queue (reported posts).
6. API & SECURITY
• All Platform Admin routes are prefixed with `/api/internal/`
• IP Whitelisting required for Platform Admins (they can only access from the office or VPN).
• TOTP (Authenticator App) required for all admins.
7. TESTS
• Unit: RBAC permissions (A support agent cannot delete a user).
• Integration: Logging works for every platform admin action.
• E2E: Super Admin can see all dashboards; Department staff only see theirs.
CONFIRMATION:
Report files, RBAC matrix, tests, KPIs, screenshots.


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

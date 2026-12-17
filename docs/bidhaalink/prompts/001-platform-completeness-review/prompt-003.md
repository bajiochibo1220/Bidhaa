# Supplemental prompt 003 — PLATFORM ADMIN HIERARCHY

> Original source prompt number: 85. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

THE PROMPT
text
Prompt 84 (Account Deletion) is complete.
NOW BUILD: Platform-Level Admin Hierarchy.
GOES IN: /kernel/platform-admins
PURPOSE: The platform itself (beyond businesses) has its own admins. C-Suite + operational admins. Role-based.
Audited. Least privilege.
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
DELIVERABLES
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
1. C-SUITE (LEADERSHIP)

Create admin roles for:
• CEO
• CTO
• COO
• CFO
• CMO
• CPO
• Chief Data Officer
• Chief AI Officer
• Chief Security Officer (CISO)
• Chief Compliance Officer
• Chief Privacy Officer / DPO
• Chief Medical Officer
• Chief Education Officer
• Chief People Officer
• Chief Legal Officer
• Chief Trust & Safety Officer
2. OPERATIONAL ADMINS (17 domains)
**1. Database Admins**
• DB Architect
• DB Operations
• DB Security
• DB Performance
**2. AI Admins**
• Model Training
• Model Deployment
• Model Monitoring
• Prompt Engineering
• Guardrails
• Bias Detection
**3. User Management Admins**
• Tier 1 Support
• Tier 2 Support
• Tier 3 Support
• Verification (KYC)
• Disputes
• Suspensions

• Appeals
**4. Security Admins**
• SOC Analyst
• Incident Response
• Threat Intelligence
• Vulnerability Management
• Penetration Testing
• Bug Bounty
**5. Trust & Safety Admins**
• Content Moderation (per category)
• CSAM Detection
• Fraud Detection
• Fake Account Detection
• Review Manipulation
• Spam
**6. Compliance Admins**
• Regulatory Reporting
• Audit Support
• Data Protection
• AML/KYC
**7. Business Verification Admins**
• License Verification
• Ownership Verification
• Address Verification
• Ongoing Monitoring
**8. Payment Operations Admins**
• Reconciliation
• Disputes
• Chargebacks
• Fraud
• Settlements
**9. Support Admins**
• Front line
• Escalations
• Engineering Support
**10. Content Admins**

• Editorial
• Translation
• Content Quality
**11. Partnership Admins**
• Government
• NGO
• Corporate
• Telco
**12. Analytics Admins**
• Data Science
• BI
• Reporting
**13. Infrastructure Admins**
• Cloud
• Network
• CDN
• Cost
**14. Integration Admins**
• API Partners
• Third-Party Services
**15. Legal Admins**
• Contracts
• Litigation
• IP
**16. Regional Admins**
• Per country/region
• Local compliance
**17. Category Admins**
• Per category
3. ACCESS LEVELS
• Tier 1 (Support): Limited read
• Tier 2 (Support Lead): Read, modify with approval
• Tier 3 (Engineering Support): Full read, modify with audit
• Domain Admin: Full within domain
• Super Admin: Full platform (Founder/CEO only, max 2)

• Break-glass: Emergency access (audit + review)
4. ACCESS RULES
• Platform Admins cannot see user data unless required for specific job
• Platform Admins cannot modify user data without audit log entry
• Platform Admins cannot access business operational data
• Platform Admins can see platform analytics (aggregate)
• Platform Admins can manage their domain
• All admin actions logged
• All admin access time-bound
• All admin access requires MFA
• All admin access reviewed quarterly
5. ADMIN UI
**Dashboard per domain:**
• KPIs relevant to domain
• Pending actions
• Recent activity
• Alerts
**Sidebar:**
• Home
• [Domain-specific pages]
• Audit log
• Settings
**Actions:**
• Every action requires confirmation
• Sensitive actions require MFA + reason
• All actions logged
6. AUDIT LOG (admin-specific)
Every admin action logs:
• Admin ID
• Admin role
• Action
• Target (user, business, content)
• Reason (if required)
• IP
• Device

• Timestamp
• Old value → new value
• Approval chain (if required)
Audit log is:
• Immutable
• Append-only
• Time-locked
• Access-controlled
• Reviewed quarterly
7. APPROVAL WORKFLOWS
Sensitive operations require approval:
• User data export → 2 admins
• User data modification → 2 admins
• Business suspension → 2 admins
• Content takedown → 2 admins
• Break-glass access → 1 admin + auto-review
• Bulk operations → 2 admins
8. TESTS
• Unit: each role has correct permissions
• Integration: permission escalation prevented
• Integration: audit log captures all actions
• Integration: approval workflows work
• E2E: full admin flow per domain
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CONFIRMATION
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Report files, roles, tests, KPIs, screenshots.
EXPECTED LAYOUT
Desktop — Platform Admin Dashboard (CISO):
text
n Security Operations Center
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Threat Level: n Normal
Active Incidents: 0

Alerts (24h): 12 (all resolved)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Quick Actions:
[Incidents][Threats][Vulnerabilities][Audits]
[Access Reviews][Bug Bounty][Training]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Recent Activity:
• Vulnerability scan completed
• 3 phishing attempts blocked
• Access review for Finance team
• New bug bounty submission (awaiting triage)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
KPIs:
MTTR: 45 min 3
MTTD: 8 min 3
False Positive Rate: 3% 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Desktop — Audit Log:
text
Audit Log
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Filters: [Admin n] [Action n] [Target n] [Date n]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Time | Admin | Action | Target | Reason
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
14:23 | J.Smith| user.view | U-12345 | Support ticket #4567
14:15 | M.Doe | user.export | U-12345 | GDPR request (approved)
14:10 | A.Brown| content.rm | P-98765 | CSAM (auto-flagged)
14:05 | C.Green| biz.suspend | B-12345 | Fraud (2 admins approved)
13:58 | J.Smith| break-glass | U-12345 | Emergency (auto-review)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Export Log] [Filter] [Search]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
KPIs
Role-based access enforced: 100%
Audit log completeness: 100%

Audit log immutability: 100%
Approval workflow compliance: 100%
Access review completion: quarterly 100%
Break-glass review: ≤ 24h
Admin MFA adoption: 100%
Least privilege violations: 0


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

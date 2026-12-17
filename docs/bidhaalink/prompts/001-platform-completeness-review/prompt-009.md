# Supplemental prompt 009 — COMPLIANCE ADMIN

> Original source prompt number: 91. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

THE PROMPT
text
Prompt 90 (Trust & Safety Admin) is complete.
NOW BUILD: Compliance Admin.
GOES IN: /kernel/platform-admins/compliance
PURPOSE: Regulatory compliance across all regions. Audits. Data protection. AML/KYC.
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn

DELIVERABLES
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
1. REGULATORY COMPLIANCE
• Per country
• Per category
• Per activity
• Regulatory registry
• License tracking
• Reporting requirements
• Updates
2. DATA PROTECTION
• GDPR compliance
• ODPC compliance (Kenya)
• NDPR (Nigeria)
• DPDP (India)
• LGPD (Brazil)
• PIPL (China)
• CCPA/CPRA (California)
• Data Subject Access Requests (DSAR)
• Right to erasure
• Right to portability
• Data processing agreements
3. AML/KYC
• Identity verification
• Transaction monitoring
• Suspicious activity reporting (SAR)
• Sanctions screening
• PEP screening
• Record keeping (5+ years)
4. AUDITS
• Internal audits (quarterly)
• External audits (annual)
• SOC 2 Type II
• ISO 27001

• PCI-DSS
• Regulatory audits
5. REPORTING
• Regulatory reports
• Transparency reports
• Compliance dashboards
• Incident reports
• Breach notifications
6. TRAINING
• Security awareness (quarterly)
• Compliance (annual)
• Data protection (annual)
• Anti-fraud (annual)
• Role-specific
7. ADMIN UI
• Compliance dashboard
• Regulatory registry
• Audit tracking
• DSAR management
• AML/KYC dashboard
• Reports
8. TESTS
• Unit: each compliance flow
• Integration: end-to-end compliance
• Audit simulation
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CONFIRMATION
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Report files, flows, tests, KPIs.
EXPECTED LAYOUT
Desktop — Compliance Dashboard:
text
n Compliance

nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Regions: 15 countries
Regulations tracked: 34
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
DSAR (30 days):
Received: 234
Completed: 230
Pending: 4
Avg Response: 12 days 3 (GDPR: 30 days)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
AML/KYC:
Verifications (24h): 456
SARs filed: 12
Sanctions hits: 3 (all resolved)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Audits:
SOC 2 Type II: 3 (next Q2)
ISO 27001: 3 (next Q4)
PCI-DSS: 3 (annual)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Breach Notifications: 0
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Regulations][DSAR][AML/KYC][Audits][Reports]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
KPIs
DSAR response: ≤ 30 days (GDPR)
AML/KYC compliance: 100%
SAR filing: 100%
Audit findings: 0 critical
Training completion: 100%
Transparency report: quarterly


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

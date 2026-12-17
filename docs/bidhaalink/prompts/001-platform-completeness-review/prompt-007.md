# Supplemental prompt 007 — SECURITY ADMIN

> Original source prompt number: 89. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

THE PROMPT
text
Prompt 88 (User Management Admin) is complete.
NOW BUILD: Security Admin.
GOES IN: /kernel/platform-admins/security
PURPOSE: Protect the platform from attackers. Defense in depth. Incident response. Compliance.

nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
DELIVERABLES
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
1. DEFENSE IN DEPTH (10 LAYERS)
• Network (WAF, DDoS, TLS 1.3, HSTS)
• Application (CSP, XSS, CSRF, SQL injection prevention)
• Authentication (Argon2id, MFA, sessions)
• Authorization (RBAC, ABAC, tenant isolation)
• Data (encryption at rest, in transit, field-level)
• Secrets (Vault, rotation)
• Infrastructure (zero trust, least privilege)
• Monitoring (SIEM, anomaly detection)
• Response (incident response plan)
• Governance (policies, audits, training)
2. SECURITY OPERATIONS CENTER (SOC)
• 24/7 monitoring
• Alert triage
• Incident response
• Threat intelligence
• Forensics
3. VULNERABILITY MANAGEMENT
• Regular scans
• Dependency scanning (Snyk, Dependabot)
• Container scanning
• Infrastructure scanning
• Remediation tracking
• SLA for fixes (critical: 24h, high: 7d, medium: 30d, low: 90d)
4. PENETRATION TESTING
• Annual external pentest
• Quarterly internal pentest
• Continuous bug bounty
• Red team exercises
• Findings tracked and remediated

5. BUG BOUNTY
• Public program
• Rewards: $100-$50,000
• Scope: web, mobile, API, infrastructure
• Response: 48h
• Resolution: 30 days
• Hall of fame
• Safe harbor
6. INCIDENT RESPONSE
• Detection
• Containment
• Eradication
• Recovery
• Lessons learned
• Communication (internal, external, regulatory, users)
7. COMPLIANCE
• SOC 2 Type II
• ISO 27001
• PCI-DSS
• GDPR/ODPC
• HIPAA (US Health)
• Regular audits
8. ADMIN UI
• SOC dashboard
• Incident management
• Vulnerability management
• Bug bounty
• Compliance
9. TESTS
• Penetration tests
• Red team
• Tabletop exercises
• Chaos engineering

nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CONFIRMATION
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Report files, layers, tests, KPIs.
EXPECTED LAYOUT
Desktop — Security Operations Center:
text
n Security Operations Center
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Threat Level: n Normal
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Active Incidents: 0
Alerts (24h): 234 (all resolved)
Phishing Blocked: 45
Malware Blocked: 12
DDoS Mitigated: 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Vulnerability Management:
Critical: 0
High: 3 (fix by X)
Medium: 12
Low: 45
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Bug Bounty (30d):
Submissions: 12
Resolved: 8
Rewards Paid: $12,400
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Compliance:
SOC 2: 3 (next audit Q2)
ISO 27001: 3
PCI-DSS: 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Incidents][Threats][Vulnerabilities][Bug Bounty]
[Compliance][Training][Post-Mortems]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn

KPIs
MTTR (Mean Time to Respond): ≤ 1h
MTTD (Mean Time to Detect): ≤ 15 min
Vulnerability remediation SLA: 100%
Penetration tests passed: 100%
Zero critical breaches
SOC 2 Type II: annually
Bug bounty response: ≤ 48h


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

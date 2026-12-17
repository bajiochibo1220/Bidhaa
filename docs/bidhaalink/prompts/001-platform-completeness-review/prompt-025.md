# Supplemental prompt 025 — ENTERPRISE FEATURES

> Original source prompt number: 107. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

DEEP ANALYSIS
Large institutions, banks, hospital chains, university networks, government agencies, and multinationals have specific
needs that a consumer-grade platform doesn't address. These customers pay premium prices, demand
enterprise-grade features, and require compliance certifications.
Why this matters:
Enterprise contracts are 10-100x the value of individual subscriptions
Enterprises bring thousands of users
Enterprises validate the platform for regulators
Enterprises are sticky (multi-year contracts)
Enterprises open doors to other enterprises
What enterprises need:
SSO (single sign-on with their identity provider)
SCIM (user provisioning/deprovisioning)
Admin console (for their IT teams)
Custom branding (their logo, colors, domain)
Custom domain (their subdomain or full custom domain)
Audit log export (for compliance teams)
Dedicated support (account manager, faster response)
Custom contracts (MSAs, DPAs, BAAs)
SLA (with financial penalties)
Compliance reports (SOC 2, ISO 27001, HIPAA)
THE PROMPT
text
The platform is complete. Now add Enterprise Features.
GOES IN: /kernel/enterprise

PURPOSE: Serve large institutions with enterprise-grade capabilities. SSO, SCIM, custom branding, dedicated
support, custom SLAs.
DELIVERABLES:
1. SSO (SINGLE SIGN-ON)
Support SAML 2.0 and OIDC:
• Configure IdP (Azure AD, Okta, Google Workspace, OneLogin, Ping Identity, JumpCloud)
• Metadata exchange (URL or file)
• Attribute mapping (email, name, role)
• Just-in-time provisioning
• Group-to-role mapping
• Force SSO for domain
• Fallback to local auth (for admins)
• Certificate management
• Test connection
• Analytics (login success, failures)
2. SCIM (SYSTEM FOR CROSS-DOMAIN IDENTITY MANAGEMENT)
• Support SCIM 2.0
• User provisioning (create, update, deactivate)
• Group provisioning
• Attribute sync
• Automated deprovisioning on removal from IdP
• Role assignment via SCIM groups
• Audit log of all SCIM events
• Test connection
3. ADMIN CONSOLE (for Enterprise IT)
A dedicated dashboard for enterprise IT teams:
• Users (view, filter, deactivate, roles)
• Groups (create, manage, map to roles)
• SSO configuration
• SCIM configuration
• Audit logs (view, export)
• Security settings (MFA enforcement, session length, IP allowlist)
• Data export (all user data)
• Data residency settings
• Support tickets

• Analytics (usage, adoption)
4. CUSTOM BRANDING
• Custom logo
• Custom colors (matching brand)
• Custom favicon
• Custom email templates
• Custom login page
• Custom footer
• White-label option (remove platform branding entirely)
5. CUSTOM DOMAIN
• Subdomain (e.g., company.platform.com)
• Full custom domain (e.g., health.company.com)
• SSL certificate (auto-provisioned)
• DNS instructions
• Verification
• Redirect rules
6. AUDIT LOG EXPORT
• Export in standard formats (JSON, CSV, SIEM-compatible)
• Real-time stream to enterprise SIEM
• Filterable export (date, user, action, resource)
• Retention controls (enterprise can specify)
• Scheduled exports
• API access
7. DEDICATED SUPPORT
• Account manager (named person)
• Priority support (faster SLA)
• Technical account manager (for technical issues)
• Quarterly business reviews
• Roadmap input
• Direct Slack/Teams channel
• Escalation paths
8. CUSTOM CONTRACTS
• MSA (Master Service Agreement)

• DPA (Data Processing Agreement)
• BAA (Business Associate Agreement for Health)
• Custom SLA
• Custom pricing
• Custom terms
• Legal review
9. SLA (SERVICE LEVEL AGREEMENT)
• Uptime guarantee (99.9%, 99.95%, 99.99%)
• Response time guarantees
• Resolution time guarantees
• Financial penalties for breaches
• Reporting (monthly)
• Credits for missed SLA
10. COMPLIANCE REPORTS
• SOC 2 Type II report (annual)
• ISO 27001 certificate
• HIPAA compliance statement
• GDPR/ODPC compliance
• PCI-DSS attestation
• Penetration test summaries
• Security questionnaire response
• Trust center (public)
11. ENTERPRISE BILLING
• Invoicing (net 30, net 60)
• Purchase orders
• Custom payment terms
• Multi-currency
• Cost centers
• PO numbers
• Tax exemptions
• Annual contracts
• Volume discounts
12. ENTERPRISE ONBOARDING
• Dedicated onboarding manager

• Custom implementation plan
• Data migration support
• Training sessions
• Documentation
• Go-live support
• 90-day success plan
13. ENTERPRISE API
• Higher rate limits
• Dedicated endpoints
• Custom webhooks
• Bulk operations
• Priority queue
• Uptime SLA
• Dedicated support
14. ADMIN UI
• Enterprise list (platform admin)
• Contract management
• SLA tracking
• Compliance documents
• Onboarding tracking
• Revenue tracking
• Support tickets
15. TEST
• Unit: SSO configuration
• Unit: SCIM provisioning
• Integration: enterprise onboarding
• Integration: custom domain
• E2E: enterprise customer full flow
CONFIRMATION:
Report files, features, tests, KPIs, screenshots.
EXPECTED LAYOUT
Desktop — Enterprise Admin Console:
text
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn

n Enterprisen Acme Corporation n
n Console n Enterprise Plan · 2,500 users n
n n nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn n
n Dashboardn Users: 2,340 (active: 1,890) n
n Users n Groups: 45 n
n Groups n SSO: Azure AD 3 n
n SSO n SCIM: 3 (last sync: 5 min ago) n
n SCIM n n
n Audit Logn Recent Activity: n
n Security n • 12 users provisioned via SCIM n
n Branding n • 3 users deprovisioned n
n Domain n • SSO login: 45 in last hour n
n Analyticsn n
n Support n Quick Actions: n
n Settings n [Sync SCIM] [Export Audit] [View SLA] n
n n n
n n SLA Status: 3 99.98% (target 99.95%) n
n n Support: [Open Ticket] [Call AM] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Desktop — SSO Configuration:
text
SSO Configuration · Azure AD
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Status: 3 Connected
Last test: 5 minutes ago
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Service Provider (Us):
• Entity ID: platform.com/saml/acme
• ACS URL: platform.com/saml/acme/acs
• Metadata: [Download XML]
Identity Provider (You):
• Metadata URL: [......................]
• Entity ID: [......................]
• Certificate: [Upload]
Attribute Mapping:
• Email → user.email
• First Name → user.firstName

• Last Name → user.lastName
• Department → user.department
• Groups → user.roles
Group-to-Role Mapping:
• "Admins" → Super Admin
• "Managers" → Manager
• "Staff" → Staff
• "Everyone" → User
Advanced:
n Force SSO for @acme.com
n Just-in-time provisioning
n Auto-create groups from IdP
n Require MFA via IdP
n IP allowlist only
[Test Connection] [Save] [Disable SSO]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
KPIs
Enterprise contracts signed: growing
SSO adoption: ≥ 80% of enterprise users
SCIM sync reliability: ≥ 99.9%
SLA compliance: ≥ 99.95%
Enterprise NPS: ≥ 50
Enterprise churn: ≤ 5%/year


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

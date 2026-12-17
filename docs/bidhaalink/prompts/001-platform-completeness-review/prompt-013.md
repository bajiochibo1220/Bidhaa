# Supplemental prompt 013 — LEGAL ENTITY & REGULATORY STRUCTURE

> Original source prompt number: 95. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

DEEP ANALYSIS
The platform operates across multiple countries, handles health data, financial transactions, education records, and
personal information. Each country has its own laws, regulators, and requirements.
Structure:
Holding Company — Delaware (US) or Ireland (EU) or Cayman (tax optimization)
Operating Company per Country — Kenya, Nigeria, Tanzania, etc.
Regulated Subsidiaries — For fintech (payment, lending), health (if needed)
IP Holding Company — Owns code, brand, patents
Partnership with Regulated Entities — For banking, insurance (don't build, partner)
Why this matters:
Legal protection (liability separation)
Regulatory compliance (per country)

Tax optimization (legal)
Fundraising (investors prefer Delaware/Ireland)
IP protection (centralized)
Employee stock (ESOP in home country)
Regulatory mapping:
Kenya: ODPC (data), CBK (fintech), KMPDC (health), Ministry of Education
Nigeria: NDPC (data), CBN (fintech), FMoH (health)
Tanzania: PDPC (data), BOT (fintech)
Uganda: PDPO (data), BOU (fintech)
Rwanda: NCSA (data), BNR (fintech)
etc.
THE PROMPT
text
Build the Legal Entity & Regulatory Structure.
GOES IN: /kernel/legal
PURPOSE: Define the corporate structure, regulatory mapping, and legal compliance framework for multi-country
operations.
DELIVERABLES:
1. CORPORATE STRUCTURE
Define:
• Holding Company (country, ownership, purpose)
• Operating Companies (per country)
• Regulated Subsidiaries (per activity)
• IP Holding Company (code, brand, patents)
• ESOP (Employee Stock Ownership Plan)
2. REGULATORY MAPPING
Per country, map:
• Data Protection Authority
• Financial Regulator

• Health Regulator
• Education Regulator
• Consumer Protection Agency
• Competition Authority
• Tax Authority
• Gaming Regulator (if betting)
• Insurance Regulator
3. LICENSE REGISTRY
Track:
• License type
• Regulator
• License number
• Issue date
• Expiry date
• Renewal requirements
• Fees
• Status
• Documents
• Responsible person
4. COMPLIANCE CALENDAR
• Monthly: tax filings, reports
• Quarterly: audits, reviews
• Annual: renewals, certifications
• Ad-hoc: regulatory requests, updates
5. LEGAL DOCUMENT TEMPLATES
• Terms of Service (per country, per language)
• Privacy Policy (per country)
• Cookie Policy
• Data Processing Agreement (DPA)
• Business Associate Agreement (BAA for Health)
• End User License Agreement (EULA)
• Master Services Agreement (MSA for Enterprise)
• Reseller Agreement
• Partner Agreement
• Employment Contracts (per country)
• Contractor Agreements

6. CONTRACT MANAGEMENT
• Template library
• Version control
• Approval workflows
• E-signature integration
• Repository
• Renewal reminders
7. INTELLECTUAL PROPERTY
• Trademarks (per country)
• Patents (if applicable)
• Copyrights (code, content)
• Trade secrets
• Domain names
• Enforcement
8. LITIGATION MANAGEMENT
• Case tracking
• Counsel management
• Budget tracking
• Settlement tracking
• Discovery management
9. REGULATORY COMMUNICATION
• Inbound request log
• Response workflows
• Regulatory relationships
• Reporting calendar
10. ADMIN UI
• License registry
• Compliance calendar
• Contract library
• Litigation tracker
• IP registry
• Regulatory contacts

11. TEST
• Unit: license tracking
• Integration: compliance calendar
• E2E: contract workflow
CONFIRMATION:
Report files, structure, registry, tests, KPIs, screenshots.
EXPECTED LAYOUT
Desktop — Legal & Compliance:
text
nn Legal & Compliance
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Countries Active: 5
Licenses Tracked: 34
Compliance Score: 98% 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Licenses by Country:
Kenya: 12 (all active 3)
Nigeria: 8 (all active 3)
Tanzania: 6 (1 expiring soon)
Uganda: 4 (all active 3)
Rwanda: 4 (all active 3)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Expiring Soon:
• Tanzania: Data Protection (30 days)
• Kenya: Fire Safety (60 days)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Compliance Calendar:
Nov: 12 filings due
Dec: 8 filings due
Jan: 15 filings due
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Contracts:
Active: 234
Pending: 12
Expiring (90 days): 8
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn

Litigation: 0 cases
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Licenses][Contracts][IP][Litigation][Reports]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
KPIs
Licenses current: 100%
Compliance filings on time: 100%
Regulatory requests responded: ≤ 30 days
Contracts managed: 100%
IP registered: per country
Legal cost: tracked
Zero regulatory fines


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

# Supplemental prompt 028 — MULTI-REGION INFRASTRUCTURE

> Original source prompt number: 110. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

DEEP ANALYSIS
As the platform expands to multiple countries, it needs infrastructure in each region:
Data residency — Some countries require local storage
Latency — Users in Africa shouldn't hit US servers
Compliance — Local regulations
Redundancy — Multi-region for disaster recovery
Cost — Optimize per region
Regions:
Africa (Kenya, Nigeria, South Africa)
Europe (Ireland, Frankfurt)
Middle East (UAE)
Asia (Singapore, India)
Americas (US East, US West, Brazil)
THE PROMPT
text
Prompt 109 (Standards) is complete.
NOW BUILD: Multi-Region Infrastructure.
GOES IN: /kernel/multi-region
PURPOSE: Deploy and manage the platform across multiple regions. Data residency, latency, compliance,
redundancy.
DELIVERABLES:
1. REGIONAL DEPLOYMENTS
• Primary region per country (Kenya, Nigeria, South Africa, etc.)
• Secondary regions (backup)
• Edge locations (CDN)
• Data residency rules per country
2. DATA RESIDENCY
• User data stored in their country's region (where required)

• Cross-border rules per country
• Data transfer mechanisms (SCCs, adequacy decisions)
• Audit trail of cross-border transfers
• User control over data location
3. LATENCY OPTIMIZATION
• CDN for static assets
• Edge compute for dynamic
• Regional databases
• Regional caches
• Read replicas per region
• Write routing to primary
4. COMPLIANCE PER REGION
• GDPR (EU)
• ODPC (Kenya)
• NDPR (Nigeria)
• POPIA (South Africa)
• DPDP (India)
• LGPD (Brazil)
• PIPL (China)
• Regional certifications
5. DISASTER RECOVERY
• Multi-region failover
• RTO: ≤ 1 hour per region
• RPO: ≤ 15 minutes per region
• Automated failover
• Regular drills
• Documented procedures
6. DEPLOYMENT
• Blue-green per region
• Canary deployment
• Rolling updates
• Rollback
• Zero-downtime
7. MONITORING

• Per-region dashboards
• Regional SLAs
• Regional alerts
• Regional on-call
8. ADMIN UI
• Region list
• Region health
• Data residency map
• Compliance per region
• Cross-border logs
• Failover controls
9. TEST
• Unit: regional routing
• Integration: failover
• E2E: user in each region
CONFIRMATION:
Report files, regions, tests, KPIs, screenshots.
EXPECTED LAYOUT
Desktop — Multi-Region Dashboard:
text
n Multi-Region Infrastructure
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Regions: 6
Users: 12.4M
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Region Health:
Kenya (primary): n 99.98%
Nigeria: n 99.97%
South Africa: n 99.99%
Ireland: n 99.98%
Singapore: n 99.99%
US East: n 99.98%
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Data Residency:

Kenya users → Kenya
Nigeria users → Nigeria
EU users → Ireland
Asia users → Singapore
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Cross-Border Transfers (24h):
Kenya → Ireland: 234 (analytics)
Nigeria → Ireland: 189 (analytics)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Latency (p95):
Kenya: 45ms
Nigeria: 67ms
South Africa: 52ms
Ireland: 78ms
Singapore: 89ms
US East: 92ms
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Regions] [Residency] [Failover] [Compliance]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
KPIs
Regions deployed: 6+
Uptime per region: ≥ 99.9%
Latency per region: ≤ 100ms
Data residency compliance: 100%
Failover RTO: ≤ 1h
Failover RPO: ≤ 15min
Cross-border audit: 100%


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

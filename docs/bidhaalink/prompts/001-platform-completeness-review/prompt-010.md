# Supplemental prompt 010 — RELIABILITY & OBSERVABILITY

> Original source prompt number: 92. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

THE PROMPT
text
Prompt 91 (Compliance Admin) is complete.

NOW BUILD: Reliability & Observability.
GOES IN: /kernel/platform-admin/reliability
PURPOSE: Keep the platform running. SLOs, monitoring, incident response, chaos engineering.
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
DELIVERABLES
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
1. SLOs (Service Level Objectives)
• Availability: 99.9% (43 min downtime/month)
• Latency p95: ≤ 300ms
• Error rate: ≤ 0.1%
• Data durability: 11 nines
• RTO: ≤ 1h
• RPO: ≤ 1h
2. OBSERVABILITY
• Metrics (Prometheus + Grafana)
• Logs (ELK or Datadog)
• Traces (Jaeger)
• Profiling (Pyroscope)
• Synthetic monitoring (Pingdom)
• Real user monitoring (Sentry)
3. ALERTING
• PagerDuty/Opsgenie
• On-call rotation (24/7)
• Escalation paths
• Alert fatigue reduction
• Runbooks
4. INCIDENT RESPONSE
• Detection
• Triage
• Containment
• Resolution
• Post-mortem (blameless)

• Action items
5. CHAOS ENGINEERING
• Fault injection
• Load testing
• Failure drills
• Game days
6. REDUNDANCY
• Multi-region
• Multi-cloud
• Active-active
• Failover
• Backups
7. ADMIN UI
• Reliability dashboard
• Incident management
• On-call schedule
• SLO tracking
• Post-mortems
8. TESTS
• Load tests
• Chaos tests
• Failover tests
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CONFIRMATION
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Report files, dashboards, tests, KPIs.
EXPECTED LAYOUT
Desktop — Reliability Dashboard:
text
n Reliability
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Uptime (30 days): 99.97% 3
(SLO: 99.9%)

Error Budget remaining: 78%
Latency p95: 245ms 3
Latency p99: 678ms 3
Error rate: 0.04% 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Incidents (30 days):
Total: 3
MTTR: 45 min 3
MTTD: 8 min 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Services Health:
API: n
Database: n
Search: n
AI: n
Media: n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
On-Call:
Primary: J. Smith
Secondary: M. Doe
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Incidents][SLOs][On-Call][Post-Mortems][Chaos]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
KPIs
Availability: ≥ 99.9%
Latency p95: ≤ 300ms
Error rate: ≤ 0.1%
MTTR: ≤ 1h
MTTD: ≤ 15 min
Error budget: tracked
On-call response: ≤ 5 min
Post-mortems: 100% within 7 days


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

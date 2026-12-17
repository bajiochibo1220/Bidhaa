# Supplemental prompt 004 — DATABASE ADMIN

> Original source prompt number: 86. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

THE PROMPT
text
Prompt 85 (Platform Admin Hierarchy) is complete.
NOW BUILD: Database Admin.
GOES IN: /kernel/platform-admins/database
PURPOSE: Manage the platform's databases at scale. Schema, performance, security, backup, recovery.
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
DELIVERABLES
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
1. DATABASE ARCHITECTURE
• Primary database (PostgreSQL)
• Read replicas (multi-region)
• Sharding strategy (per category if needed)
• Connection pooling (PgBouncer)
• Partitioning (large tables)
• Indexes (all frequently queried)
• Materialized views (analytics)
2. SCHEMA MANAGEMENT
• Prisma migrations
• Version control
• Rollback capability
• Zero-downtime migrations
• Schema registry
• Data dictionary

3. PERFORMANCE MONITORING
• Slow query log
• Query analysis
• Index usage
• Cache hit rate
• Lock contention
• Connection count
• Disk I/O
• Memory usage
• CPU usage
4. SECURITY
• Encryption at rest (AES-256)
• Encryption in transit (TLS 1.3)
• Row-level security (RLS)
• Field-level encryption (PII)
• Access control (least privilege)
• Audit logging
• Secrets management
• Backup encryption
5. BACKUP & RECOVERY
• Automated daily backups
• Point-in-time recovery (PITR)
• Off-site backups (3-2-1 rule)
• Restore drills (monthly)
• Recovery Time Objective: ≤ 1h
• Recovery Point Objective: ≤ 1h
6. ADMIN UI
• Dashboard (health, performance, alerts)
• Query console (read-only)
• Schema viewer
• Backup manager
• Restore manager
• Migration manager
7. TESTS

• Unit: schema migrations
• Integration: backup/restore
• Load: 10k concurrent connections
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CONFIRMATION
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Report files, architecture, tests, KPIs.
EXPECTED LAYOUT
Desktop — Database Admin:
text
nn Database Admin
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Primary: PostgreSQL 15 (healthy 3)
Read replicas: 3 (all healthy)
Connections: 234/1000
Query latency p95: 45ms 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Slow queries (last hour): 12
[View] [Optimize]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Backup status:
Last backup: 2 hours ago 3
Next backup: in 22 hours
Restore drill: 15 days ago 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Query Console] [Schema] [Migrations]
[Backups] [Restore] [Performance]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
KPIs
Query latency p95: ≤ 50ms
Query latency p99: ≤ 200ms
Uptime: ≥ 99.99%
Backup success: 100%
Restore drill: monthly

RTO: ≤ 1h
RPO: ≤ 1h
Zero data loss


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

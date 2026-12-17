# BidhaaLink Quality and Infrastructure Requirements

## Purpose and status

This document provides architecture and nonfunctional inputs for Document 001.
It defines intended direction and measurable acceptance areas, while marking
missing targets and provider choices as **TBD**. It does not choose exact
package paths, workspace configuration, dependency graph, deployment provider,
or production SLOs, and it does not claim that infrastructure or application
code is complete.

The requirements follow the
[repository architecture specification](../bidhaalink/001-repository-architecture.md),
[platform definition](../bidhaalink/001-platform-definition.md),
[Shared Kernel specification](../bidhaalink/002-shared-kernel.md), and current
[architecture decision register](../decisions/README.md).

## Proposed architecture direction

| Area | Source-specified direction | Status and boundary |
|---|---|---|
| **Repository and service shape** | TypeScript monorepo; begin as a modular monolith with strict package/domain boundaries rather than splitting every category into a microservice. | Required architectural direction, not evidence that the final workspace or deployment exists. Document package ownership and allowed dependency direction in Document 001. |
| **Web** | Responsive web first; source architecture specifies Next.js. | Source-specified framework direction. Exact version, rendering strategy, workspace location, and deployment remain for Document 001. |
| **Mobile** | Android and iOS are future application boundaries. | Do not imply native applications are implemented. Define honest contracts/placeholders until their implementation phases. Exact stacks and package paths remain TBD. |
| **Database** | PostgreSQL with Prisma, with domain-owned records and controlled migrations. | Source-specified technology direction. Exact version, schema boundaries, migration workflow, and production configuration remain for Document 001 and the owning domain specifications. |
| **Search and aggregation** | Shared query/index contracts for approved public fields, category and location filtering, freshness, and coverage disclosure. | Search engine/provider, indexing architecture, freshness target, and initial database-versus-dedicated-index choice are TBD. Never index private fields by default. |
| **AI** | Shared provider abstraction for source-grounded retrieval, disclosures, evaluation, privacy, and escalation. | Model, provider, hosting, prompt/runtime design, and provider data-retention terms are TBD; no live AI integration is implied. |
| **Storage and media** | Authorized media service with validation, access controls, responsive delivery, and a storage/CDN adapter boundary. | Object-storage and CDN providers, regions, limits, retention, and delivery targets are TBD; no live storage integration is implied. |
| **Payments** | Provider-adapter contracts for payment state, idempotency, ledger/reconciliation, refunds, and audit. | Provider, currencies, legal entity, fees, custody, and regulated services are TBD. Do not enable custody, stored value, escrow, split settlement, or payment settlement without separate approval. |
| **Background work and scaling** | Queue-backed work, caching, CDN media, observability, and staged scaling where evidence requires them. | Queue/cache products, capacity assumptions, deployment topology, and scaling thresholds are TBD. Do not create microservices without an evidenced boundary or operational need. |

These are architectural inputs, not fixed folder names. Document 001 owns the
exact directory tree, package names, package configuration, dependency graph,
environment files, CI, deployment boundaries, and migration tooling.

## Nonfunctional requirements and measurable targets

No product-wide performance, availability, capacity, or recovery numbers are
established by the source specifications. Record an observed baseline and
agree a target with its owner before production. Do not replace **TBD** with an
assumed number or claim a measured result without evidence. **Baseline for this
prompt: not measured; this documentation-only task ran no application
performance or reliability tests.**

| Quality area | Measure and evidence | Target/status |
|---|---|---|
| **Web experience** | Measure Core Web Vitals (LCP, INP, CLS) on representative devices and network profiles; record percentiles and test conditions. | Numeric thresholds **TBD**; establish baseline before release. Accessibility target is WCAG 2.2 AA per [Accessibility and Plain Language](ACCESSIBILITY_AND_PLAIN_LANGUAGE.md). |
| **API and search performance** | Measure p50/p95/p99 latency, error rate, timeout rate, and result freshness by endpoint, query class, and environment. | Latency, error, and index-freshness thresholds **TBD**; agree per user-critical flow and test under representative load. |
| **Availability and reliability** | Measure successful requests, service health, dependency failures, queue lag, and user-visible error rate; define an SLI/SLO and error-budget policy per service. | Availability SLOs, measurement windows, and alert thresholds **TBD**; no uptime percentage is claimed. |
| **Capacity and scale** | Load-test expected traffic, concurrent activity, media throughput, indexing volume, and data growth; record resource use and saturation behavior. | Workload assumptions, peak capacity, and scaling trigger **TBD**; derive from approved launch scope and measured demand. |
| **Security and authorization** | Test positive and negative authorization for protected APIs and sensitive operations; scan code/dependencies/secrets; exercise incident and access-review processes. | Shared Kernel requires permission tests for **100%** of protected endpoints/sensitive operations and zero secrets in source, frontend bundles, or ordinary logs. Release handling for unresolved severe findings must be approved and documented. |
| **Privacy and data handling** | Inventory every personal/sensitive field, owner, purpose, access rule, retention/deletion trigger, and external recipient; test rights and consent workflows where applicable. | **100%** of retained sensitive fields require an owner and purpose under the Trust/Safety baseline; retention periods remain jurisdiction-specific **TBD**. |
| **Backups and recovery** | Record backup coverage, encryption, restore evidence, integrity checks, and recovery exercise results in an isolated approved environment. | RPO and RTO values **TBD** per service/data class. Before production, run and document a restore test; do not claim recovery readiness from backup configuration alone. |
| **Monitoring and incident response** | Validate health checks, structured logs, metrics, traces, actionable alerts, on-call ownership, and an incident exercise. Verify logs redact credentials and sensitive content. | Indicator thresholds, alert response targets, and on-call coverage **TBD**; owners and runbooks required before launch. |
| **Accessibility and localization** | Test keyboard, screen reader, captions, plain language, low-bandwidth tasks, supported locale formats, and right-to-left layouts where supported. | WCAG 2.2 AA web target; supported languages/locales and mobile-equivalent test matrix **TBD**. A language or locale selection does not establish legal eligibility. |
| **Data migration and release safety** | Review migrations for compatibility, rollback/data-loss risk, backup evidence, schema/data-integrity checks, and post-deploy health. | Migration acceptance and rollback checks are required for every release; service-specific thresholds and rollback triggers **TBD**. |
| **Cost and operational sustainability** | Measure per-service compute, storage, media, AI, payment, and observability costs against approved budgets. | Budget limits and alert thresholds **TBD**; no revenue or cost-saving outcome is claimed. |

### Measurement and release rules

- Every target must name an owner, metric, measurement method, environment,
  population or workload, review interval, and decision threshold.
- Report both the measured result and the exact test conditions. A build or
  health check alone does not demonstrate end-to-end availability, recovery,
  or performance.
- Re-test after material changes to data models, source indexing, AI models,
  providers, deployment topology, or security controls.
- Keep secrets out of source, frontend bundles, ordinary logs, screenshots,
  and reports. Use the approved secrets workflow described in
  [Secrets and Environments](../architecture/secrets-and-environments.md).
- Stop a release on failed quality gates, unapproved sensitive integrations,
  missing backup evidence, or unexpected configuration drift.

## Operational readiness inputs

Before a production launch, each service/domain must document:

- accountable technical, data, security, privacy, and operational owners;
- dependency and failure behavior, health checks, and user-visible error
  states;
- deployment, migration, rollback, incident, backup, restore, and access-review
  procedures;
- data classification, retention/deletion, provider contracts, and regions;
- SLO/SLI, alert thresholds, capacity assumptions, and cost controls; and
- evidence that recovery, security, accessibility, and critical user journeys
  were tested.

Existing runbooks are process templates, not proof of active infrastructure or
successful production exercises: [deployment](../operations/deploy.md),
[rollback](../operations/rollback.md),
[database migrations](../operations/database-migrations.md),
[backup and recovery](../operations/backup-and-recovery.md), and
[incident triage](../operations/incident-triage.md).

## Handoff to Document 001

Document 001 must resolve, document, and validate:

1. The exact repository tree, package names, ownership, and dependency graph,
   including checks that prevent domain-to-domain and domain-to-Kernel
   circular dependencies.
2. Workspace/package manager, supported runtime versions, scripts, build,
   lint, type-check, tests, and CI quality gates.
3. API and event boundaries, database/schema ownership, migration tooling,
   local environment behavior, and secret/configuration handling.
4. Adapter contracts and provider selection or explicit unconfigured states
   for search, AI, object storage/CDN, payments, and external integrations.
5. Deployment environments, monitoring, backup/recovery, security testing,
   localization scope, and any approved SLO/RPO/RTO values.

This document intentionally reserves exact paths, package configuration,
dependency versions, provider choices, and the dependency graph for that
architecture work. No application scaffolding or application code is added by
this prompt.

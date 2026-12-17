# Supplemental prompt 040 — THE ENGINEERING, DATA & AI DASHBOARDS

> Original source prompt number: 140. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

text
Build the Engineering, Data, and AI internal dashboards.
GOES IN: /kernel/platform-admin/tech
PURPOSE: Give the technical teams the tools to monitor the infrastructure, AI models, and databases.
DELIVERABLES:
1. DEVOPS / INFRASTRUCTURE DASHBOARD
• Server Uptime (per region).
• API Latency (p95, p99).
• Error rate (500s, 400s).
• Database CPU/Memory usage.
• [View Logs] [Restart Service] buttons.
• Integration with Sentry / Datadog / Grafana.
2. DATABASE ADMIN DASHBOARD
• Connection pool status.
• Slow query log (queries taking > 1s).
• Backup status (Last backup: 2 hours ago).
• [Run Migration] (requires CTO/Level 2 approval).

• Data storage usage (GB used per tenant/category).
3. AI & MACHINE LEARNING DASHBOARD
• Chatbot usage (tokens used, cost).
• Job matching accuracy (Are users clicking the jobs we recommend?).
• Model latency (How fast is the AI responding?).
• AI Safety/Guardrails (How many times did the AI refuse a harmful prompt?).
• API Cost tracking (Daily spend on OpenAI).
4. DATA SCIENCE / ANALYTICS DASHBOARD
• Active Users (DAU, MAU).
• Retention cohorts.
• Time-Bank revenue (How much are we making from visibility?).
• Funnel conversion (Search -> View -> Book -> Pay).
• Geography (Where are users coming from?).
5. QA & UNIT TESTING DASHBOARD
• CI/CD pipeline status (Passing/Failing).
• Code coverage percentage.
• List of automated test suites.
• Manual QA bugs (Open, In Progress, Fixed).
6. TESTS
• Integration: AI dashboard correctly calculates API costs.
• Integration: DevOps dashboard pulls correct server metrics.
• E2E: Alert triggers when API latency exceeds threshold.
CONFIRMATION:
Report files, UI, tests, KPIs, screenshots.


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

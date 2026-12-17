# Prompt 042 — CROSS-CATEGORY INTEGRATION

> Source prompt number: 38. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the cross-category integration requirements from scratch for Service Admin - Shared Across Seven
Categories. Connect the new domain to shared identity, search, inbox, favourites, location, AI, recommendations, quotes
and verified handoffs only where relevant.
IMPLEMENTATION: Create necessary domain contracts, database records, authorization checks, Kernel adapters,
responsive UI and audit events. Handle disabled or unconfigured external providers honestly. Keep the change bounded to
this requirement.
SUCCESS CRITERIA: Demonstrate an authorized working path, rejected unauthorized path, invalid/expired state and error
recovery; verify the integration does not duplicate Kernel services. Run lint, typecheck, unit/integration tests and build.
Report new files and actual results. Fix failures, then STOP until the next prompt is authorized.

FINAL DOCUMENT COMPLETENESS GATE


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

# Prompt 026 — COMPLETE FINAL POLISH, INTEGRATION AND LAUNCH REQUIREMENTS

> Source prompt number: 25. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

AUDIT
Create a source-to-implementation traceability matrix covering every requirement of 015 -FINAL POLISH & LAUNCH(1).pdf
and all applicable later additions. Map each feature to created files, database models, routes, APIs, permissions, tests, and
current status. Do not claim completion while mandatory requirements remain unimplemented.
SUCCESS CRITERIA: All required source features are demonstrably working or transparently documented as externally
blocked, with no hidden TODO placeholders. Execute end-to-end user journeys, permission and security tests, integration
tests with Kernel and adjacent categories, accessibility checks, migration checks and production build. Provide actual
commands, results and unresolved issues. STOP and require explicit acceptance before Document 016.

PART IV — LATER ADDITIONS AND CONSOLIDATED
AMENDMENTS
This part records requirements discussed after the numbered source documents were prepared. Where an
amendment adds detail without explicitly replacing an earlier rule, both requirements should be retained and
reconciled during implementation. If a genuine conflict is found, record it in an architecture decision log rather than
silently choosing one.


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

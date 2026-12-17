# Prompt 004 — Personas and identity models

> Source prompt number: 4. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

You are Codex/Claude working in the BidhaaLink repository. This is DOCUMENT 000, PROMPT 4. Your sole
objective is: document every major user and organization type and their boundaries. Before doing anything, inspect
the current repository, read existing relevant files and /docs/SYSTEM_DEFINITION.md if it exists, and preserve
working content. Do not start the next prompt or implement unrelated application functionality. IMPLEMENTATION
TASKS: 1. Create a persona matrix for individuals, professionals, businesses, institutions, public agencies and staff.
2. Define visibility-only vs full-operation organization modes, multi-role individuals and delegated staff membership. 3.
Describe typical journeys and prohibited cross-account access. EXPECTED FILES OR ARTIFACTS:
/docs/000/USERS_AND_ACCOUNT_TYPES.md. MANDATORY VALIDATION: - Check each persona has goals,
permissions and main journeys. - Review for contradictory roles and unauthorized access assumptions.
ACCEPTANCE GATE: Every planned user class has an explicit model and safe boundary.. If any validation fails, fix
the failure and rerun it before claiming completion. If blocked by missing tools, files or permissions, report the exact
blocker and do not claim success. STOP after this prompt. Report files created/changed, checks run, pass/fail results,
and any open issues. Wait for PROMPT 5.


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

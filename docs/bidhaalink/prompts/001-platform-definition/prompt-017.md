# Prompt 017 — Decisions and conflict register

> Source prompt number: 17. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

You are Codex/Claude working in the BidhaaLink repository. This is DOCUMENT 000, PROMPT 17. Your sole
objective is: separate settled requirements from assumptions. Before doing anything, inspect the current repository,
read existing relevant files and /docs/SYSTEM_DEFINITION.md if it exists, and preserve working content. Do not
start the next prompt or implement unrelated application functionality. IMPLEMENTATION TASKS: 1. Create
architecture decision records for document numbering, large-institution handoffs, small-business operations, free
social feed and paid visibility. 2. Log open conflicts such as charge-to-apply, pay-to-verify, wallet custody and
security-question recovery. 3. Include recommended safer options but do not silently overwrite source requirements.
EXPECTED FILES OR ARTIFACTS: /docs/000/DECISIONS_AND_OPEN_QUESTIONS.md. MANDATORY
VALIDATION: - Verify each open decision has owner, impact and proposed resolution. - Confirm the master definition
links to this register. ACCEPTANCE GATE: The next development stage cannot mistake unresolved choices for
approved features.. If any validation fails, fix the failure and rerun it before claiming completion. If blocked by missing
tools, files or permissions, report the exact blocker and do not claim success. STOP after this prompt. Report files
created/changed, checks run, pass/fail results, and any open issues. Wait for PROMPT 18.


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

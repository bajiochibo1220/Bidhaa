# Prompt 013 — AI, matching and recommendation rules

> Source prompt number: 13. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

You are Codex/Claude working in the BidhaaLink repository. This is DOCUMENT 000, PROMPT 13. Your sole
objective is: define responsible intelligence behavior. Before doing anything, inspect the current repository, read
existing relevant files and /docs/SYSTEM_DEFINITION.md if it exists, and preserve working content. Do not start the
next prompt or implement unrelated application functionality. IMPLEMENTATION TASKS: 1. Describe AI assistant,
source retrieval, plain-language translator, job and scholarship matching, recommendation and explainability. 2.
Define permissions, citation requirements, refusal and escalation for high-stakes topics. 3. Document evaluation
criteria and human review triggers. EXPECTED FILES OR ARTIFACTS:
/docs/000/AI_AND_MATCHING_REQUIREMENTS.md. MANDATORY VALIDATION: - Check examples distinguish
sourced facts from generated explanations. - Verify privacy and protected-attribute restrictions are included.
ACCEPTANCE GATE: AI behavior and limits are sufficiently clear for later implementation.. If any validation fails, fix
the failure and rerun it before claiming completion. If blocked by missing tools, files or permissions, report the exact
blocker and do not claim success. STOP after this prompt. Report files created/changed, checks run, pass/fail results,
and any open issues. Wait for PROMPT 14.


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

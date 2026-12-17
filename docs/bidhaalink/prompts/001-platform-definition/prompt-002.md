# Prompt 002 — Document numbering and source register

> Source prompt number: 2. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

You are Codex/Claude working in the BidhaaLink repository. This is DOCUMENT 000, PROMPT 2. Your sole
objective is: establish the new document map and exact provenance of requirements. Before doing anything, inspect
the current repository, read existing relevant files and /docs/SYSTEM_DEFINITION.md if it exists, and preserve
working content. Do not start the next prompt or implement unrelated application functionality. IMPLEMENTATION
TASKS: 1. Record DOCUMENT 000 as system description, 001 as repository organization, 002 as Kernel, 003 as
social feed and 004–015 as the original remaining sector/launch documents. 2. Register the original 15 PDFs and
later unnumbered additions as source material, with filename, purpose and priority. 3. Record that later additions
supersede earlier requirements only where explicitly stated. EXPECTED FILES OR ARTIFACTS:
/docs/000/SOURCE_REGISTER.md and /docs/000/DOCUMENT_MAP.md. MANDATORY VALIDATION: - Verify
document numbering is unambiguous and includes 000–015. - Verify all provided sources are registered and none is
silently dropped. ACCEPTANCE GATE: Every source has a traceable place in the revised document series.. If any
validation fails, fix the failure and rerun it before claiming completion. If blocked by missing tools, files or permissions,
report the exact blocker and do not claim success. STOP after this prompt. Report files created/changed, checks run,
pass/fail results, and any open issues. Wait for PROMPT 3.


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

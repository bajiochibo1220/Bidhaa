# Prompt 018 — Document 000 final audit and freeze

> Source prompt number: 18. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

You are Codex/Claude working in the BidhaaLink repository. This is DOCUMENT 000, PROMPT 18. Your sole
objective is: validate the entire master definition before moving to Document 001. Before doing anything, inspect the
current repository, read existing relevant files and /docs/SYSTEM_DEFINITION.md if it exists, and preserve working
content. Do not start the next prompt or implement unrelated application functionality. IMPLEMENTATION TASKS: 1.
Check completeness, cross-document links, internal consistency, version metadata and source traceability. 2. Run
Markdown/link checks and compare all required features against the traceability matrix. 3. Produce a signed-off
readiness checklist identifying pass, fail and outstanding decisions; do not claim product code exists. EXPECTED
FILES OR ARTIFACTS: /docs/000/DOCUMENT_000_ACCEPTANCE_REPORT.md. MANDATORY VALIDATION: -
All documentation files exist and link correctly. - No undocumented requirement gaps remain without explicit open
status. - Git diff contains only approved documentation changes. ACCEPTANCE GATE: Document 000 is accepted
only when documentation checks pass; stop and request authorization to begin Document 001.. If any validation fails,
fix the failure and rerun it before claiming completion. If blocked by missing tools, files or permissions, report the exact
blocker and do not claim success. STOP after this prompt. Report files created/changed, checks run, pass/fail results,
and any open issues. Wait for PROMPT 19.
PART IV — DOCUMENT 000 COMPLETION CHECKLIST
• CHECK: System identity, vision, mission and boundaries documented
• CHECK: All user types and organization modes documented
• CHECK: Six zones and ten platform layers described
• CHECK: All 22 original Kernel capabilities inventoried
• CHECK: All 20 sectors and shared admin mappings described
• CHECK: Free social feed and professional/business content described
• CHECK: Plain-language rule and accessibility criteria documented
• CHECK: Time-Bank pricing/entitlement model documented as proposed
• CHECK: Vault, verification, fraud and account recovery documented
• CHECK: Privacy, consent, finance and legal questions logged
• CHECK: Internal teams, operations and support roles documented
• CHECK: AI, matching, search, quotes, favourites and handoffs described
• CHECK: Infrastructure, scalability, observability and launch criteria described
• CHECK: Original and later requirements mapped to revised documents
• CHECK: All 18 prompts completed and validated one at a time
• CHECK: No application implementation falsely claimed complete
NEXT DOCUMENTS
DOCUMENT 001 will turn the approved architecture into a detailed, validated folder/file organization and repository
scaffold. DOCUMENT 002 will implement the Shared Kernel in small, test-gated prompts. Continue sequentially only after
Document 000 has passed its acceptance gate.


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

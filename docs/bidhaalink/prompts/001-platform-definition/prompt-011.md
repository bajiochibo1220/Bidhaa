# Prompt 011 — Security and Vault threat model

> Source prompt number: 11. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

You are Codex/Claude working in the BidhaaLink repository. This is DOCUMENT 000, PROMPT 11. Your sole
objective is: define protections and high-risk workflows before coding. Before doing anything, inspect the current
repository, read existing relevant files and /docs/SYSTEM_DEFINITION.md if it exists, and preserve working content.
Do not start the next prompt or implement unrelated application functionality. IMPLEMENTATION TASKS: 1.
Document business payout-redirection, account takeover, impersonation, fraud and unauthorized staff access
threats. 2. Specify step-up authentication, independent trusted factors, notifications, manual review, audit and
recovery. 3. Record original dual-OTP and security-question proposals alongside a security-review decision log.
EXPECTED FILES OR ARTIFACTS: /docs/000/SECURITY_VAULT_REQUIREMENTS.md. MANDATORY
VALIDATION: - Walk through unauthorized payout change and compromised-email scenarios. - Confirm no claim of
impossible attacks or guaranteed fraud prevention. ACCEPTANCE GATE: Every high-risk action has an explicit
protective workflow and review status.. If any validation fails, fix the failure and rerun it before claiming completion. If
blocked by missing tools, files or permissions, report the exact blocker and do not claim success. STOP after this
prompt. Report files created/changed, checks run, pass/fail results, and any open issues. Wait for PROMPT 12.


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

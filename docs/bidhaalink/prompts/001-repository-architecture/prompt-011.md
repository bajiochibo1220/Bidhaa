# Prompt 011 — SHARED KERNEL PACKAGE LAYOUT

> Source prompt number: 11. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

GREENFIELD OBJECTIVE: Build shared kernel package layout from scratch. Create package structure and barrel exports
for identity, consent, wallet, inbox, notifications, calendar, search, location, media, navigation, AI, matching, anchor, quotes,
audit, recommendation, favourites, handoffs, aggregation and comparison.
BUILD INSTRUCTIONS: (1) Work only inside the empty/new BidhaaLink project created by previous prompts. (2) Create
the actual folders, configuration, source files, package manifests and scripts needed for this task. (3) Document every new
file and the reason it exists. (4) Write complete functional code for this task, not pseudocode, fake APIs, or TODO-only
stubs. (5) Keep dependencies and imports explicit; enforce boundaries and secure defaults. (6) Do not implement later
prompts prematurely.
MANDATORY SUCCESS CRITERIA: The new files exist at their documented paths; the relevant command or import runs;
new configuration validates; appropriate automated tests pass; root typecheck/lint/build remain green; no secret is
committed. Report exact created files, executed commands, observed results and any blockers. If anything fails, repair and
retest this prompt. STOP; do not proceed to the next prompt until success is verified and the user authorizes it.


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

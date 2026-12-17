# Prompt 022 — SAVES DRAFT OR PUBLISHES

> Source prompt number: 19. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 41–43.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Saves draft OR publishes
•
Post appears in feed immediately
•
Scheduled post fires at correct time
•
Story created appears in stories rail
•
Reel appears in reels tab
•
Poll works with options and results
KPIs
•
Composer open time: ≤ 300ms
•
Media upload success: ≥ 99%
•

Post creation time: ≤ 30s (simple), ≤ 2min (complex)
•
Draft resume: 100%
•
Scheduled publish: 100% on time
•
Cancel rate: ≤ 15% (users who start but don't finish)
•
Accessibility: 100%
•
Composer crash rate: 0


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

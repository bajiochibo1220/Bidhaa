# Prompt 051 — Source prompt 41

> Source prompt number: 41. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 105–108.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Report:
1. Report system works
2. Block/mute works
3. Automated moderation flags content
4. Human moderation queue works
5. Appeal process works
6. Tests pass
7. Screenshots
EXPECTED LAYOUT
Phone — Report modal:
text
Report post
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Why are you reporting this?

n Spam
n Harassment
n Misinformation
l Violence
n Nudity
n Hate speech
n Other
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Additional notes:
[_________________________]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Report anonymously
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Cancel] [Submit Report]
Desktop — Moderation queue:
text
Moderation Queue
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Reported 45] [Auto-flagged 23] [Appeals 5]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Type | Content | Reports | Action
Violence | Post #1234 | 5 | [View]
Spam | Post #5678 | 3 | [View]
Nudity | Post #9012 | 8 | [View]
Misinfo | Post #3456 | 2 | [View]
EXPECTED FUNCTIONALITY
•
Report → queued
•
Automated moderation flags
•
Moderator decisions audited
•
Block/mute work
•
Appeals work
•
Age gate works
•
Business verification works
KPIs
•
Automated detection accuracy: ≥ 90%
•
Moderation response: ≤ 24h
•
False positive: ≤ 5%
•
Appeal resolution: ≤ 72h
•
Report rate: ≤ 0.5% of content
•
Spam detection: ≥ 95%


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

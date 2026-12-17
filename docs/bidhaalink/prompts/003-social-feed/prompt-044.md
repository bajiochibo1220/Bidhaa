# Prompt 044 — COMPUWORLD 3 · 5H

> Source prompt number: 36. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 91–93.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
CompuWorld 3 · 5h
nnnnnnnnnnnnnnnnnnnnnnnnnnn
n [Product image] n
n Lenovo IdeaPad 8GB 52k n
n [ Cart] [ Talk] n
nnnnnnnnnnnnnnnnnnnnnnnnnnn

Desktop — Feed Search:
text
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Sidebar n [ Lenovo ] n Filters n
n n [Top][Products][Posts] n n
n n n Category n
n n Results: n [All n] n
n n n n
n n TechHub Ltd 3 n Type n
n n Lenovo ThinkPad 4GB n [All n] n
n n KES 45,000 n n
n n [ Cart] [ Talk] n Source n
n n n [All n] n
n n CompuWorld 3 n n
n n Lenovo IdeaPad 8GB n Location n
n n KES 52,000 n [Near me] n
n n [ Cart] [ Talk] n n
n n n Date n
n n ... n [Today n] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
EXPECTED FUNCTIONALITY
•
Type query → results appear (debounced)
•
Prioritization works (matching business first)
•
Tabs work
•
Filters work
•
Location filter works
•
Recent searches saved
•
Suggest popular searches
•
Results infinite scroll
KPIs
•
Search response: ≤ 300ms
•
Zero-result: ≤ 5%
•
Search-to-click: ≥ 50%
•
Filter usage: ≥ 30%
•
Prioritization accuracy: ≥ 90%


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

# Prompt 021 — n RECORDS n n [CALL] n

> Source prompt number: 19. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Health from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 39–41.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
n Records n n [Call] n
n n Quick Actions: n [Share] n
n Hospitaln Patient Portal [Open →] n n
n Doctors n Book Appointment [Open →] n Insurancen
n Labs n Lab Results [Open →] n [Check] n
n Pharmacyn Telehealth [Open →] n n
n Emergencyn Health Records [Open →] n Nearby: n
n n Insurance Claims [Open →] n [Map] n
n Settingsn Prescription Refill [Open →]n n
n Help n n Anchor: n
n Logout n [About][Departments][Services]n 7 reqs n
n n [Doctors][Technologies][Reviews]n[View] n
n n n n
n n About n n
n n Vision: ... n n
n n n n
n n Departments: n n
n n [Cardiology] [Oncology] n n
n n [Dental] [Emergency] [Lab] n n
n n n n
n n Featured services n n
n n [Card] [Card] [Card] n n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
EXPECTED FUNCTIONALITY
•
All pages load
•
Search works (natural language, symptom search)
•
Facility → Department → Service → Requirements flow works
•
Requirement links open business list
•
Anchor persists
•
Handoffs work with disclaimer
•
Favourites work
•
Booking flow works
•
Emergency works
•
Reviews work
•
Return-to-context works
KPIs
•
Page load: ≤ 1.5s

•
Requirement link click: ≥ 25%
•
Anchor usage: ≥ 40%
•
Handoff click-through: ≥ 25%
•
Favourites from Health: ≥ 15%
•
Booking completion: ≥ 70%
•
Search-to-click: ≥ 50%


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

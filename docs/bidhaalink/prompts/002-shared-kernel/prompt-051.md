# Prompt 051 — 11. RETURN-TO-CONTEXT:

> Source prompt number: 41. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 81–84.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
11. Return-to-context:
- After external, payment, modal, login
12. Deep links:
- Every state has URL
13. Scroll-to-top button
14. Sticky primary action
15. Cross-category preservation:
- Switching category preserves each position
16. Mobile breadcrumb:
- "..." + last 2 levels
- Tap "..." opens full path sheet
17. Loading & transitions:
- Skeletons, no layout shift, top progress bar
18. Pull-to-refresh (phone)
19. Haptic feedback (phone)
20. Accessibility:
- Keyboard, focus, skip-links, screen reader
Build demo at /nav-demo showing all features.
Confirm with exact behavior for phone (375px) and desktop (1440px).
Report files, components, KPIs.
EXPECTED LAYOUT
Phone — App Shell:
text
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n [ Feed] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n n
n Feed Content n
n n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n [ ] [ ] [ ] [ ] [ ] n
n Feed Search Create Fav Profilen
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Desktop — App Shell:
text
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn

n Sidebar n [ Search] n Trendingn
n nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn n
n Feed n Home > Feed n #health n
n Srch n n #exams n
n Msg n Feed Cards n #tech n
n Notifn n n
n n n Suggestedn
n Feed n n UoN n
n Biz n n AgaK n
n Fav n n n
n n n Nearby n
n Categs n n AgaK n
n Health n n UoN n
IMPLEMENTATION STEPS: 1. Identify the feature’s owner (domain vs Shared Kernel), exact users, permissions and
acceptance flow. 2. Create required typed interfaces, database models, migrations and input schemas for every relevant
field/status in the source extract. 3. Create secure server-side APIs/services, role and ownership checks, error handling,
and auditable events. 4. Create the smallest complete accessible responsive frontend journey for this feature, including
loading, empty, validation, success and failure states. 5. Connect relevant Kernel components using real contracts; use
provider adapters for unconfigured external services and do not simulate production success. 6. Document configuration,
dependencies and any source ambiguity. Implement only this prompt’s bounded feature, leaving other features for later
prompts.
SUCCESS CRITERIA / TEST GATE: All specified data fields, user actions, roles, workflows and relevant integrations in this
source extract are traceable to working code or an explicitly blocked regulated/external dependency. Test a normal
authorized journey, invalid input, unauthorized role, missing/expired data, and relevant error/retry paths. Test data isolation
and responsive/keyboard accessibility when UI is created. Run and report actual lint, typecheck, unit/integration tests,
migration checks and production build. Fix all failures before declaring PASS. Report new files, endpoints, test
names/results, unresolved dependencies and the next prompt number. STOP; never advance automatically.


---

## Measurable KPI and stop gate

Pass this prompt only when all targets below are evidenced in the completion report:

- **Requirement coverage:** 100% of explicit requirements in this prompt are mapped to an implementation, test, or named evidence artifact; no requirement is silently deferred.
- **Validation:** 100% of applicable focused checks pass; zero new lint, type-check, build, or test failures in the changed scope. If a check is unavailable, state why and do not claim a pass.
- **Security and trust:** zero committed secrets, zero fabricated live integrations or success states, and no regulated capability enabled without documented authorization.
- **Scope:** only this prompt is implemented; report exact files, commands, observed results, unresolved decisions, and then STOP.
- If this prompt defines a numeric performance or reliability target, measure that exact target; otherwise record a baseline and do not invent one.

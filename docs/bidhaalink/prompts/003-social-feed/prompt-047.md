# Prompt 047 — 9. ROUTING LOGIC

> Source prompt number: 38. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 96–99.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Clean, familiar layout
- Fast load (cached)
- Header with avatar + name + follow/message + favourites
- Tabs
- Grid content (infinite scroll)
9. ROUTING LOGIC
When a user taps an avatar in the feed:
- Check authorType
- If "business" → route to /business/:category/:id
- If "user" → route to /u/:username
- Preserve return-to-context (back button returns to feed at exact position)
10. TESTS
Unit:
- Routing logic
- Profile data loading
Integration:
- Tap business avatar → business profile
- Tap user avatar → user profile
- Follow from profile → feed updates
- Save to Favourites from profile

E2E:
- Full navigation flow from feed to profile
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CONFIRMATION
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Report:
1. Routing works correctly
2. Business profiles load
3. User profiles load
4. Follow works
5. Favourites work
6. Tests pass
7. Screenshots
EXPECTED LAYOUT
Phone — Business profile (from feed):
text
← Aga Khan Hospital 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Cover photo]
[LOGO]
Aga Khan Hospital 3
Hospital · 2.3km · 4.8H
[Follow] [Message] [ Save]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Quick Actions:
Patient Portal [Open →]
Book Appointment [Open →]
Lab Results [Open →]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Posts][Departments][Services][Doctors][Reviews][About]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Post 1
Post 2
Post 3
Phone — User profile:
text
← @janedoe
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Jane Doe
Bio text...
234 Followers · 89 Following
[Follow] [Message]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Posts][Tagged][Saved][About]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnn
nIMG nIMG nIMG n
nnnnnnnnnnnnnnnn
nIMG nIMG nIMG n
nnnnnnnnnnnnnnnn
EXPECTED FUNCTIONALITY
•
Tap avatar → correct profile (business or user)
•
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

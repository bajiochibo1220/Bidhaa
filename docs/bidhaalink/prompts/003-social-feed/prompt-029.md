# Prompt 029 — ENGAGEMENT

> Source prompt number: 27. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

DEEP DESCRIPTION
Engagement is the interaction layer. Every card has social actions: like, comment, share,
save, follow. Every card has a n menu with: not interested, report, block, mute,
follow/unfollow.
Engagement is what makes the feed alive. It is what drives the ranking algorithm. It is what
makes users come back.
Likes drive visibility.
Comments create conversation.
Shares spread content.
Saves bookmark for later.
Follows build relationships.
The engagement system must be:
•
Instant (optimistic UI)
•
Reliable (no lost interactions)
•
Safe (moderation + reporting)
•
Private (respecting consent)
THE PROMPT
text
Prompt 26 (Business Content Creation) is complete.
NOW BUILD: Engagement.
GOES IN: /kernel/social-feed/engagement
PURPOSE: Likes, comments, shares, saves, follows, reactions, moderation actions.
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
DELIVERABLES
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
1. LIKE / REACTION
- Tap = like
- Long-press = reactions ( )
- Unlike on second tap
- Count updates instantly (optimistic)
- Who liked list (tap count)
- Change reaction
2. COMMENT

- Tap opens comment sheet
- Threaded replies (max 3 levels)
- Like comments
- Reply with media (images, GIFs)
- Mention users (@)
- Edit own comment
- Delete own comment
- Report comment
- Public by default
- Comment count updates
3. SHARE
- Tap nn opens share menu
- Share to my feed
- Share to my story
- Send via DM
- Send via WhatsApp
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

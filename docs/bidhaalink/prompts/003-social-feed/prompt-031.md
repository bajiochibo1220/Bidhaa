# Prompt 031 — VIA KERNEL NOTIFICATIONS:

> Source prompt number: 26. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 61–65.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
Via kernel notifications:
- Like → notify author
- Comment → notify author
- Reply → notify comment author
- Share → notify author
- Follow → notify followed
- Mention → notify mentioned
14. UI
- All interactions inline on cards
- Comment sheet (bottom sheet phone, modal desktop)
- Share menu (bottom sheet)
- Save collection picker
- Reaction picker (long-press)
- Report modal
- Block/mute confirmations
15. OPTIMISTIC UI
- Like: instant visual change, background sync
- Comment: instant appear, background sync
- Save: instant, background sync
- Follow: instant, background sync
- If sync fails: revert + show toast
16. ACCESSIBILITY
- All actions keyboard-accessible
- Screen reader labels
- Focus states
- ARIA states for liked/saved/etc.
17. TESTS
Unit:
- Like toggling
- Comment threading
- Save collections
- Follow/unfollow
Integration:

- Like → count updates → author notified
- Comment → reply → nested
- Share to all channels
- Save to collection
E2E:
- Full engagement flow on a card
- Comment thread with replies
- Report + moderation queue
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CONFIRMATION
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Report:
1. All engagement actions work
2. Optimistic UI works
3. Notifications fire
4. Moderation actions work
5. Tests pass
6. Screenshots
EXPECTED LAYOUT
Phone — Comment sheet:
text
nnnnnn (drag handle)
Comments (18)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
John · 1h
Great post!
5 Reply
Jane · 30m
Thanks John!
2 Reply
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Mary · 30m
Very helpful
3 Reply
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Add a comment...]
Phone — Share menu:
text
Share
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Share to my feed
Share to my story
Send via DM
WhatsApp
SMS
Email
Copy link
Facebook
Twitter
Phone — Reaction picker:
text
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

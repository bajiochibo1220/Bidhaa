# Prompt 050 — 4. BLOCK / MUTE

> Source prompt number: 40. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 101–105.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Notify reporter of outcome
4. BLOCK / MUTE
- Block: hidden content + can't message
- Mute: hidden content but still following
- Manage lists in settings
5. NOT INTERESTED
- From n menu
- Feed learns to show less of this content type
- Undo option (7 days)
6. CONTENT WARNINGS
- Sensitive content flagged
- User must tap to view
- Configurable sensitivity
7. AGE RESTRICTIONS
- 18+ content flagged
- Age gate
- Verification if needed
8. BUSINESS VERIFICATION
- Prevent fake sellers
- Verify business license, ID
- Verified badge only after verification
9. PAYMENT PROTECTION
- Buyer protection for feed purchases
- Escrow for high-value
- Dispute resolution flow
10. APPEAL PROCESS
- User can appeal moderation decisions
- Reviewed by senior moderator
- Decision final after review
11. API ROUTES
app/api/moderation/:
- POST /api/moderation/report
- POST /api/moderation/block
- POST /api/moderation/mute
- POST /api/moderation/not-interested
- GET /api/moderation/queue (moderator)
- POST /api/moderation/decide (moderator)
- POST /api/moderation/appeal
- GET /api/moderation/reports/my
12. HOOKS
- useReport()
- useBlock()
- useMute()
- useModerationQueue() (moderator)
- useModerationDecision() (moderator)
13. EVENTS
- moderation.report.created
- moderation.content.flagged
- moderation.content.removed
- moderation.user.banned
- moderation.appeal.created
- moderation.appeal.resolved
14. UI

- Report modal
- Block/mute confirmations
- Moderation dashboard (admin)
- Appeal submission form
15. TESTS
Unit:
- Report validation
- Moderation decision logic
Integration:
- Report → queue → decision
- Block → hidden
- Automated flag → moderator review
E2E:
- Full report flow
- Full moderation flow
- Full appeal flow
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
CONFIRMATION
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

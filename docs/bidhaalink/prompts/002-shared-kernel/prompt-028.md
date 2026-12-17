# Prompt 028 — - EACH ADAPTER: SEND(), RECEIVE(), VERIFY()

> Source prompt number: 25. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Shared Kernel from scratch, in the new BidhaaLink monorepo. This is a
real implementation task, not a documentation rewrite. Original source pages: 41–44.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Each adapter: send(), receive(), verify()
- Message on any channel routes to same thread
5. Inbox service:
- listThreads(userId or businessId, filters)
- getThread(threadId)
- createThread(participants, category, context)
- sendMessage(threadId, sender, content, channel)
- markRead(messageId, userId)
- assignThread(threadId, assigneeId) — admin
- muteThread(threadId, userId)
- archiveThread(threadId)
6. Hooks:
- useInbox(filters) — thread list
- useThread(id) — single thread
- useSendMessage() — send
- useUnreadCount() — badge count
- useStartThread() — create new thread
7. API:
- GET /api/inbox/threads
- GET /api/inbox/threads/:id
- POST /api/inbox/threads

- POST /api/inbox/messages
- PATCH /api/inbox/messages/:id
- DELETE /api/inbox/messages/:id
- POST /api/inbox/threads/:id/read
- POST /api/inbox/threads/:id/archive
- POST /api/inbox/threads/:id/assign
- POST /api/inbox/threads/:id/mute
8. Events:
- inbox.thread.created
- inbox.message.sent
- inbox.message.delivered
- inbox.message.read
- inbox.thread.archived
9. Notification integration:
- New message triggers notification (per user preferences)
- Unread count on inbox icon (bottom nav + sidebar)
- Badge per category
10. UI:
- PHONE: thread list at top, filters (All/Unread/Health/Education/...), tap thread → thread
view, messages, attachments, input at bottom
- DESKTOP: two-column, left thread list + filters, right thread view
11. Thread view:
- Messages chronologically
- Sender avatar + name + timestamp
- Read receipts
- Typing indicator
- Reply, react, forward, delete
- Attachments
- Inline translation
- Redaction for sensitive data
- SLA timer (admin only)
- Assign to staff (admin)
- Canned responses (admin)
- AI draft reply (admin)
12. Security:
- Thread participants only can view
- Admin access logged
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

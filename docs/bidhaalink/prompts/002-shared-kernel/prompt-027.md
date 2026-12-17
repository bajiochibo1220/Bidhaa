# Prompt 027 — INBOX

> Source prompt number: 4. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

THE PROMPT
text
Prompt 3 (Wallet) is complete.
NOW BUILD: The Inbox kernel component.
GOES IN: /kernel/inbox
PURPOSE: One unified inbox across all categories. Threads from every category. Pluggable
channels. "Let's talk" from feed.
DELIVERABLES:
1. Prisma models:
- Thread: id, category, contextType (booking/order/referral/application/general), contextId,
subject, lastMessageAt, status (active/archived/closed), createdAt
- ThreadParticipant: id, threadId, userId (nullable), businessId (nullable), role
(initiator/recipient/cc/observer), joinedAt, lastReadAt, muted
- Message: id, threadId, senderId, senderType (user/business/system), content,
attachments[], contentType (text/image/video/file/audio/system), status
(sending/sent/delivered/read/failed), createdAt, editedAt, deletedAt
- MessageReadReceipt: id, messageId, userId, readAt
2. Thread types:
- user_to_user
- user_to_business
- business_to_business
- booking_thread
- order_thread
- referral_thread
- application_thread
- system_thread

3. "Let's talk" integration:
- From feed card, opens new thread with business
- Attaches card content (image, product details, service info)
- Pre-fills message: "Hi, I'm interested in this [product/service]. Can you tell me more?"
- User can edit before sending
- Business receives with full context (card shown inline)
4. Channels (adapter pattern):
- In-app (default)
- SMS (Twilio, Africa's Talking)
- Email (SendGrid, Mailgun)
- WhatsApp (Meta Cloud API)
- Push (FCM, APNs)
- Voice (Twilio)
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

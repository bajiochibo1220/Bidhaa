# Prompt 035 — 11. BOOK EQUIPMENT ( )

> Source prompt number: 29. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 71–74.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
- Mark as Taken when sold
11. BOOK EQUIPMENT ( )
- Tap on equipment card
- Opens booking flow
- Equipment pre-selected
- Date range
- Rate calculation
- Payment
12. CHECKOUT
- From cart
- One payment (via Wallet)
- One confirmation
- Orders created per item
- Delivery scheduled
- Receipts generated
13. HANDOFF (for large institutions)

- When commerce action is from large institution
- Show disclaimer modal
- Redirect to institution's own system
- Log click
- Return-to-context
14. API ROUTES
app/api/feed/:
- POST /api/feed/cart/add
- POST /api/feed/cart/update
- DELETE /api/feed/cart/item/:id
- GET /api/feed/cart
- POST /api/feed/cart/checkout
- POST /api/feed/dm/start (Let's talk)
- POST /api/feed/book
- POST /api/feed/apply
- POST /api/feed/buy-ticket
- POST /api/feed/viewing-request
15. HOOKS
- useAddToCart()
- useCart()
- useLetsTalk()
- useBookFromFeed()
- useApplyFromFeed()
16. EVENTS
- feed.cart.item.added
- feed.cart.item.removed
- feed.cart.checkout.completed
- feed.dm.started
- feed.booking.created
- feed.application.created
- feed.ticket.purchased
- feed.viewing.requested
17. INTEGRATION WITH KERNEL
- Cart uses Wallet kernel for payments
- Let's talk uses Inbox kernel for messaging
- Book uses Anchor + Quote kernels
- Apply uses Matching + Notifications
- Handoff uses Handoffs kernel
18. UI
- Commerce actions per card type (big, prominent, primary color)
- Cart page at /cart
- Checkout flow
- Confirmation page
- My orders page
19. TESTS
Unit:
- Cart operations (add, remove, update)
- Let's talk thread creation
- Booking flow validation
- Application flow validation
Integration:
- Add to cart → checkout → order created
- Let's talk with context → DM opened
- Book from feed → booking created
- Apply from feed → application tracked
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

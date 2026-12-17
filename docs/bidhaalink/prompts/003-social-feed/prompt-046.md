# Prompt 046 — THE PROMPT

> Source prompt number: 37. Follow this generated sequence order; repeated source numbers are deliberately retained as separate source-bounded tasks.

OBJECTIVE: Build the following bounded part of Social Feed from scratch, in the new BidhaaLink monorepo. This is a real
implementation task, not a documentation rewrite. Original source pages: 93–96.
FEATURES AND EXACT REQUIREMENTS TO BUILD:
talk," they go to a DM thread.
Profile Routing connects the feed to the rest of the platform.
THE PROMPT
text
Prompt 30 (Feed Search & Filters) is complete.
NOW BUILD: Profile Routing.
GOES IN: /kernel/social-feed/profiles
PURPOSE: Tap avatar/name in feed → correct profile (business or user).
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
DELIVERABLES
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
1. BUSINESS PROFILE ROUTING
- Tap business avatar/name → /business/:category/:id
- Loads full business profile (category-specific template)
- Uses category-specific profile from that category's public view
2. USER PROFILE ROUTING
- Tap user avatar → /u/:username
- Loads user profile
- Shows: photo, name, bio, followers, following, posts count
- Grid view of posts
- Tagged content
- Saved (private — only user)
3. BUSINESS PROFILE COMPONENT
Loads:
- Logo, cover, name, verified badge
- Category, rating, distance, open/closed
- Follow button, Message button, Save to Favourites
- Quick actions (handoffs if applicable)
- Tabs: Posts, Products/Services, Jobs, Events, Reviews, About, Contact, Handoffs
- All content from that business's feed
4. USER PROFILE COMPONENT
Loads:
- Photo, name, bio
- Followers, following, posts count
- Content grid (3-col phone, 4-col desktop)
- Tabs: Posts, Tagged, Saved (private), About
- Follow button
- Message button (if allowed)
- Verified badge (if applicable)
5. API ROUTES

app/api/profiles/:
- GET /api/profiles/business/:category/:id
- GET /api/profiles/user/:username
- GET /api/profiles/user/:username/posts
- GET /api/profiles/user/:username/followers
- GET /api/profiles/user/:username/following
6. HOOKS
- useBusinessProfile(category, id)
- useUserProfile(username)
7. EVENTS
- profile.viewed
- profile.followed
- profile.unfollowed
8. UI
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

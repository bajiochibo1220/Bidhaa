# Supplemental prompt 030 — COMMUNITY & SOCIAL DYNAMICS

> Original source prompt number: 112. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

DEEP ANALYSIS
Beyond the feed and categories, users need community. Groups, forums, mentorship, reputation — the social layer
that makes people stay.
What's needed:
Groups (public, private, by invitation)
Forums (discussions by topic)
Mentorship (1-on-1, group)
Reputation (portable across categories)

Events (community-driven)
Challenges (fun, competitive)
Leaderboards
Badges (community-specific)
THE PROMPT
text
Prompt 111 (i18n) is complete.
NOW BUILD: Community & Social Dynamics.
GOES IN: /kernel/community
PURPOSE: Groups, forums, mentorship, reputation. Make people stay.
DELIVERABLES:
1. GROUPS
• Public groups (anyone can join)
• Private groups (request to join)
• Secret groups (invite only)
• Group profile (name, description, cover, rules)
• Group feed
• Group members
• Group admins
• Group events
• Group files
• Group chat
• Per-category groups
• Cross-category groups
2. FORUMS
• Categories → Sub-forums → Threads → Posts
• Thread creation
• Replies
• Reactions
• Mentions
• Attachments
• Moderation

• Search
• Sort by latest, top, hot
3. MENTORSHIP
• Mentors register (skills, availability)
• Mentees request
• Matching by interests
• Goals and tracking
• Sessions (chat, call, video)
• Feedback
• Ratings
• Alumni mentorship (cross-category)
4. REPUTATION
• Reputation score (portable)
• Karma (earned by contributions)
• Endorsements
• Thanks
• Helpful marks
• Trust levels (Bronze, Silver, Gold, Platinum)
• Reputation affects permissions
5. EVENTS
• Community events (meetups, hackathons, workshops)
• User-created events
• RSVP
• Calendar integration
• Photos, videos
6. CHALLENGES
• Fun challenges (30-day fitness, coding, reading)
• Competitive challenges
• Team challenges
• Leaderboards
• Rewards (badges, prizes)
• Progress tracking
7. LEADERBOARDS

• By category
• By region
• By metric (contributions, karma, etc.)
• Weekly, monthly, all-time
8. ADMIN UI
• Group management
• Forum moderation
• Mentorship analytics
• Reputation rules
• Challenge management
9. TEST
• Unit: group creation
• Integration: forum thread
• Integration: mentorship match
• E2E: full community flow
CONFIRMATION:
Report files, features, tests, KPIs, screenshots.
EXPECTED LAYOUT
Phone — Groups:
text
← Groups
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[My Groups] [Discover] [Create]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
My Groups:
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n n Nairobi Developers n
n 2,345 members n
n [View] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n n Kisumu Farmers n
n 1,234 members n
n [View] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn

nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Discover:
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n n Machine Learning Kenya n
n 5,678 members · Public n
n [Join] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Phone — Forum:
text
← Forums
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Technology] [Business] [Health]
[Education] [Agriculture] [More]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Hot threads:
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n How to deploy Next.js on AWS n
n 45 replies · 234 views n
n by @johndoe · 2h ago n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Best maize variety for Kisumun
n 23 replies · 156 views n
n by @maryw · 4h ago n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[+ New Thread]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
KPIs
Groups created: growing
Forum activity: growing
Mentorship matches: ≥ 100/month
Reputation engagement: ≥ 30%
Event attendance: ≥ 40%

Challenge completion: ≥ 50%


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

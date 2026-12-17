# Supplemental prompt 019 — USER BADGES & VISIBILITY SYSTEM

> Original source prompt number: 101. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

THE PROMPT
text
The platform is complete. Now add User Badges & Visibility.
GOES IN: /kernel/badges
PURPOSE: Give every user (not just businesses) visibility through badges. Like TikTok/Facebook, but better. Free,
paid, earned, verified badges. Displayed everywhere.
DELIVERABLES:
1. PRISMA MODELS
• Badge: id, key, name, icon, type (verification/trust/achievement/subscription/role/community/content), category,
description, criteria, isFree, price (if paid), isAutoAssigned, isEarnable, isPaid, createdAt

• UserBadge: id, userId, badgeId, assignedAt, assignedBy (system/admin), expiresAt (if applicable), isPublic,
isFeatured, order, evidence (JSON)
• BadgeCategory: id, name, description, order
• BadgeAward: id, userId, badgeId, reason, awardedBy, awardedAt
2. BADGE TYPES (7)
A. Verification Badges (Free)
• email_verified, phone_verified, id_verified, address_verified
• education_verified, employment_verified, business_owner_verified, provider_verified
B. Trust Badges (Free, auto-assigned)
• profile_complete, active_user, trusted, helpful, top_reviewer, expert, responsive, long_time_member
C. Achievement Badges (Earned)
• top_1_percent, top_10_percent, goal_achiever, learner, graduate, hired, entrepreneur, global_citizen, volunteer,
ambassador
D. Subscription Badges (Paid)
• premium, vip, creator, pro
E. Role Badges (Free, auto-assigned)
• customer, business_owner, provider, student, teacher, doctor, lawyer, driver, farmer, agent
F. Community Badges (Free, earned)
• cu_chairman, football_captain, debate_champion, top_scholar, drama_lead, choir_leader, environmental_champion,
blood_donor, cancer_survivor, mental_health_advocate
G. Content Badges (Earned)
• prolific_poster, video_creator, photographer, writer, live_host, trending, innovator
3. BADGE ASSIGNMENT
• Auto-assigned: when criteria met (e.g., email verified → email_verified badge)
• Earned: when milestone achieved (e.g., 100 reviews → top_reviewer)
• Paid: when subscription purchased
• Manually assigned: by admin (rare, for special badges)
4. BADGE DISPLAY
• **Feed card:** top 3 badges + "..." (if more)
• **Profile:** full list, organized by category
• **Search:** top 2-3
• **Messages:** next to name

• **Posts:** below name
• **Reviews:** verified, top reviewer, etc.
5. BADGE CUSTOMIZATION
User can:
• Reorder badges (which show first)
• Hide badges (privacy)
• Highlight one badge (featured)
• Group badges (verification, achievement, etc.)
• Set visibility per badge (public, contacts, private)
6. PAID BADGES
• n Premium (KES 500/mo)
• n VIP (KES 2,000/mo)
• n Creator (KES 1,000/mo)
• n Pro (KES 1,500/mo — for professionals)
**Important:** Paid badges display "(Premium)" next to name — so users know it's paid, not a trust signal. This
prevents confusion with verification badges.
7. BADGE UI
• Badge icon component (SVG)
• Badge name
• Badge tooltip (on hover: name + description + how earned)
• Badge collection page (all badges user has)
• Badge catalog (all badges available, how to earn)
• Badge achievements (progress toward next badges)
8. ADMIN UI
• Badge CRUD
• Award badges
• Revoke badges
• Badge analytics (how many users have each)
• Subscription management for paid badges
9. NOTIFICATIONS
• User earned badge → notification
• User is close to badge → encouragement
• User's badge visible → no notification (silent)

10. TESTS
• Unit: badge assignment
• Integration: badge display everywhere
• Integration: badge customization
• E2E: earn badge → see in feed
CONFIRMATION:
Report files, badge types, tests, KPIs, screenshots.
EXPECTED LAYOUT
Phone — Feed Card with Badges:
text
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n n John Doe 3nnn n
n Software Engineer n
n n BSc Computer Science (UoN)n
n n AWS Certified, GCP n
n n Hackathon Winner 2024 n
n 5 years experience n
n [View Profile] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n [Post content...] n
n n
n ¤n 234 n 18 n 45 n 12 n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Phone — Badge Collection:
text
← Badges
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Featured: n ID Verified
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Verification (4):
3 n Email Verified
3 n Phone Verified
3 n ID Verified
3 n Address Verified
Trust (3):

3 n Profile Complete
3 n Active User
3 nn Trusted
Achievement (2):
3 n Goal Achiever
3 n Learner
Subscription:
n Premium (active)
Role:
3 n Business Owner
Community:
3 n Football Captain (alumni)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Earn more badges →]
Phone — Badge Catalog:
text
← Badge Catalog
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[All][Verification][Trust][Achievement]
[Subscription][Role][Community]
Verification (8):
n Email Verified
Verify your email
[Verify]
n Phone Verified
Verify your phone
[Verify]
n ID Verified
Verify your ID
[Verify]
... (5 more)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Achievement (10):

n Top 1%
Rank in top 1% of a category
n Learner
Complete 5 courses
...
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Progress: 5/20 badges earned]
KPIs
Badge adoption: ≥ 40% of users
Verification rate: ≥ 50%
Badge engagement: ≥ 30% of profile visits
Badge-driven notifications: ≥ 20% open rate
Paid badge conversion: ≥ 5%
Badge accuracy: 100%
Display consistency: 100%


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

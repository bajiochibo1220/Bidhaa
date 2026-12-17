# Supplemental prompt 035 — THE UNIQUE SUPER-APP NAVIGATION & UI SHELL

> Original source prompt number: 135. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

text
Build the Unique Super-App Navigation & UI Shell.
GOES IN: /kernel/social-feed/ui-shell
PURPOSE: Blend TikTok, Instagram, Facebook, and LinkedIn into one unique UI. Prioritize the Job Match badge and
the Business Directory.
DELIVERABLES:
1. BOTTOM NAVIGATION (The 5 Pillars)
• n Home (Social Feed)
• n Business (Directory/Marketplace)
• n Jobs (Badge with number of matched jobs)
• n Cart (For retail/services)
• n Profile (Time Bank, CV, Settings)
2. TOP NAVIGATION (Social Feed)
• Tabs: [Following] [Friends] [For You]
• Search icon (Right)

• Create (+) icon (Top Right)
3. SOCIAL FEED CARD LAYOUT
• **Header:** Avatar + Name + Verification Badge + Job Title (e.g., "Software Engineer") + Top 2 Certifications (e.g.,
"BSc CS", "AWS Certified").
• **Body:** Video/Image/Text.
• **Social Actions (Right Rail):** ¤n Like, n Comment, nn Share, n Save.
• **Commerce Actions (Bottom, only for businesses):** n Add to Cart, n Book Now, n Message.
• **Aggregate Likes:** If a business gets 100 likes on a post, show "100 likes" on their profile header.
4. JOB FEED PAGE (When clicking the Jobs Icon)
• Header: "Jobs for You" + Time Bank Widget.
• **Category Grouping (Not Mixed):**
• **Web Development (5)**
• Senior React Developer
• Full Stack Developer
• [View 3 more...]
• **Machine Learning (3)**
• ML Engineer
• Data Scientist
• [View 1 more...]
• **Construction (12)**
• Mason
• Bricklayer
• [View 10 more...]
• **Job Cards:** Title, Company, Location, Match Score (e.g., 95%), and a green "Apply" button (which checks the
Time Bank).
5. BUSINESS DIRECTORY PAGE
• Search: "All banks in Kenya", "Salons in Westlands".
• Grid/List of businesses.
• Each business card shows: Logo, Name, Category, Rating, Total Likes, [Follow] [Message] [View Profile].
6. ANIMATIONS
• Smooth, TikTok-style swiping.
• Instagram-style stories that disappear after 24h.
• LinkedIn-style CV expansion.
7. TESTS
• UI rendering on phone and desktop.
• Navigation switching between Social, Business, and Jobs.

• Job badge updates when new jobs match.
CONFIRMATION:
Report files, UI components, tests, KPIs.


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

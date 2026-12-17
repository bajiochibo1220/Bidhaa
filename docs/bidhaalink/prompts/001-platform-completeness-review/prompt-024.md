# Supplemental prompt 024 — SCHOLARSHIP HUB & AUTO-CATEGORIZATION

> Original source prompt number: 106. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

THE PROMPT
text
Prompt 105 (Inclusive Employment) is complete.
NOW BUILD: Scholarship Hub & Auto-Categorization.
GOES IN: /kernel/scholarship-hub
PURPOSE: Same as jobs — auto-categorize scholarships, match to user profiles, notify, categorized display.
DELIVERABLES:
1. SCHOLARSHIP EXTRACTION
From scholarship posting:
• Name
• Provider
• Type (full, partial, tuition only)
• Coverage (tuition, living, books, travel)
• Eligibility (grades, nationality, gender, field)
• Deadline
• Application process
• Requirements
• Documents needed
• Amount
2. USER EXTRACTION
From user profile:
• Education level
• Field of study
• Grades

• Nationality
• Gender
• Financial need
• Region
• Interests
3. SCHOLARSHIP CATEGORIES (Auto-generated)
Same as jobs:
• Engineering
• Medicine
• Business
• Education
• Arts
• Sciences
• Law
• Computer Science
• Data Science
• Agriculture
• Environmental
• Social Sciences
• Nursing
• Pharmacy
• Architecture
Level:
• Undergraduate
• Masters
• PhD
• Postdoc
• Vocational
Funding:
• Full scholarship
• Partial
• Tuition only
• Living stipend
• Research grant
Region:
• Kenya
• East Africa

• Africa
• Global
4. MATCHING
Match user to scholarship:
• Eligibility match (40%)
• Field match (20%)
• Level match (15%)
• Grades match (10%)
• Region match (10%)
• Deadline (5%)
Match score: 0-100.
5. NOTIFICATION
"You qualify for 8 scholarships."
Tap to see categorized.
6. RECOMMENDATION UX
Categories:
• Engineering (3)
• Medicine (2)
• Business (2)
• Global (1)
Each shows top 5, "More".
7. SCHOLARSHIP HUB
/education/scholarships or /kernel/scholarship-hub
• Featured scholarships
• Categories grid
• New scholarships
• By deadline
• By funding
• Search
• Filters
8. SCHOLARSHIP DETAIL

• Name
• Provider
• Coverage details
• Eligibility
• Deadline
• Requirements
• Documents
• Application process
• [Apply] [Save] [Share]
9. APPLICATION TRACKING
• Applied scholarships
• Status (submitted, under review, shortlisted, awarded, rejected)
• Deadlines
• Reminders
10. DEADLINE REMINDERS
• 30 days before
• 7 days before
• 1 day before
• Multiple channels
11. ADMIN UI
• Scholarship CRUD
• Auto-categorization
• Matching analytics
• Notification analytics
12. TEST
• Unit: extraction
• Integration: scholarship posted → matched students notified
• Integration: apply → track
• E2E: student gets matched scholarship
CONFIRMATION:
Report files, pages, tests, KPIs, screenshots.
EXPECTED LAYOUT
Phone — Scholarship Hub:

text
← Scholarships
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[n Search scholarships...]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Featured:
[Card] [Card] [Card]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Categories:
n Engineering (34)
nn Medicine (28)
n Business (24)
n Education (18)
n Arts (14)
n Sciences (22)
nn Law (12)
n Computer Science (28)
n Data Science (16)
n Agriculture (12)
n Environmental (10)
n Social Sciences (14)
n Nursing (18)
n Pharmacy (12)
nn Architecture (8)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
By level:
[Undergraduate] [Masters] [PhD]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
By funding:
[Full] [Partial] [Tuition only]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
By region:
[Kenya] [East Africa] [Africa]
[Global]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
New scholarships:
[Card] [Card] [Card]

nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[n][n][n][n][n]
Phone — Category (Engineering Scholarships):
text
← Engineering Scholarships
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
34 scholarships
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Sort: Match n] [Filters n]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Mastercard Foundation n
n Scholars Program n
n Full scholarship n
n Deadline: Dec 31 n
n Match: 95% n
n [View] [Apply] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Commonwealth Scholarship n
n Masters in UK n
n Full + living stipend n
n Deadline: Jan 15 n
n Match: 90% n
n [View] [Apply] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
... (3 more)
[Load 5 more →]
KPIs
Scholarship extraction accuracy: ≥ 90%
Matching accuracy: ≥ 85%
Category accuracy: ≥ 90%
Notification click-through: ≥ 25%
Application rate: ≥ 15%
Award rate: ≥ 5%

Deadline reminder open rate: ≥ 60%
SUMMARY OF WHAT WE ADDED
After Prompts 101-106, the platform now has:
User Badges — Free, paid, earned, verified. TikTok-style but better.
Professional Profile — Education, certifications, achievements, experience, CV, skills, portfolio, languages,
recommendations.
AI Job Matching — Extracts from profile + preferences, matches jobs, notifies users.
Auto-Categorization — System reads job titles, groups them, names categories.
Job Hub — Categorized browsing, top 5 + more, search returns category or individual.
Inclusive Employment — Blue-collar, informal, SMS-first, local language.
Scholarship Hub — Same pattern as jobs.
These make the platform a LIFE platform, not just a transaction platform.
A user can now:
Build a professional profile
Earn badges
Get AI-matched to jobs
Get AI-matched to scholarships
Browse jobs by category
Apply with one click
Track applications
Get notifications
Work blue-collar or white-collar
Build a career
And it all shows in the social feed.
WHAT'S NEXT
We've now covered:

Kernel (19)
Social Feed (11)
20 categories (9 unique + 2 shared admins)
Missing pieces (business model, legal, financial infra, AI governance, organization, crisis, extensibility, and now
badges, professional profile, job matching, inclusive employment, scholarship hub)
Remaining prompts to produce:
107: Enterprise Features
108: Analytics & BI
109: Standards & Interoperability
110: Multi-Region Infrastructure
111: Internationalization
112: Community & Social Dynamics
113: Environment & Social
114: Vulnerable Populations
115: Onboarding & Education
116: Feedback Loops
117: Digital Credentials
118: Public Health Integration
119: Disaster Response Mode
120: Gig Worker Protections
121: Transparency Reports
122: Political Content Policy
123: Religious & Cultural Sensitivity
124: Innovation Labs
125: AI Agents
126: Voice-First Interfaces

127: AR/VR
128: Blockchain
129: Predictive Analytics
130: Platform-Wide Loyalty
131: Super App Features
132: The Narrative & Manifesto
133: The "Why Now" Story
Say "NEXT" and I will produce the next batch (107-115).
next
The user wants me to continue with the remaining prompts. Let me produce the next batch (107-115) which covers:
107: Enterprise Features
108: Analytics & BI
109: Standards & Interoperability
110: Multi-Region Infrastructure
111: Internationalization
112: Community & Social Dynamics
113: Environment & Social
114: Vulnerable Populations
115: Onboarding & Education
Let me produce these with the same depth and structure as the previous prompts. Each needs:
Deep Analysis
The Prompt
Expected Layout
Expected Functionality
KPIs

I need to keep these comprehensive but not overwhelming. Let me write them in the same format as the previous
responses.
PROMPTS 107-115 — THE REMAINING PLATFORM LAYER


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

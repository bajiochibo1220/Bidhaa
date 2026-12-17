# Supplemental prompt 021 — AI JOB MATCHING & AUTO-CATEGORIZATION

> Original source prompt number: 103. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

THE PROMPT
text
Prompt 102 (Professional Profile) is complete.
NOW BUILD: AI Job Matching & Auto-Categorization.
GOES IN: /kernel/job-matching
PURPOSE: Match jobs to users based on profile + preferences. Auto-categorize jobs by title. Notify users of
matches. Not LinkedIn-style mixed results.
DELIVERABLES:
1. JOB EXTRACTION
From job posting, extract:
• Job title
• Job family (from title)
• Required skills
• Required education
• Required certifications
• Required experience (years)
• Location
• Salary range
• Employment type
• Industry
• Language requirements
Use NLP + NER.

2. USER EXTRACTION
From user profile, extract:
• Education
• Certifications
• Skills
• Years of experience
• Achievements
• Past roles
• Languages
• CV content
• Job preferences
• Location
• Salary expectation
3. JOB CATEGORIES (Auto-generated)
Create a system that:
• Collects all active job titles
• Uses NLP to extract keywords
• Clusters similar titles
• Names the cluster (using AI)
• Updates continuously
• Handles synonyms
Example output:
• Web Development (58 jobs)
• Machine Learning (34 jobs)
• Data (24 jobs)
• Construction (45 jobs)
• Trades (23 jobs)
• Security (18 jobs)
• Domestic (34 jobs)
• Transport (28 jobs)
• Food (22 jobs)
• Retail (18 jobs)
• Cleaning (15 jobs)
• Hospitality (12 jobs)
• Manufacturing (10 jobs)
• Logistics (14 jobs)

• Gig (34 jobs)
4. MATCHING
Match user to job based on:
• Skills overlap (weighted 30%)
• Education match (weighted 20%)
• Certification match (weighted 15%)
• Experience match (weighted 15%)
• Location match (weighted 10%)
• Salary match (weighted 5%)
• Job type preference (weighted 5%)
Match score: 0-100.
Only show jobs with score ≥ 50.
5. NOTIFICATION SYSTEM
Primary: Notify the user when new matching jobs appear.
• In-app notification: "12 jobs match your profile. Tap to see."
• Push notification: same
• Email: weekly digest
• SMS: for blue-collar workers (daily digest)
• Voice call: for urgent jobs (rare)
6. RECOMMENDATION UX
When user taps notification:
• Categories displayed (e.g., "Web Development (5)", "Machine Learning (3)", "Data (2)", "Construction (2)")
• Each category shows top 5 jobs
• "More" button to see all in that category
• "View all jobs" for mixed list
• Each job shows match score + why ("You qualify because: 4/5 skills match")
7. SEARCH
Search "machine learning":
• If a category exists → returns the category
• If no category → returns individual jobs matching
Search "mason":
• Returns "Construction" category

Search "web dev":
• Returns "Web Development" category
Search "mason near me":
• Returns construction jobs near user
8. INCLUSIVE JOBS
Support for all job types:
• White-collar (office)
• Blue-collar (mjengo, cleaning, security)
• Gig (delivery, ride-hailing)
• Domestic (house help, nanny)
• Trades (electrician, plumber)
• Farming
• Manufacturing
• Retail
• Hospitality
For blue-collar users:
• SMS as primary channel
• Simple language
• Icons, not text
• Location-aware
• Daily wage display
• Instant pay
9. JOB PREFERENCES
From registration, user declares:
• Job types wanted (icons, chips)
• Sectors
• Locations
• Employment type
• Salary expectation
• Availability
• Remote OK
• Willing to relocate
10. MATCHING ENGINE API
• POST /api/match/jobs/user-to-jobs — match user to jobs
• POST /api/match/jobs/job-to-users — match job to users

• GET /api/match/jobs/categories — get all categories
• GET /api/match/jobs/categories/:id — get jobs in category
• GET /api/match/jobs/recommended — user's recommended jobs
• GET /api/match/jobs/search?q= — search
11. NOTIFICATION TRIGGERS
• New job posted → notify matching users
• User updates profile → re-match
• User preferences change → re-match
• Job category created → notify relevant users
• Daily digest → notify all users with matches
12. ADMIN UI
• Job category management (view, rename, merge)
• Matching analytics (match rates)
• Job extraction review (fix bad extractions)
• Notification analytics
13. TESTS
• Unit: extraction accuracy
• Unit: match score calculation
• Integration: job posted → matched users notified
• Integration: user updates profile → re-matched
• Integration: category auto-generation
• E2E: complete profile → get recommended jobs
CONFIRMATION:
Report files, extraction, matching, categories, tests, KPIs, screenshots.
EXPECTED LAYOUT
Phone — Job Recommendation:
text
← Jobs for You
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
You qualify for 12 jobs.
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Categories:
n Web Development (5)

nnnnnnnnnnnnnnnnnnnnnnnnnn
n Senior React Developer n
n Safaricom · Nairobi n
n Match: 95% n
n [View] [Apply] n
nnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnn
n Full Stack Developer n
n Equity Bank · Nairobi n
n Match: 90% n
n [View] [Apply] n
nnnnnnnnnnnnnnnnnnnnnnnnnn
... (3 more)
[More →]
n Machine Learning (3)
nnnnnnnnnnnnnnnnnnnnnnnnnn
n ML Engineer n
n Twiga Foods · Nairobi n
n Match: 85% n
n [View] [Apply] n
nnnnnnnnnnnnnnnnnnnnnnnnnn
... (2 more)
[More →]
n Data (2)
...
[More →]
nn Construction (2)
...
[More →]
[View all jobs]
Phone — Job Search (Category)::
text
← Search "machine learning"
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Category Found:

n Machine Learning (34 jobs)
nnnnnnnnnnnnnnnnnnnnnnnnnn
n ML Engineer n
n Twiga Foods · Nairobi n
n KES 200k-300k n
n Match: 85% n
n [View] [Apply] n
nnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnn
n Data Scientist n
n Safaricom · Nairobi n
n KES 180k-250k n
n Match: 80% n
n [View] [Apply] n
nnnnnnnnnnnnnnnnnnnnnnnnnn
... (3 more)
[More →]
Phone — Job Search (No Category):
text
← Search "unicorn engineer"
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
No category found.
Individual jobs matching:
[Individual job cards]
Phone — Blue-Collar Job (SMS):
text
SMS from Platform:
"20 construction jobs match you
today. Reply 1 to see. Or call
0800-XXX for details."
Reply: 1
Response:
"Top 3 construction jobs:
1. Mason, Kibera, KES 1500/day

2. Bricklayer, Karen, KES 1800/day
3. Helper, Westlands, KES 1000/day
Reply 1/2/3 for details. Reply 4 for more."
Phone — Blue-Collar Job Detail:
text
← Mason Job
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Mason
Kibera, near Olympic
KES 1,500/day
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Employer: John M. (verified)
Duration: 5 days
Start: Tomorrow 7am
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Requirements:
• 3+ years experience
• Own tools
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
You match: 95%
3 Experience matches
3 Location matches
3 Tools match
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Call Employer] [Message]
[Apply]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Payment via M-Pesa on completion
KPIs
Job extraction accuracy: ≥ 90%
User extraction accuracy: ≥ 85%
Match relevance: ≥ 85%
Category accuracy: ≥ 90%
Notification click-through: ≥ 25%

Application rate: ≥ 10%
Blue-collar adoption: ≥ 30%
SMS open rate: ≥ 60%
Job completion rate: ≥ 70%


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

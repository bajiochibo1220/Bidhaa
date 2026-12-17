# Supplemental prompt 022 — JOB HUB & DISCOVERY

> Original source prompt number: 104. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

THE PROMPT
text
Prompt 103 (Job Matching) is complete.
NOW BUILD: Job Hub & Discovery.
GOES IN: /kernel/job-hub
PURPOSE: A dedicated job hub for browsing, searching, and applying to jobs. Categorized. Not LinkedIn-style.
DELIVERABLES:
1. JOB HUB PAGE
/kernel/job-hub or /jobs
• Featured jobs rail (top matches, sponsored)
• Categories grid (auto-generated)
• New jobs rail
• Jobs by location rail
• Jobs by company rail
• Jobs by salary rail
• Search bar
• Filters
2. CATEGORIES VIEW
• Grid of categories with job counts
• Each category opens to a list
• Top 5 shown, "More" to expand
• Sort by: match, date, salary, location
3. SEARCH
• Natural language
• Category detection

• Filters (location, salary, type, experience, sector)
• Sort options
• Save search
• Alerts
4. JOB DETAIL
• Title
• Company (with logo)
• Location
• Salary
• Employment type
• Description
• Requirements
• Responsibilities
• Benefits
• Skills required
• About company
• Similar jobs
• "You qualify" score
• [Apply] [Save] [Share] [Report]
5. APPLICATION
• Apply with profile (one click)
• Apply with CV (upload)
• Cover letter (optional)
• Screening questions (optional)
• Submit
• Track application
6. MY APPLICATIONS
• Applied jobs
• Status (submitted, viewed, shortlisted, interview, offer, rejected)
• Timeline
• Messages from employer
• Withdraw
7. SAVED JOBS
• Saved jobs

• Organized by category
• Apply later
8. JOB ALERTS
• Save search
• Get notified on new matches
• Frequency: instant, daily, weekly
• Channel: in-app, push, SMS, email
9. COMPANY PROFILES
• Company page (from business profile)
• All jobs at company
• About, culture, benefits
• Photos, videos
• Follow company
10. JOB CATEGORIES (Auto)
• All categories shown
• Auto-generated
• Updated continuously
• Clickable
• Counts shown
11. FOR EMPLOYERS
• Post job (dynamic form)
• Auto-categorization (system does it)
• Manage applications
• Analytics
• Employer branding
12. FOR USERS
• Browse
• Search
• Save
• Apply
• Track
• Get alerts

13. TEST
• Unit: job hub pages
• Integration: post job → category created
• Integration: apply → track
• E2E: full job seeker flow
CONFIRMATION:
Report files, pages, tests, KPIs, screenshots.
EXPECTED LAYOUT
Phone — Job Hub:
text
← Jobs
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[n Search jobs...]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Featured jobs:
[Card] [Card] [Card]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Categories:
n Web Development (58)
n Machine Learning (34)
n Data (24)
nn Construction (45)
n Trades (23)
nn Security (18)
n Domestic (34)
n Transport (28)
nn Food (22)
n Retail (18)
n Cleaning (15)
n Hospitality (12)
n Manufacturing (10)
n Logistics (14)
n Gig (34)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
New jobs:
[Card] [Card] [Card]

nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[n][n][n][n][n]
Phone — Category Jobs:
text
← Web Development
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
58 jobs
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Sort: Match n] [Filters n]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Senior React Developer n
n Safaricom · Nairobi n
n KES 200k-300k n
n Match: 95% n
n [View] [Apply] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Full Stack Developer n
n Equity Bank · Nairobi n
n KES 180k-250k n
n Match: 90% n
n [View] [Apply] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Frontend Engineer n
n Twiga Foods · Nairobi n
n KES 150k-200k n
n Match: 85% n
n [View] [Apply] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
... (5 more)
[Load 5 more →]
Phone — Job Detail:
text
← Senior React Developer

nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Company logo]
Safaricom 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Senior React Developer
Nairobi · Full-time
KES 200k-300k/month
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Match: 95%
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Description:
We are looking for a Senior
React Developer to join our...
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Requirements:
• 5+ years React
• TypeScript
• REST APIs
• Team leadership
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
You qualify because:
3 5/5 skills match
3 Experience matches
3 Location matches
3 Salary in range
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
About Safaricom:
[Logo] Leading telecom in Africa
[Follow] [View profile]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Similar jobs:
[Card] [Card] [Card]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Apply] [Save] [Share]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Phone — My Applications:
text

← My Applications
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[All] [Submitted] [Shortlisted]
[Interview] [Offer] [Rejected]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Senior React Developer n
n Safaricom n
n Status: Shortlisted 3 n
n Next: Interview n
n [View] [Withdraw] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n ML Engineer n
n Twiga Foods n
n Status: Viewed n
n [View] [Withdraw] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n Data Scientist n
n KCB n
n Status: Interview scheduled n
n Interview: Nov 20, 2pm n
n [View] [Add to Calendar] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
KPIs
Job hub visits: growing
Category click: ≥ 40%
Job view: ≥ 60%
Application rate: ≥ 10%
Application completion: ≥ 60%
Employer response: ≥ 50%
Hire rate: ≥ 5%


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

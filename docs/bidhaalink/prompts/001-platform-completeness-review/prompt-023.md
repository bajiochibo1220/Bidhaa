# Supplemental prompt 023 — INCLUSIVE EMPLOYMENT (BLUE-COLLAR & INFORMAL)

> Original source prompt number: 105. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

THE PROMPT
text
Prompt 104 (Job Hub) is complete.
NOW BUILD: Inclusive Employment (Blue-Collar & Informal).
GOES IN: /kernel/inclusive-employment
PURPOSE: Serve users without formal education, without CVs, without smartphones. Mjengo, cleaning, security,
domestic, delivery, trades. Simple, SMS-first, local language, location-aware.
DELIVERABLES:
1. SIMPLE REGISTRATION
For blue-collar workers:
• Name
• Phone (required)
• Location (from GPS or select)
• Job types wanted (icons, not text)
• Availability
• Expected pay (daily/weekly/monthly)
• Languages spoken
• ID (optional, for verification)
No email required. No CV required.
2. JOB TYPE PICKER (Icons)
nn Construction
• Mason
• Bricklayer
• Carpenter
• Welder
• Steel fixer
• Painter
• Tiler
• Plumber
• Electrician
n Domestic
• House help
• Nanny

• Cleaner
• Cook
• Gardener
• Laundry
nn Security
• Guard
• CCTV operator
• Bouncer
n Transport
• Driver
• Delivery rider
• Boda boda
• Taxi
• Truck
n Agriculture
• Farm worker
• Picker
• Herder
• Dairy
nn Food
• Cook
• Waiter
• Chef
• Dishwasher
n Retail
• Shop assistant
• Cashier
• Stocker
n Cleaning
• Office cleaner
• Street cleaner
• Industrial cleaner
n Hospitality
• Housekeeper
• Porter
• Bellboy

n Beauty
• Salon assistant
• Barber
• Nail tech
n Manufacturing
• Factory worker
• Machine operator
• Assembler
n Logistics
• Loader
• Packer
• Warehouse
n Gig
• Uber
• Bolt
• Delivery
• Task-based
3. SMS-FIRST DESIGN
Since blue-collar workers may not have smartphones:
• SMS is primary channel
• Short codes for actions
• Text-based menus
• USSD support
• Voice call support (IVR)
• Local language
4. NOTIFICATION
• SMS: "20 construction jobs match you today. Reply 1 to see."
• Voice call: for urgent jobs
• In-app: if smartphone
• WhatsApp: if available
5. SIMPLE JOB CARD
• Job title (large)
• Location (with landmark)
• Pay (daily rate prominent)

• Employer name
• Distance
• [Call] button (for feature phones)
• [Message] button
• [View] button (for smartphones)
6. LOCATION-AWARE
• Jobs sorted by distance
• "Near Kibera" or "Near Safaricom"
• Map (for smartphones)
• Directions
7. PAYMENT
• M-Pesa as default
• Daily wages (after each day)
• Instant payment
• Escrow for verified employers
• No monthly cycles
• Cash option (with recording)
8. VERIFICATION
• Employer verification (to prevent fraud)
• Worker ID (optional, for high-trust jobs)
• Ratings (both ways)
• Dispute resolution
• Payment protection
9. SAFETY
• No unsafe jobs
• Emergency contact per job
• Report mechanism
• Block suspicious employers
• Panic button (in-app)
10. TRAINING & UPSKILLING
• Free courses (via Education category)
• Certifications (via Professional Profile)
• Skill upgrades

• Career path
11. ADMIN UI
• Job postings (blue-collar focused)
• Worker database
• Employer verification
• Dispute resolution
• Analytics
12. TESTS
• Unit: SMS flow
• Unit: USSD flow
• Integration: job posted → SMS sent
• Integration: payment → M-Pesa
• E2E: worker registers → gets job → paid
CONFIRMATION:
Report files, SMS flow, USSD flow, tests, KPIs, screenshots.
EXPECTED LAYOUT
Phone — Simple Registration (Icons):
text
← Register
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Name: [John Doe]
Phone: [+254...]
Location: [n Use my location]
What jobs do you want?
(Select all that apply)
[nn Construction] [n Domestic]
[nn Security] [n Transport]
[n Agriculture] [nn Food]
[n Retail] [n Cleaning]
[n Hospitality] [n Beauty]
[n Manufacturing] [n Logistics]
[n Gig]
Availability:

[Full-time] [Part-time] [Days]
[Weekends] [Flexible]
Expected pay:
[Daily] [Weekly] [Monthly]
KES [______]
Languages:
[Swahili] [English] [Luo] [Kikuyu]
[Luhya] [Kalenjin] [Kamba]
[Register]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
SMS Flow:
text
Platform → Worker:
"20 construction jobs match
you today near Kibera.
Reply:
1 = See top 3
2 = See all 20
3 = Stop alerts"
Worker → Platform:
"1"
Platform → Worker:
"Top 3 construction jobs:
1. Mason, Kibera, KES 1500/day
2. Bricklayer, Karen, KES 1800/day
3. Helper, Westlands, KES 1000/day
Reply 1/2/3 for details.
Reply 4 for more."
Worker → Platform:
"1"
Platform → Worker:
"Mason
Kibera, near Olympic

KES 1,500/day
Employer: John M.
Starts: Tomorrow 7am
Duration: 5 days
Call: 0712-345-678
Reply YES to apply."
Phone — Blue-Collar Job Detail:
text
← Mason Job
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Simple, icon-heavy layout]
MASON
Kibera, near Olympic
KES 1,500/day
Employer: John M. 3
Duration: 5 days
Start: Tomorrow 7am
Requirements:
• 3+ years experience
• Own tools
You match: 95%
[Call Employer]
[Message]
[Apply]
[Save]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Payment via M-Pesa on completion
ID verified: 3
Employer verified: 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnn
KPIs
Blue-collar registration: ≥ 40% of job seekers
SMS flow completion: ≥ 60%

USSD flow completion: ≥ 50%
Job application rate: ≥ 15%
Hire rate: ≥ 10%
Payment completion: ≥ 95%
Dispute rate: ≤ 2%
Worker satisfaction: ≥ 4.0/5


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

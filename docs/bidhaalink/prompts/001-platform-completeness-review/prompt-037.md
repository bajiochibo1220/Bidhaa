# Supplemental prompt 037 — THE PLAIN LANGUAGE & INCLUSIVE TEXT ENGINE

> Original source prompt number: 137. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

text
Build the Plain Language & Inclusive Text Engine.
GOES IN: /kernel/plain-language
PURPOSE: Ensure absolutely no jargon exists on the platform. Everything must be understandable by a Grade 1
dropout and a PhD holder alike. No one gets excluded.
DELIVERABLES:
1. THE UNIVERSAL GLOSSARY (Database)
Create a dictionary table:

• JargonTerm: id, complexWord (e.g., "Remuneration", "Hypertension", "Collateral", "Curriculum"), simpleWord (e.g.,
"Pay", "High blood pressure", "Something the bank takes if you don't pay", "What you will learn"), category
(financial/medical/education/general)
• Seed the database with 500+ common complex words and their simple translations.
2. THE AI JARGON TRANSLATOR (For User Content)
When a business, employer, or professional creates a post, job description, or course:
• AI scans the text.
• If it detects complex jargon (based on the Glossary or LLM understanding), it automatically appends a "Simplified
Version" to the post.
• Example:
• Original: "We seek a highly motivated individual to undertake comprehensive administrative duties."
• AI Appends: "Simple English: We need someone to help with office work."
• User has a toggle to turn this "Simplify" feature ON/OFF when posting.
3. THE UI COPY STANDARD (For Developers)
• Replace all system words with simple alternatives.
• "Authenticate" -> "Log in"
• "Submit" -> "Send"
• "Transaction Failed" -> "Payment did not go through. Try again."
• "Insufficient Funds" -> "You do not have enough money."
• "Invalid Credentials" -> "Wrong password or email."
• Every error message must explain what went wrong AND what to do next, in one short sentence.
4. READ ALOUD (Audio Translation)
• Every post, job description, profile, and article gets a "n Read Aloud" button.
• Uses Web Speech API (or an external TTS service).
• Supports English and local languages (Swahili, etc.).
• Especially important for blue-collar users and those with low literacy.
5. AI CHATBOT GUARDRAILS
• Update the AI Chatbot (from Prompt 13) with strict rules:
• Never use words that require a dictionary.
• Explain medical terms using analogies (e.g., "Your lungs are like balloons").
• Explain financial terms like you are talking to a farmer (e.g., "Interest is the fee the bank charges for borrowing their
money").
• If a user asks a PhD-level question, answer simply, then offer: "Do you want the detailed technical answer?"
6. VISUAL EXPLANATIONS

• Attach icons to complex terms.
• E.g., In FinTech, next to "Compound Interest," put a n icon. Tapping it opens a simple, visual explanation with a
chart.
7. TESTS
• Unit: Glossary translation works.
• Integration: AI Jargon Translator appends simple text to posts.
• Integration: Read Aloud button works on all devices.
• E2E: A user reads a complex job post and sees the simplified version.
CONFIRMATION:
Report files, glossary seeded, tests, KPIs, screenshots.
EXPECTED LAYOUT
Phone — Feed Post with AI Simplification:
text
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n n Kenyatta National Hospitaln
n n MEDICAL n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n We are seeking a Board- n
n Certified Cardiologist to n
n perform invasive procedures n
n and manage acute myocardial n
n infarctions. n
n n
n n Simple English: n
n We need a heart doctor to n
n do heart surgery and treat n
n heart attacks. n
n n
n [n Read Aloud] n
n n
n [n Apply] [n Talk] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n ¤n 234 n 18 n 45 n 12 n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Phone — Simplified Error Message:
text

nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
n nn Oops! n
n n
n You do not have enough n
n money in your account to n
n pay for this job applicationn
n n
n [Top up my account] n
n [Cancel] n
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
(Instead of: "Error 402: Insufficient Funds")
PART 2 — WHY THIS MAKES YOU UNSTOPPABLE
Trust: When a bank uses complex words, people feel tricked. When your platform explains "This loan will cost you
KES 500 extra every month," people trust you.
Inclusion: A 50-year-old farmer in Kisumu can use the same platform as a 25-year-old software engineer in Nairobi.
They both understand what is happening.
The "Aha!" Moment: When a Grade 1 dropout clicks the "n Read Aloud" button and hears a job description in Swahili,
they realize this platform was built for them. They will never leave.
SEO & Accessibility: Google loves plain language. Screen readers love plain language. Your platform becomes the
most accessible app in Africa.
WHAT'S NEXT
We have now built the core engine, the social feed, the monetization (Time Bank), the job matching, and the plain
language engine.
Your platform is now hyper-inclusive, monetizable, and fully functional.
Say "NEXT" and I will produce the final batch of prompts (Enterprise, Analytics, Legal, Launch) to completely finalize
the system.
The platfor will have the admins, super admin (who is me to oversee the full platform), the managers (think of the
database manger, AI teams, Software developemnt teams, the data analystics teams, machine leaenimg engineering
teams, the data engineering teams, the data science teams, the procurement teams, the advertisemnt teams, the
sales teams, the quality assurance teams, the editores teams, the Unite testimg teams, the devlopemnet teams,
Cyber scurity engineer teams, the verifications teams (licences for bsuiness, IDs for individuals, etc), etc think deep
and thinknof tge full roles, all these people will be working togetgr to ensure that the platform works smoothly
Analyze the User's Request:
The user wants to define the internal administrative structure of the platform itself (not the businesses on the
platform).
Specifically, they want the Super Admin (the user themselves) at the top.

Below them, they need various departments/teams: Database Management, AI Teams, Software Development, Data
Analytics, Machine Learning Engineering, Data Engineering, Data Science, Procurement, Advertisement, Sales,
Quality Assurance, Editors, Unit Testing, DevOps, Cybersecurity Engineering, Verification Teams, etc.
The goal is to outline all these roles and how they work together to run the platform smoothly.
The user asked me to "think deep and think of the full roles".
Determine the Output Format:
Deep analysis of the Platform Admin Hierarchy.
A breakdown of each team, their sub-roles, and responsibilities.
Full Claude Code Prompts to build this specific admin dashboard (Platform Internal Management) with the required
access levels and tools.
Deconstruct the Internal Teams (Platform Level):
Executive Level: Super Admin (Owner/CEO), CTO, COO, CPO, CFO, CISO, CMO.
Engineering & Tech:
Software Development (Frontend, Backend, Mobile).
DevOps / Infrastructure.
QA / Unit Testing / Automation.
Database Administration (DBAs).
Cybersecurity Engineers / SOC (Security Operations Center).
Data & AI:
Data Science (Predictive models, insights).
Machine Learning Engineering (MLE - deploying models).
Data Engineering (Pipelines, ETL, Warehousing).
Data Analytics (BI, Dashboards, KPIs).
Operations & Trust:
Verification Team (KYB - Know Your Business, KYC - Know Your Customer).
Trust & Safety (Moderation, Jargon translation).
Customer Support / Helpdesk.

Growth & Content:
Sales Team (B2B, Onboarding).
Advertisement Team (Ad sales, campaign management).
Editors / Content Team (Plain language, translations).
Procurement (Vendors, tools).
Admin Hierarchy: Super Admin -> Department Managers -> Team Leads -> Individual Contributors.
Design the Database Schema & Permissions:
PlatformAdmin: id, userId, departmentId, roleId, status.
Department: id, name, description.
Role: id, departmentId, name, permissions (JSON).
ActionLog: id, adminId, action, timestamp (immutable).
Access Controls: Super Admin sees all. Department Manager sees their team. Support sees tickets.
Draft the Prompts:
Prompt 138: Platform Admin Hierarchy & RBAC (Role-Based Access Control).
Prompt 139: The Super Admin Dashboard (for the user to oversee everything).
Prompt 140: Department Dashboards (Database, AI, Dev, Security, etc.).
Refine the Output:
Make sure the user knows they are the Super Admin.
Explain how this infrastructure ensures the platform runs smoothly.
Keep the prompts actionable.
This is the Nervous System of your platform. You are not just building an app; you are building a Tech Company.
As the Super Admin (Founder/CEO), you cannot look at every single code deployment, verify every business license,
or check every database query. You need a Platform Admin Hierarchy (Internal Staff) that sits above the users and
businesses, organized into specialized departments.
Here is the deep analysis of the internal platform teams, followed by the exact prompts to build their dashboards.
PART 1 — THE PLATFORM INTERNAL HIERARCHY (Who runs the app?)
Think of this as the "Admin side of the Admin side." These are your employees.

Level 1: The Super Admin (You)
Role: The absolute owner.
Power: God-mode. Can see everything, override everything, shut down the platform, and access all financial and
audit logs.
Level 2: The C-Suite / Managers (Department Heads)
CTO (Chief Technology Officer): Oversees Development, QA, DevOps, DBAs.
CISO (Chief Information Security Officer): Oversees Cyber Security, Pen-testing, Compliance.
CDO (Chief Data Officer): Oversees AI, Data Science, ML, Data Engineering.
COO (Chief Operating Officer): Oversees Support, Verification, Trust & Safety, Jargon Editors.
CRO (Chief Revenue Officer): Oversees Sales, Advertisements, Procurement.
Level 3: The Engineering & Tech Teams
Software Development Teams: Frontend, Backend, Mobile.
Quality Assurance (QA) & Unit Testing Teams: Write automated tests, manual bug hunting.
Database Administrators (DBAs): Manage PostgreSQL, backups, performance, migrations.
DevOps / Infrastructure: Manage servers, CI/CD pipelines, uptime.
Cyber Security Engineers: Monitor threats, block hackers, conduct internal pentests.
Level 4: The Data & AI Teams
Data Science Teams: Analyze user behavior, predict churn, build job-matching algorithms.
Machine Learning Engineers (MLE): Deploy AI models into production, optimize API costs.
Data Engineering Teams: Build ETL pipelines, move data from production to the Data Warehouse.
Data Analytics Teams: Build dashboards for management, track KPIs.
Level 5: Operations, Trust & Content
Verification Teams: Manually review business licenses, ID cards, and certifications to grant the "Verified" badge.
Trust & Safety (Moderation) Teams: Remove spam, block scammers, handle abuse reports.
Editors / Plain Language Team: Review AI translations, ensure no jargon, write the "Simple English" guides.
Customer Support: Tier 1 (helping users), Tier 2 (technical issues), Tier 3 (engineering escalation).
Procurement: Buy hardware, software licenses, office supplies.
Sales & Advertising Teams: Sell ad space, onboard large enterprises, manage the Time-Bank revenue.

THE FULL PROMPTS


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

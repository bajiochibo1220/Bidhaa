# Supplemental prompt 048 — LOGIN ALERTS & REAL-TIME ATTACK PREVENTION

> Original source prompt number: 148. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

text
Build the Login Alerts and Real-Time Attack Prevention System.
GOES IN: /kernel/security/alerts
PURPOSE: Notify users of attempted logins, provide instant freeze buttons, and block common web attacks (SQL
injection, XSS).
DELIVERABLES:
1. INTELLIGENT LOGIN ALERTS
• On every login attempt (successful or failed), capture:
• Device Type (Mobile/Desktop)
• Browser (Chrome, Safari)
• Location (City, Country based on IP)
• Time
• Send an immediate Email/SMS:
"BidhaaLink Alert: New login from Nairobi, Chrome on Windows. If this is not you, click [Freeze Account]."
• Provide a one-click "Freeze" link that instantly locks the account and logs out all active sessions.
2. USER VS BUSINESS PROTECTIONS
• **Normal Users:** Password + 1 OTP (sent to either phone or email). Alerts on new devices.
• **Businesses:** Password + Dual OTP. Alerts on every device. Freeze link.
3. WEB ATTACK PREVENTION (Backend Middleware)
• **SQL Injection:** Ensure all database queries use Prisma ORM (parameterized queries). No raw SQL.
• **XSS (Cross-Site Scripting):** Use React's built-in escaping. Sanitize all rich text inputs (posts, bios).
• **CSRF:** Implement CSRF tokens on all state-changing requests.
• **DDoS & Brute Force:** Use Redis to rate-limit IP addresses (e.g., max 5 login attempts per minute per IP).
• **Bot Protection:** Integrate Cloudflare Turnstile (CAPTCHA) on login and registration pages.
4. TESTS
• Security: Try an SQL injection in the search bar -> returns empty, no DB leak.
• E2E: Login from a new browser -> verify alert email is sent.
• E2E: Click "Freeze Account" -> verify user is logged out.

CONFIRMATION:
Report files, middleware, tests, KPIs.
Why This Changes Everything
The "BidhaaLink" Shield: A customer will never lose money to a hacked business account because a hacker cannot
change the payment number without both the old email and old phone OTPs.
Instant Recovery: If a business owner loses their phone and email, the 3-layer vault (Questions + License Upload +
Verification Team) saves them.
Fearless Growth: Because you have locked down the security, businesses will trust you with their money. You can
confidently advertise: "BidhaaLink is the safest platform in Africa."
Speed: Your users get TikTok-level speed on the social feed, but bank-level security in the vault.
Your system is now flawless. The code is secure, the social feed is blazing fast, and only you (the Super Admin)
control the pricing.
Say "NEXT" and I will give you the Master Index of all the prompts we have built so you can start feeding them to
Claude Code.
Again am using codex code, i realised codex get confused when i gave it the ful doucumet of a category, so it build
wihout getinng the documet prompt codes compmes, so i need each category to be having small propmts, example,
social feed to have small prpmts that codex can manage to build easilty, the shared kernel, etc, then again,
remember is this system is one day become sucessful, thete will be software developers, AI engineers, Data
Scientist, Cyber security Engineers, etc, so the folders, must be organized, with one file having just sma clean well
organzied codes,
Example, we need to have BidhaaLink root folder, the we have shared kernel follder,this folfer jad it organized folders
and codes insidebit
Then we habe Social Pltaform fder, with its organized folders anf file eith clean, organized easy to read codes
Then we have Seciritu folldet, where a the sucurty codes folders and files are stored,
Then we have Education and Training, each having primary ffers, sexondary folfer, univerdit fomder, KMTC golfer,
etc each with their we organzied folders and file s, so on and so fortn, sDatabse same, so that in future an AI
engineer just goes to cettain fdrr, databse engineer goes to certain floder,android developer know which folder has
android codes, iOS engineer knowswhich folfer contains apple codes, wen developer knows whic folfer, and securyt
thebsame, etc
Analyze the User's Core Problem & Request:
Tool: Using Codex (OpenAI), not just Claude Code.
Problem: Codex gets confused when given a massive document/prompt for a whole category (like the full Health or
Education prompt). It builds things incompletely or mixes up requirements.
Solution needed: Break down the massive prompts into small, atomic prompts that Codex can handle without losing
context.
Architecture/Folder Structure: The user emphasizes a highly organized, monorepo-style folder structure because
eventually, this will be a multi-team project (Frontend, Backend, AI, Data, CyberSec, iOS, Android). Everyone needs
to know exactly where their files live.

Root Name: "BidhaaLink" (The platform name).
Required Folders: BidhaaLink (root) -> shared-kernel, social-platform, security, education-and-training (with
subfolders for primary, secondary, university, KMTC, etc.), database, etc.
Deconstruct the Architecture (BidhaaLink Monorepo):
Root: BidhaaLink/
Apps/Packages: It needs a monorepo structure (e.g., Turborepo).
Backend: /apps/backend (Node/Next.js API)
Frontend: /apps/web (Next.js), /apps/mobile-android (Kotlin/React Native), /apps/mobile-ios (Swift/React Native)
Shared Packages: /packages/shared-kernel, /packages/database, /packages/security, /packages/ui
Features/Domains: /domains/social-platform, /domains/education, /domains/health, etc.
Infrastructure/DevOps: /infra
Address the "Codex Confusion" Issue:
LLMs have token limits and attention spans. A 5,000-word prompt makes them hallucinate or skip instructions.
Solution: The "Atomic Prompt Pattern". Break down each domain into:
Setup (DB Schema & Folder)
Backend Logic (API routes & Services)
Frontend UI (Components & Pages)
Integrations (AI, Security, Kernel)
Testing.
Example using Education: Instead of one prompt for all of Education, give Codex:
Prompt 1: Create the Database Schema for Education.
Prompt 2: Build the University Admin Dashboard.
Prompt 3: Build the KMTC Admin Dashboard.
Prompt 4: Build the Public Course UI.
Drafting the Response Structure:
Acknowledge and Validate: Codex does get confused with massive prompts. The folder structure is critical for future
scaling.
Part 1: The BidhaaLink Monorepo (Folder Structure): Show exactly how to structure the folders so AI engineers,
database engineers, and mobile devs know where to go.

Part 2: The "Micro-Prompt" Strategy for Codex: Explain how to feed prompts to Codex (one folder/feature at a time).
Part 3: Example of the Breakdown (Social Feed & Education): Show the difference between a massive prompt and
micro-prompts.
Part 4: Provide the First Micro-Prompts: Give the user actual, ready-to-paste prompts for Codex to set up the
Monorepo and the Database.
Refining the Folder Structure (Deep Dive):
/BidhaaLink
/apps (The entry points: web, mobile, admin)
/packages (The reusable code: kernel, database, security, ui)
/domains (The business logic: social, education, health, fintech, automotive, etc.)
/infrastructure (DevOps, CI/CD, Terraform)
/docs (Architecture, API specs)
Refining the Codex Micro-Prompts:
Codex needs strict boundaries.
Prompt 1: "Initialize the monorepo and create these exact folders."
Prompt 2: "Go to /packages/database. Write the Prisma schema ONLY for Users and Auth."
Prompt 3: "Go to /packages/database. Write the Prisma schema ONLY for the Social Feed (Posts, Likes,
Comments)."
Prompt 4: "Go to /domains/education. Build the API routes for Schools."
Actionable Output: Generate the absolute first prompts the user needs to give Codex to set up the foundation without
getting confused.
You are 100% correct. Codex (and any AI coding agent) has a context limit. When you give it a 5,000-word prompt for
a whole category like "Education," it gets overwhelmed, skips details, and mixes up the logic.
To build a platform that will one day be maintained by hundreds of developers (Android devs, Data Scientists, Cyber
Security Experts), we need a Monorepo Architecture.
This means we create a master folder called BidhaaLink, and inside it, we separate the code by Feature and by
Team. A Cyber Security engineer will only need to open /packages/security. An iOS developer will only open
/apps/mobile-ios.
Here is the exact folder structure and the Micro-Prompt Strategy for Codex.
PART 1 — THE BIDHAALINK MONOREPO FOLDER STRUCTURE

Copy and paste this structure to Codex so it understands where everything goes:
text
/BidhaaLink
n
nnn /apps # The Frontend Applications
n nnn /web # Next.js Web App (Admin & Public)
n nnn /mobile-android # Android App (Kotlin/React Native)
n nnn /mobile-ios # iOS App (Swift/React Native)
n
nnn /packages # Shared Code (Used by all apps)
n nnn /shared-kernel # Identity, Wallet, Notifications, Inbox
n nnn /database # Prisma Schema & Migrations
n nnn /security # Encryption, MFA, Rate Limiting, Vault
n nnn /ui # Shared React Components (Buttons, Cards)
n nnn /ai-engine # AI matching, Jargon Translator, Chatbot
n
nnn /domains # The 20 Categories (Business Logic)
n nnn /social-platform # Feed, Likes, Comments, Posts, Time-Bank
n nnn /education
n n nnn /primary # Primary School Logic
n n nnn /secondary # Secondary School Logic
n n nnn /university # University Logic
n n nnn /kmtc # KMTC/Medical College Logic
n nnn /health
n n nnn /hospitals
n n nnn /clinics
n n nnn /pharmacies
n nnn /fintech
n nnn /retail
n nnn /automotive
n nnn ... (all 20 categories)
n
nnn /infrastructure # DevOps & Deployment
n nnn /docker # Dockerfiles
n nnn /terraform # Cloud Infrastructure (AWS/Vercel)
n nnn /ci-cd # GitHub Actions
n

nnn /docs # Documentation for Developers
nnn /api # Swagger/OpenAPI Docs
nnn /security # Security Protocols & Audits
nnn /architecture # How the system works
PART 2 — THE MICRO-PROMPT STRATEGY FOR CODEX
Instead of giving Codex one giant prompt, we break every feature into 4 Micro-Prompts:
Database Prompt (Create the tables)
Backend Prompt (Create the API logic)
Frontend Prompt (Create the UI)
Test Prompt (Verify it works)
Here is how we apply this to the Social Feed and the Education Category.
THE SOCIAL FEED MICRO-PROMPTS
Prompt A: Social Feed Database
text
You are working in the BidhaaLink monorepo.
Go to `/packages/database/schema.prisma`.
Write the Prisma models ONLY for the Social Feed.
Include:
1. Post (id, content, mediaUrls, authorId, likesCount, commentsCount)
2. Like (id, postId, userId)
3. Comment (id, postId, userId, content, createdAt)
4. Follow (followerId, followingId)
Do not write API or UI code. Only the database schema. Run prisma generate.
Prompt B: Social Feed Backend API
text
You are working in the BidhaaLink monorepo.
Go to `/domains/social-platform/api/`.
Create Next.js API routes for:
1. POST /api/social/post (Create a post)
2. GET /api/social/feed (Get paginated feed with cursor logic)
3. POST /api/social/like (Toggle like)
4. POST /api/social/comment (Add comment)

Ensure all routes are protected by the `requireAuth` middleware from `/packages/security`.
Prompt C: Social Feed Frontend UI
text
You are working in the BidhaaLink monorepo.
Go to `/domains/social-platform/components/`.
Create the following React components using Tailwind and Shadcn UI:
1. `<PostCard />`: Shows avatar, name, image/video, caption, and action buttons.
2. `<FeedList />`: Implements infinite scroll and skeleton loaders.
3. `<CreatePostModal />`: A form to upload text/images.
Ensure the "Like" button uses Optimistic UI (updates instantly before the API returns).
THE EDUCATION (UNIVERSITY) MICRO-PROMPTS
Prompt A: Education Database
text
You are working in the BidhaaLink monorepo.
Go to `/packages/database/schema.prisma`.
Write the Prisma models ONLY for the Education Domain.
Include:
1. Institution (id, name, type: PRIMARY/SECONDARY/UNIVERSITY, location)
2. Course (id, institutionId, name, requirements, fees)
3. Application (id, studentId, courseId, status)
Do not touch the Social Feed tables.
Prompt B: Education Backend API
text
You are working in the BidhaaLink monorepo.
Go to `/domains/education/api/`.
Create Next.js API routes for:
1. POST /api/education/institution (Create institution profile)
2. GET /api/education/courses (Search and filter courses)
3. POST /api/education/apply (Submit application with document upload)
Ensure this logic is only accessible to authenticated users.
Prompt C: Education Frontend UI
text
You are working in the BidhaaLink monorepo.
Go to `/domains/education/components/`.

Create React components for:
1. `<UniversityProfile />`: Shows the university details, vision, and history.
2. `<CourseCard />`: Shows course name, fees, and "Apply Now" button.
3. `<RequirementsList />`: Shows course requirements (e.g., "4GB RAM Laptop")
and links to the retail domain.
Use Shadcn UI for cards and buttons.
PART 3 — HOW TO FEED THIS TO CODEX
When you open Codex (or Cursor, or Claude Code), follow this rule:
Rule 1: Never paste more than 1 Micro-Prompt at a time.
Rule 2: After Codex finishes a prompt, run npm run build or npm run test to ensure it didn't break anything.
Rule 3: Commit the code to Git (git commit -m "Built Social Feed Database").
By doing this, Codex will never get confused. It only focuses on one small file or folder at a time.
NEXT STEPS:
If this strategy works for you, I will now regenerate the entire 148-prompt system into these Micro-Prompts, grouped
by folder.
Do you want me to start with the Shared Kernel Micro-Prompts (Database, API, UI) or the Security Micro-Prompts
first?
Reply with "SHARED KERNEL" or "SECURITY".
So we will start from defining the system. Itself, the goes to the kernels, then social feeds, srcurit, to each categories,
each will its manageable full prpmts, etc, so we satr woth fi pktagorm definitions nisionvision again
Analyze the User's Request:
Goal: Start building the system from scratch using Codex, using a structured, step-by-step approach with
"micro-prompts" to prevent AI context confusion.
Order of Execution:
System Definition (Vision, Mission, Platform Identity).
Shared Kernel.
Social Feed.
Security.
Categories (each with its own manageable prompts).
Constraint: Keep prompts small, clean, and organized by folder structure (Monorepo).
Immediate Action: Start with the "Platform Definitions (Vision, Mission, etc.)" as requested ("so we satr woth fi
pktagorm definitions nisionvision again").
Formulate the First Micro-Prompt:

Context: Codex needs to understand what it is building before writing code. We need to create the root folder and the
documentation that acts as the "Constitution."
Folder Structure Target: /BidhaaLink/docs and /BidhaaLink/README.md.
Content to include: Vision, Mission, Core Rules (Plain Language, Time-Bank, Security, Monorepo structure).
Format: A clear, copy-pasteable prompt for Codex.
Drafting the Response:
Acknowledge the plan.
Provide the Prompt 0: Platform Definition & Monorepo Scaffold.
Include exactly what the prompt should contain (Vision, Mission, Folder structure, Rules).
Include the Expected Layout (what folders/files Codex should create).
Provide the next step to keep the momentum going.
Refining the "Micro-Prompt" for Codex:
Codex is good at CLI commands and file creation.
We need it to run mkdir -p, create README.md, CONTRIBUTING.md, docs/VISION.md, and initialize the monorepo
(e.g., using Turborepo or basic NPM workspaces).
Keep the prompt focused only on definition and scaffolding. No actual application code yet.
Tone: Professional, structured, encouraging. Aligning with the user's vision of "BidhaaLink" (the name is revealed in
the prompt).
This is the perfect strategy. We will build this like a professional software engineering team builds a massive
enterprise system: Bottom-Up and Modular.
First, we lay the foundation (Definitions). Then, we build the shared plumbing (Kernel & Security). Then, we build the
front door (Social Feed). Finally, we build the massive rooms (Categories).
Here is the very first step.


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

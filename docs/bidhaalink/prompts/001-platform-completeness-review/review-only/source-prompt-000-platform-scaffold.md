# Review-only legacy source prompt — Platform definition and monorepo scaffold

> Original source prompt number: 0. **Do not execute as-is.** It duplicates and conflicts with the current 001/002 sequence and asks an agent to create or overwrite the master definition. Reconcile any unique requirements into an approved decision or a new bounded prompt first.

THE PROMPT
text
You are the Lead Software Architect for a new, massive platform called "BidhaaLink".
Before writing any application code, we must establish the Monorepo structure and the core philosophy document
that every future AI agent and human developer will read.

GOALS:
1. Initialize a Monorepo structure (using Turborepo or standard NPM
workspaces).
2. Create the foundation folders.
3. Write the core definition documents.
INSTRUCTIONS FOR CODEX:
Run the terminal commands to create the folder structure, and generate the markdown files with the exact text
provided below.
--- FOLDER STRUCTURE ---
Create the following empty directories:
• /apps (web, mobile-android, mobile-ios)
• /packages (shared-kernel, database, security, ui, ai-engine)
• /domains (social-platform, education, health, fintech, retail, automotive)
• /infrastructure (docker, ci-cd)
• /docs (architecture, api, security)
--- DOCUMENT 1: /docs/VISION.md ---
(Write exactly this text):
# BidhaaLink Vision & Mission
## The Vision
To be the single, unified, trusted platform where any person—regardless of education, income, or location—can
discover, compare, save, connect, and transact with every institution, business, and provider.
## The Mission
• **For Users:** One account. One feed. One search. Find anything. Buy anything. Book anything.
• **For Businesses:** Give every business—from a one-person shop to a national bank—equal visibility, real-world
utility, and enterprise-grade tools.
• **For Society:** End fragmentation. Provide extreme accessibility (Plain Language, SMS-first). We do not exclude
anyone due to jargon or lack of smartphone access.
## The Core Rules
1. **Plain Language Rule:** Absolutely NO jargon. A Grade 1 dropout must
understand a PhD's post. AI translates complex text to Simple English.
2. **The Time-Bank Economy:** Users and businesses do not pay heavy monthly
LinkedIn-style subscriptions. They buy "Visibility Time" (Hourly, Daily, Monthly,
Yearly). The poor can afford it.
3. **Free Social Feed:** Scrolling the feed, entertainment, and basic posting is
100% FREE. We build the network effect first.

4. **Zero-Trust Security:** Business payment details can NEVER be changed
without dual-OTP (Email + Phone) and password re-entry.
5. **The Bridge, Not the Prison:** We do not replace a hospital's internal software
or a bank's core system. We are the front door (Handoffs) to route users to them.
--- DOCUMENT 2: /README.md ---
(Write exactly this text):
# BidhaaLink Monorepo
Welcome to the BidhaaLink codebase.
## Architecture Overview
This is a monorepo managed for maximum separation of concerns.
• `/apps`: The frontends (Next.js Web, Kotlin Android, Swift iOS).
• `/packages`: The shared core (Security, Database, Kernel, UI).
• `/domains`: The 20 distinct business categories (Education, Health, Social, etc).
• `/infrastructure`: DevOps and deployment.
• `/docs`: The bible for all developers.
## Developer Rules
1. **Never mix domains.** Health code goes in `/domains/health`. Do not put it in
Social.
2. **Never bypass security.** All API routes must use the `/packages/security`
middleware.
3. **No hardcoded text.** All text must be translatable and must pass through the
Plain Language AI engine.
## Setup
1. Run `npm install`
2. Run `npm run dev`
EXPECTED LAYOUT
Codex should output the terminal commands it ran and confirm that the folders and the two markdown files
(VISION.md and README.md) were created successfully.
EXPECTED FUNCTIONALITY
A monorepo is initialized.
You can open the folder /docs/VISION.md and see the exact text.
The structure is ready for the Kernel packages.
Why This Step Matters

If Codex knows the Vision and the Monorepo Structure from Step 0, it will never get confused later. When you ask it
to build the Social Feed, it won't try to put the code in the root folder. It will go exactly to /domains/social-platform
because we told it the rules upfront.
Paste Prompt 0 into Codex.
Once Codex confirms it has created the folders and documents, reply with "NEXT" and I will give you the first Shared
Kernel Micro-Prompt (Database & Identity setup).
No, we first have to define and dscribe the full system so we give codex to understand what we are building
Analyze the User's Request:
The user is correcting my previous approach.
They want to first define and describe the full system comprehensively, so that Codex understands the grand vision
before any folder structures or micro-prompts are given.
This is a "System Definition / Master Brief" step, similar to what we did before, but it needs to be formatted as a
comprehensive prompt/document that will act as the ultimate context guide for Codex.
Determine the Goal:
Create the Master System Definition Document (Prompt 0).
This prompt must comprehensively describe:
What BidhaaLink is (Vision, Mission, Goals).
The 20 Categories.
The Social Feed.
The Kernel &
No, we first have to define and dscribe the full system so we give codex to understand what we are building, the
decription must cover everything including the mision, veiosn, users, security,, the folde and filws organizations, ects,
deep descritptions indluidng evrrything abkut tge system,
Analyze the User's Request:
Rejection: The user rejected the previous prompt which jumped straight into folder creation and scaffolding.
Requirement: "we first have to define and describe the full system so we give codex to understand what we are
building"
Content needed: The description must cover everything including mission, vision, users, security, folder and file
organization, deep descriptions including everything about the system.
Purpose: To give Codex a single, comprehensive "Master Document" (like SYSTEM_DEFINITION.md) so it never
loses context, understands the rules, knows the architecture, and builds correctly.
Formulate the Master Document (The "System Bible"):

This needs to be a single, massive prompt (or a file to be created) that encapsulates all the design decisions we've
made.
Sections to cover:
Introduction: Name, Vision, Mission.
Core Philosophy: Inclusivity (Plain Language), Time-Bank Economy, Free Social Feed.
The Monorepo Architecture: Apps, Packages, Domains, Infrastructure, Docs. Explain why (separation of concerns for
future teams).
The Shared Kernel: Identity, Wallet, Inbox, Notifications, Search, Location, Media, AI, Matching, Anchor, Quote,
Category Registry.
The Social Platform: Feed, Cards, UI (TikTok/Facebook style), Optimistic UI, Pre-fetching.
Security (Zero-Trust): MFA, Vault (dual-OTP for business changes), Threat detection, Jargon translation.
The 20 Domains (Categories): Health, Education, Agriculture, Real Estate, Hospitality, Travel, Events, FinTech,
Automotive, Retail (Shared), Service (Shared), etc.
Internal Staff & Admin Roles: Super Admin, CTO, Verification Teams, Support, etc.
Tech Stack: Next.js, Prisma, Postgres, Tailwind, OpenAI, etc.
Structure the Response:
Acknowledge the correction (apologize for jumping the gun).
Provide the Master System Definition Prompt.
Instruct the user to paste this into Codex first, telling Codex to create a file called SYSTEM_DEFINITION.md in the
/docs folder.
Explain that Codex will read this file before every prompt to prevent context loss.
Refine the Content (Drafting the "System Definition"):
Self-Correction during drafting: Make sure the text is extremely clear, structured with headers, and explicit about what
goes where. Use bullet points for the rules.
Focus on the "Why": Codex needs to understand why the Time-Bank exists (to serve the poor), why the Vault exists
(to prevent payment redirection), and why the Monorepo exists (for future developer teams).
Output Generation (The full prompt):
Write the prompt so the user can copy-paste it directly to Codex.
The prompt will ask Codex to create this document in the workspace.

You are absolutely right. I apologize for rushing. If Codex doesn't have the "System Bible" first, it will build a scattered
mess.
Here is the Master System Definition Prompt. This is a single, massive document that you will paste into Codex first.
It tells Codex exactly what BidhaaLink is, how it works, its rules, its architecture, and its folder structure.
Once Codex reads this, it will never get confused again.


## Review-only KPI and stop gate

- **Requirement review:** 100% of potentially unique statements are mapped to an existing current requirement or an explicit open decision.
- **Conflict handling:** all contradictory stack, pricing, identity, security, and numbering instructions are documented; none is silently promoted to approved policy.
- **Implementation:** zero code or configuration changes are made from this legacy prompt itself.
- **Completion:** propose a new bounded prompt only for genuinely unique, approved scope; otherwise record it as superseded and STOP.
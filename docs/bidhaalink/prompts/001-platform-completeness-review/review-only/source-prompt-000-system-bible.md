# Review-only legacy source prompt — System definition “Bible”

> Original source prompt number: 0. **Do not execute as-is.** It duplicates and conflicts with the current 001/002 documents, includes unapproved pricing/security statements, and directs an agent to create a competing source of truth. Reconcile any unique requirements into an approved decision or a new bounded prompt first.

THE PROMPT
text
You are the Lead Software Architect for "BidhaaLink".
Before writing ANY code, you must read, understand, and save the following "System Definition Bible".
Create a file at the root of the project called `SYSTEM_DEFINITION.md` and paste this exact text into it.
From now on, this document is your absolute source of truth. Every time I ask you to build a feature, you must refer
back to this document to ensure it aligns with the vision, the security rules, and the folder structure.
=== BEGIN SYSTEM_DEFINITION.md ===
# BIDHAALINK: THE SYSTEM DEFINITION
## 1. THE VISION & MISSION
**Vision:** To be the single, unified, trusted platform where any person—regardless of education, income, or
location—can discover, compare, connect, and transact with every institution, business, and provider.
**Mission:**
• **For Users:** One account. One feed. One search. Find anything. Buy anything. Book anything.
• **For Businesses:** Give every business equal visibility, real-world utility, and enterprise-grade tools.
• **For Society:** End fragmentation. Provide extreme accessibility.
## 2. THE CORE PHILOSOPHIES (NON-NEGOTIABLE RULES)
1. **The Plain Language Rule:** Absolutely NO jargon. A Grade 1 dropout must
understand a PhD's post. All AI, UI text, and support must use simple English. AI
must auto-translate complex text into simple English.
2. **The Time-Bank Economy:** Users and businesses buy "Visibility Time"
(Hourly, Daily, Monthly, Yearly) at micro-prices (e.g., KES 10/hour). Heavy
LinkedIn-style monthly subscriptions are banned.
3. **The Free Social Feed:** The social feed (TikTok/Facebook style scrolling) is
100% FREE for normal users. We build the network effect first.
4. **Zero-Trust Business Security:** Business payment details, emails, and
phones can NEVER be changed without Password + Dual OTP (Email + Phone
simultaneously).

5. **The Bridge, Not the Prison:** BidhaaLink is an aggregation layer. Large
institutions (Banks, Hospitals) keep their internal systems. BidhaaLink gives
them a public profile and uses **Handoff Links** to route users to their existing
systems.
## 3. THE MONOREPO ARCHITECTURE (FOLDER STRUCTURE)
To support future engineering teams (iOS, Android, Security, Data Science), the codebase is strictly organized:
```text
/BidhaaLink
n
nnn /apps # The Frontend Applications
n nnn /web # Next.js Web App (Admin & Public)
n nnn /mobile-android # Android App (Kotlin/React Native)
n nnn /mobile-ios # iOS App (Swift/React Native)
n
nnn /packages # Shared Code (Used by all apps)
n nnn /shared-kernel # Identity, Wallet, Notifications, Inbox, Time-Bank
n nnn /database # Prisma Schema & Migrations
n nnn /security # Encryption, MFA, Vault, Rate Limiting
n nnn /ui # Shared React Components (Buttons, Cards, Skeletons)
n nnn /ai-engine # Plain Language Translator, Job Matcher, Chatbot
n
nnn /domains # The 20 Categories (Business Logic)
n nnn /social-platform # Feed, Likes, Comments, Posts
n nnn /education # Primary, Secondary, University, KMTC, TVET
n nnn /health # Hospitals, Clinics, Pharmacies, Labs
n nnn /agriculture # Farms, Equipment, Produce
n nnn /real-estate # Properties, Plots, Agents
n nnn /hospitality # Hotels, Airbnbs
n nnn /travel # Safaris, Flights, Visas
n nnn /events # Concerts, Weddings, Conferences
n nnn /fintech # Banks, Loans, Insurance, Betting (Sub-typed)
n nnn /automotive # Dealerships, Transport, Logistics
n nnn /retail (Shared) # Beauty, Clothing, Food, Furniture, Tech
n nnn /service (Shared) # Salons, Restaurants, Contractors, Lawyers
n
nnn /infrastructure # DevOps & Deployment
n nnn /docker

n nnn /ci-cd
n
nnn /docs # Documentation
nnn SYSTEM_DEFINITION.md # (This file)
nnn SECURITY_PROTOCOLS.md
nnn API_SPECS.md
4. THE SHARED KERNEL
Everything relies on this core.
Identity: One account for the whole platform. Registration defines the role (Patient, Student, Business, etc.).
Wallet & Time-Bank: Holds money and visibility time.
Media Engine: CDN-backed images and video (WebP/AVIF), HLS video streaming for smooth playback.
AI Engine: Powers the Jargon Translator, Job Matcher, and 24/7 Chatbot.
Search: Indexes everything (Meilisearch).
5. THE SOCIAL PLATFORM (THE FRONT DOOR)
The first thing a user sees. A mix of TikTok (Video), Facebook (Posts), and LinkedIn (Professional Badges).
Performance: Must use Optimistic UI (instant likes), Skeleton loaders, and Pre-fetching.
The Feed Card: Avatar, Name, Badges (Verified, Top Reviewer), Top 3 Certifications (if professional), Content
(Image/Video), and Commerce Actions (Add to Cart, Book).
Free vs Paid: Scrolling, posting, and chatting are Free. Applying for jobs, boosting a post, or getting verified requires
Time-Bank.
6. CYBER SECURITY & ZERO-TRUST (THE VAULT)
Attacks (like changing a business payout number to steal customer money) must be impossible.
Normal Users: Password + 1 OTP (Email or Phone). Login alerts for new devices.
Businesses: Password + Dual OTP (Same code sent to BOTH Email and Phone).
Critical Changes (Payment/Bank details): Password + Code A (Old Phone) + Code B (Old Email).
Forgot Password (Business): 3 Security Questions + Upload Business License + Manual Verification Team approval.
7. INTERNAL STAFF & PLATFORM ADMINS
The platform is run by internal teams (not just one admin).
Super Admin (Founder): God-mode. Only person who can set subscription prices.

CTO / CISO / CDO: Manage Engineering, Security, and Data.
Support Teams: Tier 1 (General), Tier 2 (Specialists), Tier 3 (Engineering), Tier 4 (Executives handling PR/Legal).
Verification Teams: Manually approve business licenses and IDs.
8. THE 20 DOMAINS (CATEGORIES)
Health: Visibility of hospitals + Handoffs to their internal systems.
Education: Sub-typed (Primary, Secondary, University, TVET).
Agriculture: Farms, weather links, equipment.
Real Estate: Properties, plots, with "Active/Taken" status.
Hospitality: Hotels, bookings, rooms.
Travel: Safaris, visas, packages.
Events: Ticketing, lineups.
FinTech: Sub-typed (Banks, Loans, Insurance). 100% Handoff.
Automotive: Vehicles, parts, tracking.
Retail (Shared Admin): Beauty, Clothing, Food, Furniture, Appliances, Hardware, Technology, Sports. (Products ->
Orders).
Service (Shared Admin): Beauty Salons, Restaurants, Home Improvement, Contractors, Gyms, Professional
Services (Lawyers, etc.), Media. (Services -> Bookings).
9. THE TECH STACK
Frontend: Next.js 14 (App Router), TypeScript, Tailwind CSS, Shadcn UI, TanStack Query, Zustand.
Backend: Next.js API Routes, Prisma ORM, PostgreSQL.
Storage: Cloudflare R2 / AWS S3.
Search: Meilisearch.
Payments: Stripe, M-Pesa API.
AI: OpenAI API.
Mobile (Future): React Native / Kotlin / Swift.
=== END SYSTEM_DEFINITION.md ===
Now, read this document carefully.

Confirm that you have created the file SYSTEM_DEFINITION.md in the /docs folder, and that you fully understand
the mission, rules, and architecture of BidhaaLink.
Reply with: "SYSTEM DEFINED. I am ready to build BidhaaLink."
text
## EXPECTED LAYOUT
Codex will create the file `/docs/SYSTEM_DEFINITION.md`. It will output the confirmation message.
## EXPECTED FUNCTIONALITY
• The system architecture, rules, and philosophies are permanently saved in the codebase.
• Codex is now "programmed" to follow the Monorepo structure, the Plain Language rule, and the Time-Bank model
without you having to repeat it.
---
**Paste this Prompt 0 into Codex.**
Once it replies with "SYSTEM DEFINED. I am ready to build BidhaaLink.", reply with **"NEXT"** and we will start
building the Monorepo Scaffolding and the Database.


## Review-only KPI and stop gate

- **Requirement review:** 100% of potentially unique statements are mapped to an existing current requirement or an explicit open decision.
- **Conflict handling:** all contradictory stack, pricing, identity, security, and numbering instructions are documented; none is silently promoted to approved policy.
- **Implementation:** zero code or configuration changes are made from this legacy prompt itself.
- **Completion:** propose a new bounded prompt only for genuinely unique, approved scope; otherwise record it as superseded and STOP.
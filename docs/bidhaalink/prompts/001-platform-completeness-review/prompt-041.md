# Supplemental prompt 041 — THE REVENUE, ADVERTISEMENT & PROCUREMENT DASHBOARDS

> Original source prompt number: 141. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

text
Build the Revenue, Advertisement, and Procurement dashboards.
GOES IN: /kernel/platform-admin/business
PURPOSE: Give the business teams the tools to manage sales, ads, and platform expenditures.
DELIVERABLES:
1. SALES & REVENUE DASHBOARD
• Total revenue (Time-Bank, Commissions, Ads).
• Top paying businesses/individuals.

• Time-Bank sales (Hourly, Daily, Monthly, Yearly).
• Churn rate (How many people stopped paying?).
• [Export Financial Report] button.
2. ADVERTISEMENT DASHBOARD
• Active ad campaigns (sponsored posts).
• Impressions, clicks, conversions.
• Revenue from ads.
• [Approve Ad Content] (to prevent scams/political misinformation).
• Manage Ad placements (Feed, Search results).
3. PROCUREMENT DASHBOARD
• List of platform vendors (Cloud hosting, OpenAI, Twilio).
• Upcoming software renewals.
• Monthly spend per vendor.
• [Approve Purchase Order].
• [View Invoices].
4. TESTS
• Integration: Ad clicks increment analytics.
• Integration: Time-Bank purchases reflect in revenue.
• E2E: Procurement approval flow.
CONFIRMATION:
Report files, UI, tests, KPIs, screenshots.
How This Changes Your Platform
Total Control: You are the Super Admin. You see the master dashboard. You can see that the database is at 80%
capacity, the AI is costing $50/day, and 15 businesses are waiting for verification.
Delegation: You don't have to verify businesses yourself. You hire a "Verification Officer," give them Level 4 access,
and they only see the verification queue. They cannot touch the database or see financial reports.
Security: A hacker cannot bribe a customer support agent to delete a user, because the support agent doesn't have
that permission (RBAC).
Scalability: As the platform grows, you just add more people to the "Support Team" or "Moderation Team." The
system handles the permissions automatically.
Your platform is now a fully functioning Tech Empire, not just an app.
Say "NEXT" if you want to move to the final launch sequences, or if there is another specific missing piece you want
to build.
This response is AI-generated, for reference only.
Think of those who are replying messages, emails, any queries, users have, chief officers, etc

Analyze the User's Request:
The user is focusing on the customer support, community management, and executive communication layer.
Specifically mentioned: "those who are replying messages, emails, any queries, users have, chief officers, etc."
This implies a need for a dedicated Support & Communications Engine that handles the full spectrum: from Tier 1
chatbots/human agents to Tier 3 technical escalations, and up to the C-Suite (Chief Officers) handling high-level
complaints, PR, or VIP communications.
The user wants to know how this is structured, managed, and visualized within the platform's internal admin system.
Deconstruct the "Reply/Query" Ecosystem:
Channel Management: In-app chat, email, SMS, WhatsApp, social media (X, Facebook, Instagram), phone calls.
Tiered Support Structure:
Tier 0: AI Chatbot + Help Center.
Tier 1: General Support (FAQs, basic issues).
Tier 2: Specialist Support (Billing, Verification, Moderation appeals).
Tier 3: Technical Support (Bugs, API issues).
Tier 4/Executive: Chief Officers / PR (Sensitive complaints, PR crises, VIP accounts, legal threats).
Unified Inbox: A single dashboard where agents see all queries, regardless of channel.
Routing & Escalation: How does a query move from the bot -> Tier 1 -> Chief Officer?
SLA (Service Level Agreements): Response times per tier.
Design the UI/UX:
A "Unified Support Inbox" for the internal teams.
A "Chief Officer Escalation" dashboard for high-level issues.
Macros/Canned responses (especially multi-language and plain language).
Sentiment analysis (AI flags angry users).
Context side-panel (Who is the user? Do they have a Time-Bank? Are they verified?).
Formulate the Prompts:
Prompt 142 — The Unified Support & Query Inbox: The main workspace for support agents.
Prompt 143 — The Escalation Matrix & Chief Officer Dashboard: How queries reach the C-Suite.

Prompt 144 — Multichannel Communication & AI Assistance: How the system pulls in emails, SMS, social media,
and uses AI to draft replies.
Refine the Details:
Ensure the Plain Language rule applies here too (agents must reply simply).
Ensure RBAC (Role-Based Access Control) is respected (Tier 1 agents can't fix billing; they escalate).
Include Sentiment Analysis and Emergency Escalation (if a user says "I am going to sue" or "I want to harm myself",
it skips all tiers and goes straight to Trust & Safety / Chief Legal Officer).
This is the Voice of the Platform. If a user has a problem, gets ignored, or gets a robotic response, they will leave.
Your support and communications teams are the bridge between your technology and human emotion.
You need a system that handles everything: from a student asking "How do I apply for a job?" on WhatsApp, to a
business emailing about a billing issue, to a journalist or VIP messaging the Chief Marketing Officer directly on X
(Twitter).
Here is the deep analysis and the exact prompts to build the Unified Support & Query Engine.
PART 1 — THE TIERED ESCALATION MODEL
Every query is a crisis for the person asking it. You cannot have one person answering everything. You need a Tiered
Support System.
Tier 0: The AI Chatbot (Self-Service)
Who: The AI.
What: Answers 60% of questions instantly (How to book, how to top up Time-Bank, how to reset password). If the AI
can't answer, it escalates to Tier 1.
Tier 1: General Support (The Frontline)
Who: Support Agents (Level 4).
Channels: In-app chat, WhatsApp, Email, Phone.
What: Basic troubleshooting, account recovery, guiding users on how to use the app. They use "Canned Responses"
to reply fast.
SLA: Reply within 15 minutes.
Tier 2: Specialist Teams (The Fixers)
Who: Verification Officers, Finance Agents, Trust & Safety.
What: If a user says "My business license was rejected but it's valid," it goes to the Verification team. If they say "I
was charged twice," it goes to Finance.
SLA: Reply within 2 hours.

Tier 3: Engineering / Technical (The Builders)
Who: Software Developers, QA.
What: If the app crashes, if a payment gateway is failing, if a database is locked.
SLA: Fix within 24 hours.
Tier 4: Chief Officers & PR (The Crisis Team)
Who: The C-Suite (CEO, CTO, CMO, Legal).
What: VIP accounts, legal threats ("I will sue you"), press inquiries, massive PR crises (e.g., data breach rumors), or
high-profile users complaining on X (Twitter).
SLA: Immediate.
THE FULL PROMPTS


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

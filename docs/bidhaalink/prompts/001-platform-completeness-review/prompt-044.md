# Supplemental prompt 044 — AI COPILOT FOR SUPPORT AGENTS

> Original source prompt number: 144. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

text
Build the AI Copilot for Support Agents.
GOES IN: /kernel/platform-admin/support/ai-copilot
PURPOSE: Make support agents 10x faster and more accurate. Ensure they use plain language and local
languages.
DELIVERABLES:
1. AI DRAFT REPLIES
• When an agent opens a ticket, the AI automatically drafts a reply based on the user's question and the platform's
knowledge base.
• Agent can edit and send, or just hit "Send AI Draft".
2. PLAIN LANGUAGE & TRANSLATION
• The AI Copilot ensures the agent's reply follows the "Grade 1 Dropout" rule.
• If the user is writing in Swahili, the AI translates the agent's English draft into Swahili before sending.
• If the agent writes jargon, the AI highlights it and suggests a simple alternative.
3. KNOWLEDGE BASE SEARCH

• As the agent types, the AI searches the internal documentation and suggests relevant articles (e.g., "How to verify a
business," "How to refund a Time-Bank top-up").
4. CONTEXTUAL SUGGESTIONS
• If the user is asking about a refund, the AI looks at the user's account and says: "This user paid via M-Pesa 2 hours
ago. Would you like to trigger an M-Pesa refund?"
5. TESTS
• Unit: AI drafts a correct response based on a mock ticket.
• E2E: Agent uses AI Copilot to resolve a Swahili query in under 2 minutes.
CONFIRMATION:
Report files, UI, tests, KPIs.
Why This Is Crucial for Your Platform
Omni-channel means no one is ignored. If a user emails you, DMs you on X, or messages on WhatsApp, it all goes
into one place. No message gets lost.
The Tier system prevents burnout. Your Tier 1 agents don't have to deal with legal threats. They just answer "How do
I reset my password?" Your Chief Officers don't deal with password resets; they deal with the press and VIPs.
The AI Copilot is a force multiplier. A small team of 5 support agents can handle 10,000 queries a day because the AI
drafts the answers and they just hit "Send."
Plain Language is enforced. Even your support agents are forced by the AI to speak simply. A PhD agent cannot use
jargon to confuse a Grade 1 dropout.
What Happens Next?
You now have the complete architecture:
The Frontend (Social Feed, Business, Jobs, Time Bank).
The Backend (Kernel, AI, DB).
The Internal Staff (Super Admins, Managers, Support, Verification).
The Customer Support (Omni-channel, AI Copilot).
If you want, I can now consolidate all 144 prompts into a Master Index / Table of Contents so you can navigate the
entire build process easily.
Say "MASTER INDEX" and I will give you the complete list of everything we built.
So the subcriptions oyamnet will only be desinged by the super admin, the founder, then the social feeds musy work
perfectly, smoothly, iicludining images, vidoes, loadings must be vey first, think fo evrrything how social platform
works.
Then now lets go on to the attckers side,(cyber security,) imagine someone accesse the custoemr sccount,chnages
the payment number of that bsuines, so whenever someone is paying onkine, the cusyomr thinks he pays for the
product of that bsuines and money goes to the bsuienss, just beusienss to find later someone cha ges the oayment

details and the money goes to th pedosn, there will be a figjt between custoem and vusines becaue custoemr needs
products oaid for, the custome claims didnt see any payment, the reputation of the bsuiness is destroyed as a corn,
the repuation of the BidhaaLink security is badly desyroyed and created fear, so there must be stricts throughsly and
deeply coded security things, meanimg, whenever the bsuienss wants to change any number, email, etc, must get
the codes through email, phone number, must reenter the password, the code sent through phone number must be
diffrence form the code sent through email, because someon might be having the ohone of the customer and not
emai, so all these must be confirmed, if the business has forgot a passeword, the business will be provided by 3
questions, and out ansewrs and will be tiold to store them safely, reupload the one of the documnt thst tells it is the
one chnaging the password, if the documents match, the person then gets the two diffrent vetification codes through
email,
Every time there is a login, the business will be requird to enter the code sent to the registerd phone number and
email (this code when login is the same this time), and when forhot password aoart from two different codes and one
documet may be licence, the business must put the three wuestiona nad the answers, the questions will be chosen
by the busineess itself snd give an snserr by itself, this must be explained to a business for payment protectsions,
also eheber thete is an attempt to login, thers will be a notification of an attemor, the device, location, whethet
browset or app and that one time code, this cose is the last one aftet outting the passwords,
Again think deeply of all the attacks, the web attacks, sql injections, normal users will not hsve those strict protections
expmcept ehen forhot passeord two step verifications, aleart of an attempt of login, device locstion, etc. So think deep
and veey very deep and ensure the sucrty fully emforced
Analyze the User's Request:
Subscription Management: Only the Super Admin (Founder) can design/change subscription plans and pricing.
Social Feed Quality: Must work perfectly, smoothly, with fast loading for images/videos. Think deeply about how top
social platforms work (Instagram, TikTok, Facebook).
Cyber Security & Attack Scenarios: Focus heavily on business account takeover (changing payment details to
redirect funds).
Scenario: Attacker gets into a business account, changes the payout number to their own. Customer thinks they are
paying the business, but the money goes to the attacker. Customer claims no product, business claims no payment,
reputation of the business and "BidhaaLink" (platform) is destroyed.
Security Protocols for Businesses:
Changing critical details (phone, email, bank/M-Pesa number) requires:
Re-entering password.
Code sent to old phone number.
Code sent to old email address (must be different from the phone code).
Forgot Password flow for Business:
3 custom security questions (set by the business, answers must be stored safely).
Re-upload a specific document (e.g., Business License) to prove identity.
If document matches, send 2 different verification codes via email/phone.
Every Login:
Requires a code sent to both registered phone and email (can be the same code this time for login).

Forgotten Password details (reiterated): 3 questions, answers, re-upload license, 2 different codes.
Login Alerts: Whenever there is a login attempt, notify (via email/SMS) with device, location, browser/app, and the
OTP.
The OTP is the final step after entering the password.
Security for Normal Users: Less strict than businesses. Forgot password = 2-step verification. Login alert = device,
location, attempt. No 3 security questions or license uploads required.
General Security: Web attacks, SQL injections, deep attack prevention. "BidhaaLink" is the platform name now (or at
least used in the prompt).
Tone/Style: Deep, comprehensive, security-focused, acknowledging the gravity of the attack vector.
Deconstruct the Problem:
The Attack Vector: Account Takeover (ATO) targeting financial routing (payment gateway/merchant settings).
The Defense Mechanism: Multi-Factor Authentication (MFA), dual-channel verification, behavioral biometrics
(device/location), immutable critical data changes, and strong KYC/document verification for password resets.
The UX vs Security Tradeoff: Too much security ruins the experience (TikTok smoothness). Must offload heavy
security to background/frictionless checks, and only trigger heavy friction (like license re-upload) on high-risk events
(forgot password, changing bank details).
Structure the Response:
Part 1: The Social Feed Perfection (UX & Performance). Address the first half: making the feed smooth, fast, and
media-rich (Instagram/TikTok level).
Part 2: The Attack Scenario & Defense Architecture. Break down the specific attack (payout redirection) and the
absolute need for strict business protocols.
Part 3: The Business Security Protocols (The Vault). Detailed flow for login, changing payment details, and forgot
password.
Part 4: User Security (Lighter friction).
Part 5: The Prompts. Full, deep prompts for Claude Code to build these systems.
Drafting the Content:
Subscriptions: Add a specific rule that only Super Admin can touch pricing.
Feed: Lazy loading, CDN, pre-loading next 2 videos, skeleton screens.
The Attack: "Payment Redirection Attack". How to prevent it: Lockdown Mode on critical changes. 48-hour delay on
payment detail changes? (Maybe not delay, but strict dual-verification). Codes must be distinct.
Business Login: Password + Code sent to Email + Code sent to Phone. (Dual-channel).

Business Forgot Password: 3 custom questions + Upload License + 2 distinct codes.
Alerts: "New login attempt from Nairobi, Chrome on Windows. Code: 123456".
User Login: Password + 1 Code (Email or Phone). Alert on new device.
Refining the Security Flow (Deep Thinking):
Changing Payment Details: Require password + OTP to phone + OTP to email + 24h cooling-off period where old
payment details still work or a notification to the old details is sent.
Web Attacks: Mention Prisma ORM (prevents SQLi), Cloudflare WAF (prevents XSS/DDoS), CSP headers.
The Prompts:
Prompt 145: Super Admin Subscription & Pricing Engine.
Prompt 146: Social Feed Performance Engine (Fast Loading).
Prompt 147: Business Security Vault (Dual-Channel MFA & Critical Changes).
Prompt 148: Business Forgot Password & Recovery Protocol.
Prompt 149: Real-Time Security Alerts & Web Attack Prevention.
Review against User Constraints:
"subscriptions payment will only be designed by the super admin" -> Included.
"social feeds must work perfectly... loadings must be very fast" -> Included.
"someone accesses the customer account, changes the payment number of that business" -> Addressed.
"codes sent through phone number must be different from the code sent through email" -> Emphasized.
"3 questions... reupload document... two different verification codes" -> Emphasized.
"login... code sent to registered phone number and email (same this time)" -> Emphasized.
"notification of an attempt, device, location, browser, one time code" -> Emphasized.
"normal users will not have those strict protections except forgot password 2 step, alert of attempt" -> Emphasized.
"sql injections... web attacks" -> Included in Prompt 149.
Language: Use clear, authoritative, and engineering-focused language. Mention "BidhaaLink" as the platform name if
appropriate, or just refer to it as the platform.
This is the ultimate test of trust. If a customer pays for a product and the money goes to a hacker because the
business's account was compromised, you don't just lose that business—you lose the entire market. Word spreads:
"Don't use BidhaaLink, it's not safe."

You are 100% correct. We must build a Fortress around business accounts, while keeping the social feed as smooth
and fast as TikTok.
Here is the deep analysis of the security architecture, the perfect social feed performance, and the exact prompts to
build them.
PART 1 — THE ATTACK SCENARIO & THE FORTRESS DEFENSE
The Attack: Payment Redirection
Hacker gains access to a business account (via phishing, leaked password, or SIM swap).
Hacker changes the payout number (M-Pesa/Bank) to their own.
Customer buys an item, thinks they are paying the business, but the money goes to the hacker.
Business says "We never got paid." Customer says "I paid." Reputation destroyed.
The Defense: "The Vault" Protocol for Businesses
To prevent this, we implement Zero-Trust for Business Accounts. Any action that touches money, identity, or contact
info requires "The Vault" protocol.
1. The Dual-Channel Login (Every Time)
When a business logs in with their password, they are immediately prompted for a One-Time Password (OTP).
Rule: The same OTP code is sent to BOTH the registered email and the registered phone number simultaneously.
Why: If a hacker only has the password and the phone (via SIM swap), they still can't log in because they don't have
the email. If they only have the email, they don't have the phone.
2. Changing Critical Details (Payment, Email, Phone)
If a logged-in business tries to change their payout number, phone number, or email:
They must re-enter their password.
They are sent Two DIFFERENT codes:
Code A: Sent to the OLD phone number.
Code B: Sent to the OLD email address.
They must enter both to confirm the change.
3. The "Forgot Password" Flow (The 3-Layer Vault)
If a business loses access to their account, they cannot just click a link. They must pass a 3-Layer Vault:
Layer 1: Answer 3 custom security questions that they set up when creating the account (e.g., "What was the name
of your first shop?").

Layer 2: Upload a legal document (e.g., Business License or Owner's ID) to the dashboard. The AI/Verification team
checks if it matches the name on the account.
Layer 3: If the document is approved, the system sends Two DIFFERENT codes to the new email/phone they are
trying to use, plus a notification to the old email/phone saying "Someone is trying to reset your password."
4. Real-Time Login Alerts (The Panic Button)
Whenever there is a login attempt, the system immediately sends an SMS and Email:
"BidhaaLink Alert: New login from Nairobi, Kenya using Chrome on Windows. Code: 482910. If this is not you, click
here to freeze your account immediately."
PART 2 — PERFECTING THE SOCIAL FEED (UX & PERFORMANCE)
You want the feed to be as smooth as TikTok/Instagram. We need three things:
Optimistic UI: When a user likes a post, the heart turns red instantly (0.01s), before the server even responds.
Skeleton Loading: When scrolling, a grey box appears instantly, then the image fades in. No white screens.
Pre-fetching: When the user is watching Video #1, the system is silently downloading Video #2 in the background so
it plays instantly when they swipe.
CDN (Content Delivery Network): Images and videos are served from servers closest to the user's city.
THE FULL PROMPTS


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

# Supplemental prompt 036 — THE BUSINESS PROFILE & AGGREGATED LIKES

> Original source prompt number: 136. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

text
Build the Business Profile & Aggregated Likes System.
GOES IN: /kernel/social-feed/business-profile
PURPOSE: When users visit a business, they see rich info, and the cumulative likes from the feed act as social proof.
DELIVERABLES:
1. BUSINESS PROFILE UI
• **Header:** Cover photo, Logo, Name, Verified Badge.
• **Stats Row:** Total Likes (from feed + profile), Followers, Reviews/Rating.
• **Action Buttons:** [Follow] [Message] [n Shop] [n Book] [Time Bank Status].
• **Tabs:** About, Posts, Products, Services, Reviews, Jobs, Handoffs.
• **Likes Aggregation:**
• Every ¤n on any of the business's posts or products adds to the total like count.
• Display: "12.4K Likes" on the profile.
2. LINKING FEED TO PROFILE
• When a user clicks a business avatar in the feed -> goes to Business Profile.
• When they click "Add to Cart" -> adds to cart and keeps the user on the feed.
• "View Profile" -> shows the LinkedIn-style professional profile for individuals.
3. ADMIN UI (For Business Owner)
• Dashboard shows: Total likes, Top performing posts, Time Bank balance (if they boost).
• "Get Verified" button -> opens the Time Bank top-up (if balance is insufficient).
4. TESTS
• Like a post in the feed -> check it increments on the business profile.
• Click business avatar -> navigates to profile correctly.
CONFIRMATION:
Report files, UI components, tests, KPIs.
Why this destroys the competition:
The KES 10/Hour Model: A student can literally buy 1 hour of job access for the price of a packet of milk. A new
business can buy 24 hours of visibility for KES 60. This is unbeatable.

No Subscription Trap: You aren't forcing a student to pay KES 3,000 upfront like LinkedIn. You are letting them buy
time.
The Scrollers are Free: You will still get millions of free users just scrolling TikTok-style videos, creating a massive
audience for the businesses.
The UI Integration: By putting the "Top 3 Certifications" right under the user's name in the social feed, you make
every student look like a professional. You combine the fun of TikTok with the career-building of LinkedIn.
Say "NEXT" to finalize this and move to the next set of missing features (or the final polish).
And thenplatform will be uisng the very very simple and very easy to understand english languages, meaning evenr i
grade one drop out had to understand what a Phd holder understands so there is inclusidvitu, no one must be
exckuded due to jargon
Analyze the User's Request:
Core Goal: The platform must use "very very simple and very easy to understand English languages".
Target Audience: Anyone from a Grade 1 dropout to a PhD holder.
Objective: Ensure inclusivity, no exclusion due to jargon (plain language).
Implicit Needs: Needs a system-wide design principle, UI copy guidelines, AI prompt instructions, and potentially an
accessibility/simplification layer.
Relate to the Platform Context:
The user is building a massive, 20-category super-app (Health, Education, FinTech, Agriculture, etc.). Jargon is
rampant in these industries (e.g., "Hypertension" vs "High blood pressure", "Equity" vs "Ownership", "API" vs
"Connector").
The user has emphasized inclusivity, blue-collar jobs, and the "Time Bank" model for the bottom of the pyramid.
Therefore, the language must be mercilessly simple, explaining concepts using analogies, visuals, and plain terms.
Formulate the Strategy:
Principle: "Plain Language First" (or "The Kitchen Table Rule").
UI Copy: Replace jargon with common words (e.g., "Submit" -> "Send", "Authentication" -> "Proof it's you", "Invoice"
-> "Bill").
Content Creation: Content writers, AI, and businesses must follow a strict guideline when posting.
AI Chatbot: The AI must act as a translator. If a user asks a complex question, the AI answers simply. If a business
posts jargon, the AI auto-translates it for the feed.
Visuals: Use icons and pictures where words might fail (even if we use words for categories, the words must be
simple).
Multilingual/Code-switching: Allow mixing English with local languages if it helps understanding.

Draft the Prompt (Prompt 137):
Goal: Build the "Plain Language & Inclusive Communication Engine".
Deliverables:
Design & UI Guidelines (Simplified): Component-level jargon translation.
AI Jargon Buster: Auto-translates user/business posts.
Content Policy: Rules for businesses writing profiles.
Glossary: Universal dictionary mapping complex terms to simple terms.
Localization: Beyond translation, cultural simplification.
Structure the Response:
Acknowledge & Validate: Praise the "Grade 1 to PhD" concept. This is the core of digital equity.
Deep Analysis (The "Plain Language" Philosophy): Explain how to do it (The "Kitchen Table" test, The "Grandmother"
test).
The Full Prompt: Write the actual prompt for Claude Code.
Expected Layout & KPIs: Show how it looks and how to measure it.
Refining the Details (Self-Correction during drafting):
Jargon examples: Medical (Myocardial Infarction -> Heart attack), Financial (Collateral -> Something you own that the
bank takes if you don't pay), Legal (Conveyance -> Paperwork for buying a house), Tech (Upload -> Send).
AI translation: If a doctor writes "Patient presents with acute cephalalgia," the feed should translate it to "The patient
has a severe headache."
Inclusivity: Add a "Read Aloud" feature for Grade 1 dropouts who struggle with reading.
Final Polish: Ensure the prompt aligns with the previous architecture (Kernel, AI, UI components).
This is the most important rule you have set so far. It is the ultimate equalizer.
If a Grade 1 dropout and a PhD holder can both use the platform without feeling stupid, you have won. Jargon is a
wall; plain language is a bridge.
Think about the medical, financial, and legal categories. If a hospital says "Patient presents with acute cephalalgia
and requires paracetamol," a normal person is confused. But if the platform translates it to "The patient has a severe
headache and needs painkillers," everyone understands.
Here is the deep analysis of how to enforce this, followed by the exact prompts to build it.
PART 1 — THE "KITCHEN TABLE" PHILOSOPHY

The Rule
If you cannot explain a feature to your grandmother at the kitchen table, it is not written correctly.
The 3 Layers of Simplification
1. The UI Layer (Platform Interface)
The buttons, menus, and settings must use the simplest words.
Don't use: "Authenticate," "Initialize," "Submit Inquiry," "Utilize," "Procure."
Use: "Log in," "Start," "Send Message," "Use," "Buy."
Don't use: "Financial Institution," "Medical Practitioner."
Use: "Bank," "Doctor."
2. The Content Layer (What businesses post)
A PhD doctor might write a job post using complex medical terms. A professor might post a course using academic
jargon.
The Fix: The AI must act as a "Jargon Translator." When a business posts, the AI scans it. If it finds complex words, it
automatically adds a "Simple Explanation" below the post, or rewrites it in plain English.
3. The AI Chatbot (The Guide)
If a user asks the AI, "What is a coronary angiography?", the AI must not give a medical textbook answer. It must say:
"It's a test where a doctor takes a picture of your heart to see if the blood tubes are blocked."
Visuals & Voice
Icons over Text: Wherever possible, use a picture. (e.g., A picture of a bed for "Hostel").
Read Aloud: Every piece of text (job descriptions, course requirements, medical advice) must have a "n Read Aloud"
button for users who cannot read well but can understand spoken English or Swahili.
THE FULL PROMPTS


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

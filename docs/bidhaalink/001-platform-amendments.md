# 001 — Cross-platform amendments and confirmed decisions

> Source: Consolidated Master System Document, Appendices B and D. These updates refine the baseline in 001; they do not claim implementation or blanket legal compliance.

APPENDIX B — CONFIRMED PRODUCT AND
ARCHITECTURE DECISIONS
B1. Unified platform and product identity
BidhaaLink is one unified digital ecosystem, not a collection of unrelated apps. A person has one BidhaaLink identity
and one sign-in, with role-based access to relevant services. A person may simultaneously be a student, buyer,
seller, professional, creator, business owner or community member without creating duplicate personal identities.
Organization memberships, staff roles, delegated permissions, verification and revocation are separate from the
individual identity.
B2. One application, shared Kernel and bounded domains
The platform should begin as a modular monolith/monorepo with strict domain boundaries rather than prematurely
splitting every category into a microservice. Shared capabilities belong in the Kernel and should be reused: identity
and access, profiles, organization membership, notifications, messaging, media, search, AI orchestration, verification,
audit, payments adapters, favourites, handoffs, analytics, fraud controls, dispute handling, privacy and Trust &
Safety. Category modules own their specialist records and workflows. External institutional systems remain external.
B3. Social-feed-first experience
The first screen after a user opens BidhaaLink is the Social Feed. The product is social-first rather than a
directory-first interface. The feed can contain relevant content from people, businesses, institutions, creators,
schools, health providers and public bodies. Posts should be actionable: a product post opens product details; a
scholarship post opens the opportunity; a property post opens the listing; a government project post opens its project
record; and an event post opens event information. Discovery, category navigation, search and service shortcuts
remain available, but the default everyday entry point is the feed.
Suggested feed controls include For You, Following, Nearby and Categories. A proposed bottom navigation may
include Home, Explore, Create/Post, Services and Profile. Final labels and navigation should be validated through
usability testing. Social content must be subject to the same privacy, moderation, child-safety and jurisdiction rules as
content reached through other routes.
B4. External systems and data ownership
BidhaaLink stores the data needed to operate its own identity, profiles, organization records, verification status,
consent, user-generated content, platform transactions, public listings and its own workflow records. It may collect
identity or business documents where justified for verification, but must minimize collection, encrypt them, restrict
access, apply retention schedules and delete them when no longer needed. Where possible, retain the verification
result and necessary audit evidence instead of indefinite copies of source documents.
External services retain their own private records and credentials. For example, an eCitizen user should be redirected
to the official eCitizen login or registration journey; BidhaaLink must not collect eCitizen passwords or store the user's
eCitizen application records. A student accessing a school's e-learning portal is handed off to that portal; grades,
assignments, exams and student account records remain with the school. Hospital patient records remain with the
hospital, and bank records remain with the bank. Any deeper integration requires a formal agreement, authorized
API, appropriate user consent and documented data boundaries.
B5. Government, elections and accountability
Government navigation should allow a user to select Country → County → Constituency → Ward. A user's
personalized My Government Feed is filtered to their verified home jurisdiction and relevant higher-level government.
A resident of Kisumu should not automatically receive ordinary local announcements from Kiambu County in their
personalized local government feed. However, the user may deliberately browse another county or constituency and
read its public leaders, projects, announcements and budgets. Browsing public information does not confer local
participation rights.

Every government post, project and announcement must carry a defined geographical scope: national, county,
constituency, ward or multiple affected areas. Feed, notifications, search, APIs, AI summaries and publishing
permissions must all honor the same scope rules. Administrative and electoral boundaries should be modeled
accurately even if the interface keeps the selection simple.
Permanent public records should distinguish the geographic area, public office, individual person, election
participation and leadership term. A constituency such as Muhoroni remains a permanent geographic record; the
person occupying its MP office changes. An aspirant's platform profile and agenda relate to a particular election
cycle. A successful candidate's leadership term becomes a historical record. Former leaders and unsuccessful
aspirants should remain in the archive so citizens can compare historical agendas, projects and performance.
BidhaaLink is not IEBC and must not represent its aspirant directory as an official IEBC candidate register. A person
may create a self-declared aspirant profile, publish their agenda and campaign information, and be clearly labelled as
a platform participant. The platform should not imply official nomination, eligibility, endorsement or verification unless
it has independently established a lawful basis to make that claim. The user's proposed KSh 5,000 monthly aspirant
payment is a proposed commercial feature, not a confirmed lawful fee or launch decision. Paid visibility must be
clearly labelled and must not distort neutral public factual listings. Obtain legal review of election advertising,
campaign finance, political communications and applicable licensing before launch.
After an election, the office page remains permanent and the elected officeholder's profile and term are updated. No
need to re-verify the geographic area each time the officeholder changes, but the individual claiming authority to
publish as the official officeholder must be authenticated and authorized. Preserve the original campaign agenda as a
dated record and compare promises against later evidence.
Projects should have evidence-aware stages such as proposed, approved/funded, contracted, under construction,
physically completed, operational, delayed, suspended or cancelled. Separate the government claim, resident
feedback and independent findings. Attribute projects correctly to the responsible level of government and account
for inherited projects, shared funding and cross-jurisdiction work. Do not treat a leader's claim or a popularity vote as
proof. Publish methodology and uncertainty when comparing performance.
B6. Local citizen feedback on public projects
All users may read public project pages. Local resident feedback should be limited to verified residents of the affected
jurisdiction. A countywide Kisumu project can accept local resident feedback from verified Kisumu residents. A
ward-level project should accept feedback from the relevant affected ward or wards. National or cross-county projects
can allow participation from residents of all affected jurisdictions. A separate evidence-submission channel may be
available to journalists, auditors, contractors or other knowledgeable people, but that evidence must not be
mislabelled as local resident feedback.
Feedback choices may include: 'I can confirm this is completed', 'I dispute the completion claim' and 'I cannot
confirm'. Users should be able to provide an explanation and appropriate evidence. Feedback is an input, not proof.
Conflicting reports should trigger review. A building being physically complete is not necessarily the same as a
service being operational. The server must enforce residency eligibility; hiding the comment control in the interface is
insufficient. Residence is distinct from voter registration. Record effective dates and preserve the jurisdiction basis for
historical submissions, with safeguards against repeated residence changes intended to manipulate feedback.
B7. Trust, Safety and Privacy as core infrastructure
Trust, Safety and Privacy must be built into the shared Kernel from the beginning, not bolted on after social-feed
launch. The system should include privacy and data-protection controls, content screening, child safety, harassment
and hate protections, fraud and impersonation detection, reporting and appeals, moderation operations, compliance
evidence, security controls and incident response.
Pre-publication screening should cover text, images, video frames, links, spam and suspicious behavior. Safe content
may publish; uncertain content should be held for review; prohibited content should be blocked or restricted; severe
cases should be escalated immediately. Do not rely on a single automated classifier. Human review is required for
uncertain or high-impact decisions, with appropriate appeals. Context matters: medical education, breastfeeding and
legitimate art should not be automatically treated as pornography. Child sexual abuse material and non-consensual
intimate imagery require strict prohibition and specialist handling.

Safety controls should include user reporting, blocking, contact controls, sensitive-content preferences, privacy
controls, location visibility controls, account security, data access/correction/deletion workflows where applicable, and
transparent enforcement notices. Moderation staff should have least-privilege access; staff handling spam must not
automatically access identity documents or child-safety evidence. Use MFA for privileged administrators, encryption,
audit logs, retention schedules, secure backups, security testing and a documented breach response plan.
Child safety should include age-appropriate experiences, proportionate age assurance, parental/guardian consent
where legally required, privacy by default, limits on unsolicited adult contact, reduced profiling and targeted
advertising, and child-safe recommendations. Suspected child sexual abuse material must be blocked from further
distribution and escalated through legally appropriate specialist channels. Moderators must not download, forward or
circulate such material to investigate it themselves.
The system should maintain a Safety & Privacy Centre for privacy settings, contact controls, blocked accounts,
sensitive content, location privacy, reporting, account security and data rights. Enforcement may include warnings,
removal, restrictions, suspension or termination depending on severity. Serious violations may require immediate
action. Provide reasons and appeal routes where appropriate.
B8. Responsible feed ranking
The feed must not reward harmful or prohibited content simply because it attracts engagement. Reduce distribution
of content under credible review, prevent repeat offenders from benefiting from algorithmic amplification, label
sponsored content, explain recommendations where feasible, and provide meaningful user controls. Child profiles
must not be manipulated for engagement. User safety must outrank time-on-platform and advertising revenue.
B9. Business and institutional trust
Business and institutional profiles need verification status, ownership and staff permissions, licensing or credential
checks where relevant, re-verification workflows, response and complaint indicators, fake-review detection and clear
separation between verified facts and user-generated reviews. Verification badges should communicate exactly what
was checked and when; they must not imply guarantees beyond the scope of the check.
B10. Financial, dispute and operational foundations
Financial features must use provider adapters and documented authorization. A shared platform account must not
imply that BidhaaLink itself holds customer funds or performs regulated financial services. Before enabling checkout,
escrow, lending, insurance, stored value or payment settlement, confirm the required legal entity, licences, provider
contracts, safeguarding arrangements, reconciliation, refunds, chargebacks, tax handling and audit responsibilities.
Disputes need category-aware intake, evidence, timelines, escalation and appeal.
B11. Internationalization and accessibility
Plan for multilingual content, local currencies, country-specific addresses and phone formats, date/time formats,
units, holidays, tax systems, payment rails, legal requirements and cultural adaptation. Accessibility should cover
screen readers, keyboard use, captions, low-literacy and plain-language modes, low-bandwidth and rural use,
disability needs and age-appropriate design. Translation must preserve meaning and be reviewed for high-risk or
regulated content.
B12. Governance, AI and operations
AI systems need documented purpose, model/provider inventory, evaluation, bias testing, explainability appropriate
to the use case, audit trails, human review for consequential decisions, source attribution where possible,
hallucination safeguards and category-specific guardrails. Platform operations need defined support, moderation,
privacy, security, verification, fraud, disputes, finance, partnerships and incident-response responsibilities. Establish
SLOs/SLIs, monitoring, alerting, backups, recovery tests, post-incident reviews, cost controls and business continuity
plans.

## Implementation governance and source traceability

APPENDIX D — IMPLEMENTATION GOVERNANCE AND
SOURCE TRACEABILITY
The numbered source prompts remain the authoritative original build sequence. Later amendments must be mapped
to the relevant document/domain and added as new bounded prompts or explicit amendments. The implementation
agent must work from a greenfield repository as specified in the original prompts, execute one prompt at a time,
create complete code and tests for that prompt, run the required checks, report exact evidence, fix failures and stop
at the acceptance gate. No feature may be called implemented merely because it appears in this master
specification.
Suggested traceability assignments: social-feed-first UX and the Betting icon belong in Document 003; identity,
permissions, consent, audit, privacy and safety foundations belong in Document 002; the Betting & Gaming domain
and operator listing link into Document 011 (FinTech and Financial Services) plus a dedicated domain module;
government/elections and accountability should be a separately bounded domain specification; jurisdiction-aware
citizen feedback should reuse identity, location and moderation services; Trust & Safety should be shared Kernel
infrastructure with domain-specific policies.
END OF CONSOLIDATED AMENDMENTS
The full source documents preceding this appendix remain part of this same volume. This appendix adds later
decisions; it does not claim that the platform has been built or that regulated services are approved.

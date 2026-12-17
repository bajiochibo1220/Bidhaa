# 016 — Betting & Gaming

> Source basis: supplied Betting & Gaming Module Specification (13 pages) and the consolidated master amendment, Appendix C. Future-state requirements only; nothing here asserts a live licence, operator partnership, or implemented service.

## Shared-account and domain boundary

A person enters through the existing BidhaaLink identity. Betting does not create a second BidhaaLink user. The shared identity only authenticates the person; the betting domain separately evaluates age assurance, jurisdiction, consent, account status, operator-specific eligibility, and restrictions before exposing regulated actions. Operator accounts, credentials, betting balances, wagers, and settlement remain separate records under the operator's authority. Use scoped, short-lived federation tokens where supported; never pass BidhaaLink credentials to an operator.

Betting activity is private by default and must not flow into public profiles, social feed ranking, general advertising, or unrelated business analytics. Reuse Kernel identity, consent, authorization, notifications, audit, search, localization, and security contracts without sharing unrelated account data.

## Full source module specification

BIDHAALINK
BETTING & GAMING
Module Design & Functional Specification
A complete sportsbook discovery and authorized operator-integration
environment within the wider BidhaaLink digital ecosystem.
Product vision
One unified platform. A dedicated sportsbook experience. Multiple
appropriately licensed operator connections.
Prepared as a product and interface planning document. It describes a proposed design, not a currently operating or licensed betting
service.

Document purpose
This document defines how the BidhaaLink Betting & Gaming module should look, behave and connect to the wider
BidhaaLink ecosystem. It expands the product concept into a practical interface, functional, integration,
administration, safety and implementation specification.
The module is intended to be a dedicated sportsbook discovery and integration environment. It
should not be presented as a licensed bookmaker unless BidhaaLink separately obtains the
required approvals and authorizations.
Contents
1. Product vision and positioning
2. Entry points within BidhaaLink
3. Visual identity and design system
4. Desktop sportsbook homepage
5. Sports navigation and discovery
6. Match centre and betting markets
7. Bet slip and operator handoff
8. Multi-operator directory and comparison
9. Operator profile pages
10. Live betting and virtual sports
11. Casino and interactive games
12. Results, account and betting history
13. Promotions and responsible gambling
14. Betting administration dashboard
15. Integration with the wider ecosystem
16. Technical architecture and data model
17. Security, privacy and compliance
18. Mobile experience
19. User journeys
20. Development roadmap
21. Product decisions and acceptance criteria

1. Product vision and positioning
BidhaaLink Betting & Gaming should be a complete, professionally designed sportsbook environment embedded
within BidhaaLink. It should provide a consistent place to discover sporting events, view authorized market
information, compare participating operators where permitted, and continue to a licensed operator for regulated
betting activity.
The module should feel like a specialist sportsbook while remaining recognizably part of BidhaaLink. It should have
its own visual treatment, sports navigation, event pages, operator directory, bet-slip experience and account area,
without creating a separate BidhaaLink identity.
Core positioning: BidhaaLink is the discovery, presentation and integration layer. Licensed operators remain
responsible for accepting wagers, holding customer betting funds and managing regulated betting accounts unless
BidhaaLink obtains separate authorization to do those activities.
2. Entry points within BidhaaLink
The betting module must have two prominent entry points, both opening the same module and preserving the same
navigation state:
2.1 Social Feed entry
l
Place a Betting & Gaming icon among the Social Feed's sector shortcuts or navigation icons.
l
Selecting it opens the Betting & Gaming homepage.
l
Do not create a separate betting product or duplicate user identity.
2.2 Financial Institutions entry
l
Include Betting & Gaming as a category under Financial Institutions, alongside banks, SACCOs, insurers,
payment providers and other financial-service categories.
l
The category should open the same Betting & Gaming environment.
l
Clearly distinguish betting operators from conventional financial institutions in labels, disclosures and navigation.
2.3 Persistent return path
Keep BidhaaLink branding visible and provide a clear route back to the main Social Feed and the wider platform.
3. Visual identity and design system
The wider BidhaaLink platform may use a light interface, while Betting & Gaming uses a darker, sports-oriented
visual theme. The betting module should nevertheless retain BidhaaLink's brand identity.
ElementRecommended treatment
Primary backgroundDeep navy or charcoal
Secondary surfacesDark blue-grey panels
Brand accentBidhaaLink blue
Secondary accentGreen, used sparingly for meaningful status and selection states
TypographyInter or a comparable readable sans-serif

ElementRecommended treatment
CardsCompact, clearly separated panels with consistent spacing
Odds controlsHigh-contrast, accessible selection buttons
Selected oddsDistinct outline or fill, with a clear selected state
Status labelsText plus colour; never rely on colour alone
AccessibilityKeyboard navigation, readable contrast, scalable text and clear focus indicators
The interface must avoid visual clutter, misleading urgency, deceptive promotional treatments and
confusing distinctions between real sporting events and simulated events.
4. Desktop sportsbook homepage
The desktop homepage should use a structured three-column sportsbook layout beneath a persistent top header.
The centre content area receives the greatest width; the left navigation and right bet-slip area remain compact and
usable.
4.1 Top navigation
l
BidhaaLink Betting logo and link back to BidhaaLink.
l
Home, Live, Sports, Virtual Sports, Casino & Games, Promotions and Results.
l
Search for a sport, competition, team or event.
l
Notifications and user account controls.
l
Account balance or wallet information only where it is supplied by an authorized operator and clearly labelled as
operator-held funds.
4.2 Left sports navigation
l
Popular sports: football, basketball, tennis, rugby, cricket, volleyball, athletics, boxing, golf and motorsport.
l
Expandable competition lists for supported sports.
l
Football competition examples may include the English Premier League, UEFA Champions League, La Liga,
Serie A, Bundesliga, Ligue 1, Kenyan Premier League and CAF competitions, subject to available data rights.
l
Search and favourites for quickly locating a sport or competition.
l
Additional sections for esports, virtual sports and separately licensed gaming products where available.
4.3 Centre content area
l
Featured sporting events and competitions.
l
Live events with verified live scores and event status.
l
Upcoming events with local start times.
l
Popular markets and clearly labelled event cards.
l
Filters for sport, competition, date, live/upcoming status and operator where applicable.

4.4 Right bet-slip panel
The right panel displays selected markets when supported. It should clearly identify the event, market, selection,
odds source/operator and any status or price changes. The panel must not imply that a wager has been placed
before the operator confirms acceptance.
5. Sports navigation and discovery
Sports should be organized by sport, competition and event. Users should be able to browse from a sport to a
competition and then to a match or event. Favourites may be saved to a user's BidhaaLink preferences, subject to
privacy controls.
Each event card should display the sport and competition, competitors, event date and local time, event status,
available market count and operator attribution. Live score and match-clock data must identify the relevant data
provider and update status.
6. Match centre and betting markets
Selecting an event opens a dedicated match centre. The page should present event information first, then market
categories in a consistent, expandable layout.
6.1 Match information
l
Competitor names and approved logos.
l
Competition, venue and scheduled start time where available.
l
Event status: upcoming, live, suspended, completed or postponed.
l
Live score and match clock only when supported by a reliable authorized feed.
l
Statistics and event timeline where data rights permit.
6.2 Market categories
l
Match result: home, draw, away.
l
Double chance: 1X, X2 and 12.
l
Goals: over/under and team totals.
l
Both teams to score.
l
Correct score.
l
Half-time result and first-half markets.
l
Corners and cards.
l
Player markets, such as goalscorer, only where supported.
l
Handicap markets, including Asian or European handicap where supplied.
6.3 Market presentation
Each market must identify the operator supplying it. Prices must be time-stamped or refreshed from the provider.
Unsupported, suspended, expired or stale markets must not be shown as available for selection.

7. Bet slip and operator handoff
The bet slip is a key interface component, but it must be designed around the actual integration model. BidhaaLink
may allow users to collect selections for review, but regulated wager placement must be completed through an
authorized operator unless BidhaaLink has the necessary authorization to accept bets itself.
7.1 Selection details
l
Event and competition.
l
Market and selected outcome.
l
Displayed odds and the operator supplying them.
l
Event start time and current market status.
l
Any applicable operator-specific terms.
7.2 Stake and indicative return
If the operator integration permits a stake preview, show the operator's permitted limits and an indicative return
calculation. Clearly state that final prices, eligibility, deductions and acceptance are determined by the operator. Do
not imply a guaranteed return.
7.3 Two supported integration approaches
l
Operator-hosted: BidhaaLink passes the user to the operator's official website or application, with a secure and
approved handoff where supported.
l
Authorized embedded integration: The operator provides an approved API or embedded experience for
eligible activities. This requires contractual, technical and regulatory approval.
7.4 Confirmation
Only display a bet as accepted after receiving an authoritative confirmation from the operator. Handle rejected,
changed, suspended, timed-out and duplicate submissions safely.
8. Multi-operator directory and comparison
A central operator directory is a major differentiator. BidhaaLink should allow users to discover participating
operators rather than presenting one bookmaker as the entire service.
8.1 Operator directory cards
l
Official operator name and logo.
l
Company and licensing information, with the jurisdiction and verification date.
l
Official website and customer support channels.
l
Supported sports, markets and integration capabilities.
l
Payment methods only when verified and relevant.
l
Integration status and any important limitations.
8.2 Odds comparison
Where operators authorize the sharing and comparison of their odds, BidhaaLink may display comparable prices for
the same event and market. The comparison must identify each source and timestamp. A selection from one
operator must never silently be routed to another operator.

8.3 Potential operators
SportPesa, Betika, Odibets and Mozzart Bet are examples of potential operator profiles to investigate. Their
inclusion in this specification does not mean they have agreed to partner with BidhaaLink, that an integration exists,
or that their current licence status has been verified.
9. Operator profile pages
Each participating operator should have a dedicated profile containing its official name, logo, company description,
licensing and jurisdiction details, verification status, available services, supported sports, integration options, official
website, support details, terms and responsible-gambling information.
Administrators should be able to approve, suspend or deactivate an operator profile or integration. Changes must
be logged and should not erase historical records needed for audit or user support.
10. Live betting and virtual sports
Live betting pages may display live score, match clock, event status, supported statistics and markets. Live markets
are particularly sensitive to delays and event changes. The system must respect operator suspension signals and
data-provider updates. If a feed is stale, unavailable or inconsistent, the relevant markets should be hidden or
marked unavailable rather than presented as live.
Virtual sports should be a separate category. Potential offerings include virtual football, horse racing, basketball,
tennis and racing. Each event must be clearly labelled as simulated or computer-generated and must identify the
authorized provider and operator. It must not be confused with a real sporting event.
11. Casino and interactive games
Casino & Games should be a separate submodule rather than mixed into the football sportsbook. Possible
categories include slots, roulette, blackjack, live dealer games and other authorized interactive games.
Each game must identify the operator and game provider, display applicable rules and restrictions, and be available
only through properly authorized arrangements. BidhaaLink should not host or promote unlicensed gambling
products.
12. Results, account and betting history
The Results area should provide completed event scores and results from authorized sports data sources. Where
permitted, users may also view operator-provided bet records.
12.1 Bet history categories
l
Open bets.
l
Settled bets.
l
Won, lost and voided records.
l
Cashed-out records where supported.
l
Operator transaction references and settlement status.

12.2 Account area
A user's BidhaaLink identity should remain separate from operator betting accounts. A connected-account page
may show linked operators, integration status, authorized history, preferences, security settings and
responsible-gambling tools. Operator balances and transactions must be labelled as operator-supplied and must
not be represented as BidhaaLink-held funds.
13. Promotions and responsible gambling
Promotions must be subject to legal and compliance review. Any displayed offer should include clear eligibility,
expiry and terms. Avoid false urgency, misleading bonus claims, aggressive inducements or targeting of vulnerable
people.
13.1 Player protection
l
Age and identity verification through approved processes before access to real-money gambling functionality.
l
Deposit, loss and time limits where supported by the operator.
l
Session reminders and access to spending history where available.
l
Self-exclusion and account restriction tools.
l
Clear responsible-gambling information and support resources.
l
Controls for promotional communications.
l
Complaint and support channels.
13.2 Cross-operator protection
Where technically and legally supported, self-exclusion and restrictions should be respected across relevant
integrated services. BidhaaLink should not create alternative routes that undermine an exclusion or restriction.
13.3 Advertising and recommendations
Do not target minors or exploit vulnerable users. Promotional content should be clearly labelled, controllable by
users and subject to applicable rules.
14. Betting administration dashboard
The betting module needs a dedicated administration area, connected to the central BidhaaLink Super Admin but
governed by role-based permissions.
Administration areaCore responsibilities
OverviewOperator count, integration status, feed health, supported sports and compliance alerts
Operator managementOnboarding, verification records, licensing details, credentials, activation and suspension
Sports and competitionsSports catalogue, leagues, events, categories and featured content
Data-feed managementProvider connections, feed freshness, latency, errors, market suspensions and event updates
ComplianceAge-check integration status, licence records, responsible-gambling controls, complaints and
audit trails
ReportingTraffic, event engagement, operator referrals, integration usage and authorized commercial
reporting

Administration areaCore responsibilities
Access controlAdmin roles, permissions, activity logs and secure credential management
Operator API credentials and other secrets must be stored in a secure secrets-management
system. They must never be exposed in frontend code, logs or ordinary administrator screens.
15. Integration with the wider BidhaaLink ecosystem
The module must use the shared BidhaaLink identity, global navigation, notification infrastructure and central
search, while retaining its specialized workflows.
15.1 Shared platform capabilities
l
Unified BidhaaLink sign-in and identity.
l
Role and eligibility checks.
l
Global notifications and user preferences.
l
Central search for sports, events and operator profiles.
l
Audit and security infrastructure.
l
Shared support and reporting pathways.
15.2 Search integration
A search for a team or match may return sports information and, where permitted, links to corresponding operator
markets. Search must respect age, jurisdiction, user eligibility and operator restrictions.
15.3 Data boundaries
External operators and sports-data providers should receive only the information necessary for the approved
integration. They must not receive unrestricted access to BidhaaLink's internal database.
16. Technical architecture and data model
Start with a modular monolith integrated into the wider BidhaaLink backend. This avoids the complexity of
prematurely operating many independent microservices while preserving clear module boundaries.
LayerResponsibility
FrontendResponsive sportsbook UI, match centre, event cards, operator pages and account views
Betting API moduleAuthorization, validation, orchestration and module-specific business logic
Domain modulesSports, competitions, events, markets, odds, operators, bet-slip state, results, compliance and
analytics
Shared platform servicesIdentity, permissions, notifications, search, audit and common configuration
Persistence and mediaNeon PostgreSQL for structured data; Cloudinary for suitable media assets
External integrationsApproved sports-data feeds, odds providers, licensed operators and authorized game providers

Suggested backend package structure
app/
  core/
    security/
    database/
    permissions/
  modules/
    betting/
      sports/
      competitions/
      events/
      odds/
      markets/
      betslip/
      operators/
      integrations/
      results/
      responsible_gambling/
      compliance/
      analytics/
    financial_institutions/
  shared/
main.py
16.1 Core data entities
l
Sports, competitions, teams and sporting events.
l
Sports-data providers and feed connections.
l
Betting operators and operator integrations.
l
Markets, selections, odds snapshots and provider timestamps.
l
Bet-slip selections and operator handoff references.
l
Results and settlement references supplied by operators.
l
Responsible-gambling preferences and restriction records.
l
Compliance evidence, audit events and administrative actions.
Odds records should retain provider identity, event and market identifiers, timestamps and versioning so that
displayed information can be traced. Avoid treating a displayed price as permanently valid.
17. Security, privacy and compliance
Security and compliance must be foundational. The module may touch identity information, gambling preferences,
operator account references and transaction metadata. These require strict access controls and data minimization.
17.1 Security controls
l
Role-based access control and least-privilege permissions.
l
Secure authentication, session handling and account recovery.
l
Multi-factor authentication for privileged accounts and where appropriate for users.
l
Encryption in transit and suitable encryption at rest.
l
API authentication, rate limits, request validation and abuse monitoring.

l
Audit logs for administrative and sensitive actions.
l
Backups, recovery testing and incident response procedures.
17.2 Privacy controls
l
Collect only data necessary for a clearly defined purpose.
l
Obtain appropriate consent and provide transparent privacy notices.
l
Apply retention limits and secure deletion processes.
l
Separate operator-held data from BidhaaLink account data.
l
Restrict access to identity and verification documents.
l
Support user rights under applicable data-protection law.
17.3 Legal and regulatory review
Before launch, obtain specialist Kenyan legal and regulatory advice on gambling licensing, advertising, age and
identity checks, operator arrangements, payments, data protection, consumer protection and any other applicable
requirements. The product design is not a substitute for a legal assessment or licence.
18. Mobile experience
The mobile experience should be designed deliberately rather than shrinking the desktop layout. It should use a
compact header, horizontally scrollable sport categories, readable event cards and a bet-slip screen or bottom
sheet.
Mobile destinationPurpose
HomeFeatured events and recommended sports
SportsBrowse sports, competitions and events
LiveEligible live event discovery
My BetsOperator-authorized bet records where integrated
AccountProfile, connected operators, preferences and protection tools
Use a compact BidhaaLink Betting header, clear search, touch-friendly market buttons, accessible text sizes and an
obvious return route to the main BidhaaLink app. Do not compress the desktop's three-column layout onto a narrow
screen.
19. User journeys
The following describes the intended discovery and handoff flow:
l
Discovery: the user selects Betting & Gaming from the Social Feed or Financial Institutions.
l
Eligibility: the system applies relevant age, location and access checks before showing regulated functionality.
l
Event discovery: the user browses a sport, competition or event.
l
Market discovery: the user views available market information with operator attribution.
l
Operator choice: the user identifies the operator supplying the market and reviews applicable terms.
l
Authorized handoff: the user continues to the operator's approved betting experience.

l
Confirmation: the operator, not an unapproved BidhaaLink interface, confirms whether a wager was accepted.
l
Return: the user returns to BidhaaLink for sports discovery, results or the wider Social Feed.
20. Development roadmap
Build the module incrementally. The architecture should anticipate the full vision, but real-money functionality must
not be activated before legal, operator and safety prerequisites are met.
StageScope
1. FoundationBetting homepage, navigation, sports directory and responsive design
2. Sports dataSports, competitions, events and match centre using authorized data
3. Operator directoryOperator onboarding, profile management and verification records
4. Odds integrationsApproved feeds, market presentation, freshness checks and source attribution
5. Selection experienceBet-slip presentation, operator-specific selection mapping and handoff design
6. Account connectionsApproved operator account linking and secure return flows
7. Results and reportingResults, authorized history, support and audit reporting
8. Advanced sportsLive betting data workflows and virtual sports where authorized
9. Gaming integrationsCasino and other approved gaming-provider integrations
10. Compliance maturityExpanded controls, monitoring, audit, responsible-gambling and operational testing
21. Product decisions and acceptance criteria
The following decisions should guide design reviews and implementation sign-off:
21.1 Non-negotiable product decisions
l
Both BidhaaLink entry points open the same Betting & Gaming module.
l
The module has a distinct dark sports-oriented design but retains BidhaaLink branding.
l
The desktop experience uses sports navigation, central event content and a bet-slip area.
l
Every operator-provided market and price is attributed to its source.
l
Operator accounts, funds, wager acceptance and settlement are not misrepresented as BidhaaLink services.
l
Real-money functionality is restricted to appropriately eligible users and authorized jurisdictions.
l
Responsible-gambling tools and compliance controls are designed into the product.
l
The module shares BidhaaLink identity and core infrastructure without exposing unrelated platform data.
21.2 Acceptance criteria
l
A user can enter the module from either approved entry point and return to the Social Feed.
l
Users can browse sports, competitions and events using responsive navigation.
l
Event cards and match centres clearly show event status and data freshness.
l
Unavailable or stale markets cannot be selected as active markets.

l
Operator profiles clearly distinguish verified information from unverified claims.
l
An operator handoff identifies the receiving operator and does not silently change the selected market.
l
No wager is shown as accepted without authoritative operator confirmation.
l
Account and transaction information is labelled by its source and ownership.
l
Age, jurisdiction, restriction and self-exclusion controls are tested before any regulated gambling launch.
l
Administrative actions and integration failures are auditable.
Final product recommendation
BidhaaLink Betting should be a complete sportsbook discovery and authorized
operator-integration environment—not merely a bookmaker directory and not an assumed
unlicensed bookmaker. It should combine a polished sports interface, broad event discovery,
transparent operator attribution, a carefully designed selection and handoff experience, and strong
player-protection controls.
The defining advantage is the multi-operator architecture: BidhaaLink can give users one consistent place to
discover sports and participating licensed operators while preserving the legal, financial and operational
responsibilities of each operator.
End of specification

## Consolidated cross-platform requirements (Appendix C)

APPENDIX C — FULL BETTING & GAMING MODULE
SPECIFICATION
C1. Product placement and user experience
The user's latest placement decision is that Betting should be discoverable as one icon/action in the Social Feed
experience and that betting operators should also be listed under the Financial Institutions area. These are two
discovery surfaces for the same dedicated Betting & Gaming domain. The Social Feed remains the first screen when
the app opens; the betting icon is a shortcut, not a replacement for the feed and not a persistent full-screen takeover.
The Financial Institutions listing is an operator discovery and information surface. It must clearly distinguish a betting
operator from a bank, lender, insurer or payment provider.
The betting experience itself should be a complete, dedicated module rather than a superficial link directory. It should
have its own navigation, eligibility gate, operator/market discovery, event pages, odds display, bet slip, wager
confirmation, account activity, settlement history, responsible-gambling controls, support and compliance flows. The
module can be visually integrated with BidhaaLink but must preserve clear separation of data, permissions, records
and regulated responsibilities.
C2. One BidhaaLink account does not mean one unrestricted betting account
Users should use their existing BidhaaLink sign-in rather than create a second general-purpose platform identity.
Before entering a betting journey, the system must perform the required age and identity checks, location/jurisdiction
checks, sanctions/AML screening where applicable, consent and operator-specific account linking. A user who is not
eligible must not be able to access wagering functions. Minors must never be able to use betting features, and the
system must not rely only on a date-of-birth field typed by the user where stronger age assurance is legally required.
The identity layer should issue a scoped authorization token to the betting module or approved operator. Do not
expose the user's full BidhaaLink account credentials to operators. Use OAuth/OIDC or another approved federation
protocol where supported, with short-lived tokens, audience restrictions, consent, revocation and audit logging. If an
operator cannot support secure federation, use a compliant handoff and clearly explain that the operator may require
its own account registration. Do not promise universal single sign-on where partner systems do not support it.
C3. Two operating models and phased recommendation
Model 1 — Operator directory and authorized integration: BidhaaLink lists independently licensed operators, their
permitted products, responsible-gambling information and official entry points. Where a formal agreement and
authorized API exist, BidhaaLink may support approved account linking, event/odds feeds, bet-slip handoff,
transaction status or other permitted capabilities. The operator remains responsible for the licensed wagering activity,
odds, accepting bets, settlement and payout unless contracts and licences explicitly allocate another role.
Model 2 — BidhaaLink as a betting operator: BidhaaLink itself offers wagering, accepts bets, manages odds or
markets, holds/controls betting balances, settles wagers and pays winnings. This is a materially different regulated
business. It requires a full legal and licensing assessment, suitable corporate structure, capital and operational
controls, approved systems, compliance staff, responsible-gambling arrangements, financial controls and regulator
engagement. A software platform or third-party integration does not automatically exempt BidhaaLink from operator
obligations.
Recommended sequence: begin with legal and commercial feasibility for a directory/authorized integration model; do
not enable real-money wagering until the operating role, licences, partner permissions, technical controls and user
protections are confirmed. A future hybrid model may be considered only after the first model is lawful and
operationally proven.
C4. Operator onboarding and Financial Institutions listing
Each operator record should include legal entity name, trading name, operating country, regulator/licence authority,
licence identifier and status, permitted product scope, official domains/apps, customer support contacts,
responsible-gambling links, privacy notice, terms, payment methods, complaints route, integration capabilities and

last verification date. Licence claims must be verified from authoritative sources and rechecked on a schedule.
Expired, suspended, revoked or unverified operators must be removed from active wagering discovery or clearly
blocked pending review.
The Financial Institutions area should use a distinct 'Betting & Gaming Operators' subcategory, not mix operators into
banks or savings institutions. Users should be able to filter by jurisdiction, permitted product, licence status and
integration availability. Sponsored placements must be labelled. Listing must not imply BidhaaLink endorsement or
guarantee of an operator's solvency, fairness or safety.
C5. Betting product categories
Possible operator-provided categories, subject to the exact local licence and legal rules, include sports betting
(football, basketball, tennis and other permitted sports), horse racing, esports and casino-style games. Do not
assume all categories are legal under every licence or in every country. Each market/category must be enabled only
after checking operator permissions, local law, age restrictions, advertising rules and technical requirements. Virtual
sports, live betting, lotteries, fantasy contests and peer-to-peer wagering each require separate legal classification
rather than being presumed covered.
C6. Core user journeys
1. Discovery: user taps the Betting icon in the feed navigation/shortcut area or opens Financial Institutions → Betting &
Gaming Operators. The user sees an eligibility notice before entering restricted features.
2. Eligibility: the platform checks age, jurisdiction, account status and any applicable self-exclusion or restriction flags.
Where an operator must perform its own checks, the handoff must preserve the operator's responsibility and explain
the additional step.
3. Operator selection: user reviews operator identity, licence status, supported markets, terms, responsible-gambling
tools and whether the integration is a direct API connection or an external handoff.
4. Event and market discovery: the user views only authorized, current operator data. Show provider, timestamp,
market status and any suspended/changed odds state. Do not invent odds or display stale data as live.
5. Bet slip: selections, stake, potential return calculation, applicable limits, market rules and operator identity are
clearly displayed. The user must explicitly confirm before any wager is submitted.
6. Submission: the operator or licensed platform returns a definitive accepted/rejected/pending status with a
transaction reference. Never display 'bet placed' until confirmed by the responsible operator/system.
7. Settlement: outcomes, voids, partial settlements, corrections, disputes and payouts are reflected from the
authoritative operator record. Preserve transaction history and reconciliation evidence.
8. Account history: show deposits, withdrawals, stakes, accepted bets, settled bets, cancellations, adjustments,
operator references and responsible-gambling actions, subject to privacy and legal retention requirements.
C7. Betting module functional areas
• Operator directory and licence verification registry.
• Event and competition catalogue.
• Odds/market feed adapter with timestamp, source and suspension handling.
• Bet slip and explicit wager confirmation.
• Operator account linking and secure handoff.
• Transaction status and settlement reconciliation.
• Deposits/withdrawals only through authorized providers and compliant operator flows.
• User account activity and statements.
• Responsible-gambling centre and self-exclusion controls.
• Customer support, complaints and dispute handoff.
• Fraud, AML and account-takeover monitoring as legally required.
• Operator administration, compliance evidence and audit logs.
C8. Wallet and financial boundaries

Do not assume the main BidhaaLink wallet should hold betting funds. A betting balance may be held by the licensed
operator or a separately authorized financial provider. If BidhaaLink provides a wallet interface, it should display
authoritative balances via secure API and clearly identify the custodian. Do not commingle betting funds with
marketplace, business or other platform funds. No deposit, withdrawal, stored value, escrow or payout function
should be enabled without legal review, provider authorization, segregation/safeguarding arrangements,
reconciliation, refund/chargeback handling and clear user disclosures.
C9. Responsible gambling requirements
Provide prominent, accessible responsible-gambling controls, including deposit limits, wager/spend limits where
supported, loss limits where supported, session/time reminders, cooling-off periods, temporary account breaks and
self-exclusion. Users should be able to find help resources without navigating through promotional screens. Do not
use push notifications or feed ranking to pressure users to return after losses. Do not target vulnerable users, minors
or self-excluded users with gambling promotions. Where a self-exclusion request applies across operators or
jurisdictions, implement it only to the extent legally and technically supported, explain its scope and avoid implying a
universal block if it is not universal.
C10. Privacy and social separation
Betting activity must be private by default. Do not publish bets, winnings, losses, deposits, withdrawals, operator
choices or betting habits to the Social Feed, public profile, contacts or business analytics. Do not infer or expose
sensitive gambling behavior for advertising. Social posts about betting should be subject to applicable advertising and
age restrictions. The feed must not recommend betting content to minors or users who have opted out or are
self-excluded. A user may voluntarily share a permitted public post, but the sharing flow must clearly disclose what
information becomes public and must never default to sharing private transaction data.
C11. Security, fraud and compliance controls
Use least-privilege access, encryption in transit and at rest, MFA for privileged operator/admin accounts, short-lived
credentials, signed webhook validation, replay protection, idempotent transaction processing, rate limits, anomaly
detection, account-takeover defenses, immutable audit events and monitored secrets. Separate betting records from
unrelated platform records using domain boundaries and data-access policies. Ensure support agents cannot alter
wager outcomes or financial records. High-risk actions require dual control and review.
The compliance design must be jurisdiction-aware and include operator licence checks, age assurance, customer
due diligence where required, AML/suspicious activity workflows where applicable, sanctions screening where
applicable, advertising restrictions, complaints handling, record retention, regulator reporting and data-protection
obligations. Determine the exact requirements with qualified counsel and the relevant regulator before
implementation.
C12. Integration contracts and technical architecture
Create a Betting & Gaming domain package with its own API, database schema, permission namespace, event log,
operator adapter interface and test suite. Shared Kernel services may provide identity, consent, notifications, fraud
signals, audit, search, media and secure configuration, but the betting domain owns operator records, eligibility
decisions, integration status, event/market references, bet-slip state, wager references, settlement records and
responsible-gambling preferences where legally appropriate.
Every operator adapter must declare supported capabilities and data freshness. Use typed contracts for operator
profile, licence evidence, event, market, odds quote, bet submission, submission result, settlement, balance snapshot
and responsible-gambling actions. Store external operator IDs and timestamps. Validate webhook signatures and
event ordering. Use idempotency keys for any action that can create a wager or move money. Reconcile local status
against authoritative operator records and flag mismatches for human investigation.
C13. Data model candidates
Candidate entities include BettingOperator, OperatorLicence, OperatorJurisdiction, OperatorProductPermission,
OperatorIntegration, UserBettingEligibility, OperatorAccountLink, BettingEvent, BettingMarket, OddsSnapshot,

BetSlip, BetSlipSelection, WagerSubmission, WagerStatusEvent, SettlementRecord, BettingTransactionReference,
ResponsibleGamblingSetting, CoolingOffPeriod, SelfExclusionRecord, ComplianceCase and BettingAuditEvent.
These are design candidates, not final schema names; finalize through data modeling and legal review.
C14. Roles and permissions
Roles may include platform user, eligible betting user, operator administrator, operator compliance officer, platform
betting operations, platform compliance reviewer, customer support, fraud analyst, auditor and system integration
service. Separate operator tenant data. Platform staff must not gain access to private wagering details merely
because they can moderate social content. Financial adjustments, licence changes, operator activation and
compliance overrides require specific permissions, dual control where appropriate and immutable audit records.
C15. Monetization and conflicts of interest
Potential commercial models include a fixed listing fee, software/integration fee or legally permitted referral/marketing
arrangement with licensed operators. Revenue share tied to wagering volume or losses can create conflicts of
interest and may be prohibited or tightly regulated; do not assume it is lawful. Commercial contracts must not
influence neutral operator status labels, licence checks, complaints handling, user protections or feed ranking.
Sponsored operator placements must be clearly labelled and must not override licence or eligibility restrictions.
C16. Acceptance criteria before any public launch
No real-money betting launch until all of the following are evidenced: (1) legal opinion on BidhaaLink's precise role;
(2) required licences/approvals or a documented lawful third-party referral/integration basis; (3) signed operator
agreements; (4) verified operator licence and product permissions; (5) independent security review; (6) tested age
and jurisdiction controls; (7) responsible-gambling controls; (8) tested privacy separation from social feed; (9)
financial reconciliation and transaction integrity; (10) incident, complaints and dispute processes; (11) approved
advertising and marketing controls; (12) support and compliance staffing; and (13) documented regulator reporting
and retention requirements.
C17. Phased implementation prompts
Phase 1 — Regulatory and business feasibility: map jurisdictions, regulator roles, legal entity, licence categories,
permitted products, advertising rules, data obligations and operator partnership model. Deliver legal questions
register and no-go conditions.
Phase 2 — Read-only operator directory: create Financial Institutions → Betting & Gaming Operators, licence
evidence records, status checks, public profiles, responsible-gambling information and complaint links. No wagering,
wallet or odds execution.
Phase 3 — Social Feed entry point: add a restricted Betting icon/shortcut that routes through eligibility checks; add
feed policy and recommendation exclusions for minors and restricted users. No gambling promotions in the general
feed by default.
Phase 4 — Secure identity federation: implement operator linking/handoff using scoped authorization, consent,
revocation, audit and fallback when SSO is unsupported.
Phase 5 — Read-only event/market integration: show only verified, fresh operator-provided events and odds with
source/time labels, stale-data handling and market suspension.
Phase 6 — Bet-slip and wager integration: only after legal approval, operator contracts and test environment access.
Implement idempotent submission, explicit confirmation, status reconciliation, settlement and dispute flows.
Phase 7 — Financial and responsible-gambling controls: integrate approved deposit/withdrawal flows, spending limits,
cooling-off, self-exclusion, statements and reconciliations. Do not custody funds without authorization.
Phase 8 — Production readiness: independent penetration test, compliance sign-off, operational runbooks, support
staffing, monitoring, incident response, regulator obligations and controlled rollout.
C18. Non-negotiable rules

• No minors may access betting functions.
• No unlicensed operator may be presented as eligible for wagering.
• No live odds or accepted bet may be fabricated or displayed without authoritative confirmation.
• No betting funds may be mixed with unrelated platform funds.
• No private betting activity may be published to social profiles or feeds by default.
• No gambling promotion may target minors, self-excluded or vulnerable users.
• No BidhaaLink account federation may bypass an operator's legal duties.
• No real-money launch before licensing, agreements, compliance, safety and security gates pass.
C19. Open decisions to resolve before build
The following remain unresolved and must not be guessed: launch countries; whether BidhaaLink is only a
directory/referral platform, an authorized technology provider or a licensed operator; which operators will partner;
which sports and gaming products are permitted; whether any single-sign-on API is available; who holds funds; who
is responsible for KYC/AML; applicable licence conditions; permitted advertising; and the lawful commercial model.
Record each decision, evidence and approval in the architecture decision log.

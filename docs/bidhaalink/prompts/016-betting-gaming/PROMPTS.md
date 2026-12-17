# 016 — Betting & Gaming implementation prompts

> **Precondition:** Complete Documents 001 and 002 and the Social Feed/Financial Institutions integration points first. Read [016 — Betting & Gaming](../../016-betting-gaming.md) before each prompt. Copy and run only one numbered prompt at a time. Stop if its KPI gate fails.
>
> **Shared rule for every prompt:** Use the existing BidhaaLink account and Kernel contracts; never create a second general-purpose BidhaaLink identity. Keep operator accounts, credentials, betting funds, wagers, and private activity separate. Do not claim a licence, partner, provider, or live integration without evidence. Real-money capabilities remain disabled until legal, partner, safety, and security gates are approved.

## Prompt 1 — Regulatory and product feasibility

**Copy-ready task**

You are implementing BidhaaLink Document 016, Prompt 1. Read Documents 001, 002, and 016, inspect the current repository and preserve existing decisions. Do not implement wagering or payment functionality. Produce a jurisdiction and operating-model decision register covering BidhaaLink as directory/referral provider, authorized technology provider, or licensed operator; permitted products; age assurance; operator responsibilities; advertising; privacy; AML/KYC where applicable; complaints; retention; payment custody; and required approvals. For each item record evidence needed, accountable approver, blocking status, and a no-go condition. Treat all jurisdiction-specific conclusions as unresolved until verified by qualified counsel or the relevant authority.

**Expected output:** a decision register and requirements-to-gate matrix under the project’s established docs/decisions structure.

**KPI / acceptance:** 100% of Appendix C open decisions are listed; every regulated capability has an explicit “disabled until approved” state; zero legal claims are presented as verified without evidence. Tests/checks: validate links and required fields in the register. **STOP.**

## Prompt 2 — Domain boundary and data contracts

**Copy-ready task**

Implement Prompt 2 only. Follow the repository architecture and define a Betting & Gaming domain boundary (use `packages/domains/betting` only if that is the approved location). Specify domain-owned records and typed contracts for operator, licence evidence, jurisdiction, product permission, integration capability, eligibility decision, operator-account link, event, market, odds snapshot, bet-slip selection, wager reference, settlement reference, responsible-gambling restriction, and audit event. Reuse Kernel identity, consent, authorization, security, search, notification, and audit contracts; do not make those packages depend on betting. Do not build real wager submission.

**Expected output:** domain contract/schema and boundary tests; record unresolved fields in the decision log.

**KPI / acceptance:** 100% of listed concepts have an owner and data classification; dependency checks show no Kernel-to-betting import; unauthorized domain access tests pass; no betting funds are represented as a BidhaaLink wallet balance. **STOP.**

## Prompt 3 — Shared-account entry points and eligibility shell

**Copy-ready task**

Implement Prompt 3 only. Add the Betting & Gaming shortcut to the Social Feed and a distinct “Betting & Gaming Operators” listing under Financial Institutions, both linking to the same module and preserving a return path to Feed. Reuse the current signed-in BidhaaLink user; do not add separate platform registration. Put an eligibility checkpoint before restricted betting pages and actions. Until a verified eligibility service exists, expose only public information and an explicit unavailable/restricted state—never approve users using a frontend-only check.

**Expected output:** both routes, shared navigation behavior, accessibility coverage, and route/authorization tests.

**KPI / acceptance:** 2 of 2 entry points resolve to the same module; 100% of restricted routes deny when eligibility is missing, denied, or stale; no duplicate BidhaaLink account is created. **STOP.**

## Prompt 4 — Operator directory and licence evidence

**Copy-ready task**

Implement Prompt 4 only. Build the read-only operator directory and profile pages. Include legal/trading name, jurisdiction, regulator, licence identifier/status, permitted products, official domains, support, terms, privacy notice, responsible-gambling links, integration type, verification date, and complaint path. Distinguish verified facts from pending/unverified claims; expired, suspended, revoked, or unverified operators must not appear eligible for wagering. Keep sponsored placement clearly labelled and unable to override status or eligibility. Seed only visibly marked test data unless authoritative production evidence is provided.

**Expected output:** operator/profile API and UI, admin review state, and unit/integration tests.

**KPI / acceptance:** 100% of required profile fields have validation or an explicit unknown state; ineligible operators cannot be selected for wagering; test fixtures cannot be mistaken for real partners. **STOP.**

## Prompt 5 — Identity federation, consent, and eligibility service

**Copy-ready task**

Implement Prompt 5 only. Design operator linking around scoped, short-lived, audience-restricted authorization and explicit consent/revocation. Use an approved OAuth/OIDC or equivalent integration only when the partner supports it; otherwise use a disclosed official handoff. Never pass BidhaaLink passwords, session cookies, recovery codes, or unrestricted profile data to an operator. Evaluate age assurance, jurisdiction, account state, consent, self-exclusion/restriction, and operator-specific checks server-side before enabling regulated actions. A typed date-of-birth field alone is not sufficient where stronger assurance is required.

**Expected output:** federation/handoff contract, eligibility decision service, consent/revocation behavior, and negative tests.

**KPI / acceptance:** 100% of operator tokens are scoped and expire; revoked links stop authorizing access; tests prove missing/stale/denied eligibility blocks restricted actions; no full BidhaaLink credentials leave the platform. **STOP.**

## Prompt 6 — Authorized sports-data adapter

**Copy-ready task**

Implement Prompt 6 only. Add a read-only adapter interface for an authorized sports/event data provider. The contract must expose provider identity, capability support, event/competition identifiers, timestamps, freshness, and errors. Keep credentials in the approved secrets manager and redact them from logs. If provider authorization or credentials are absent, implement a clearly labelled local test fixture and an honest unconfigured state—not a fake live feed. Respect provider terms and data rights.

**Expected output:** typed adapter, fixture adapter, validation, freshness policy, and tests for timeouts, malformed input, and unavailable credentials.

**KPI / acceptance:** every event payload has source and timestamp; stale/unavailable feed data is never labelled live; 100% of adapter failure tests return explicit errors; zero secrets appear in code or logs. **STOP.**

## Prompt 7 — Sports, competitions, and event discovery

**Copy-ready task**

Implement Prompt 7 only. Build discovery by sport → competition → event using authorized or clearly marked test data. Reuse shared search, location, favourites, localization, and navigation services. Event cards must show event identity, local start time, status, source, and freshness where supplied. Search and filters must not imply complete coverage when the provider catalogue is partial. Keep real sporting events distinct from virtual/simulated events.

**Expected output:** browse/search routes, accessible event cards and filters, fixtures, and component/API tests.

**KPI / acceptance:** all fixture events are discoverable by their supported filters; stale or incomplete catalogue state is disclosed; keyboard and screen-reader checks pass for primary navigation and event selection. **STOP.**

## Prompt 8 — Match centre, markets, and odds freshness

**Copy-ready task**

Implement Prompt 8 only. Build event match-centre views and read-only operator market display. Each quote must identify the operator/provider, event and market mapping, price, timestamp, and status. Hide or disable suspended, expired, malformed, mismatched, or stale quotes. Never silently substitute an operator’s market or imply a displayed price remains valid. Live score, clock, statistics, and live markets require authorized data and freshness handling.

**Expected output:** match-centre UI, market/quote API, freshness rules, and tests for suspension, expiry, provider disagreement, and mapping errors.

**KPI / acceptance:** 100% of displayed quotes expose source and time; 100% of stale/suspended fixtures are non-selectable; no mismatched operator mapping is accepted. **STOP.**

## Prompt 9 — Non-binding selection slip

**Copy-ready task**

Implement Prompt 9 only. Add a selection slip that collects selections for review without placing a wager. Show event, competition, market, outcome, operator, displayed price, status, and applicable terms. If an authorized operator allows an indicative stake preview, show its limits and clearly state that final price, eligibility, deductions, and acceptance are determined by that operator. Do not store a stake as a transaction or display “bet placed.” Validate selections again when reopening the slip.

**Expected output:** slip state contract and responsive UI with tests for stale, changed, suspended, and removed selections.

**KPI / acceptance:** 100% of selections remain bound to their original operator; invalid selections cannot proceed; no wager/transaction record or accepted status is created by this prompt. **STOP.**

## Prompt 10 — Operator handoff and return

**Copy-ready task**

Implement Prompt 10 only. Build a safe handoff to an operator’s verified official destination. Allowlist and validate domains; prevent open redirects and silent operator switching. Clearly name the receiving operator and disclose any data shared. Include a safe return route and correlate the handoff for support/audit without logging unnecessary personal or betting details. A handoff is not a wager submission or acceptance. Do not add embedded execution unless the operator agreement and legal approval are documented.

**Expected output:** handoff service/UI, destination validation, consent/disclosure flow, and redirect-abuse tests.

**KPI / acceptance:** 100% of accepted destinations match verified configuration; invalid/untrusted destinations are rejected; tests prove the selected operator cannot silently change; no “accepted bet” state is possible from a redirect. **STOP.**

## Prompt 11 — Responsible-gambling controls

**Copy-ready task**

Implement Prompt 11 only. Provide a prominent, accessible protection centre for applicable limits, reminders, cooling-off, temporary breaks, self-exclusion, opt-outs, and help resources. Respect the operator’s and jurisdiction’s authoritative restrictions. Where cross-operator blocking is not legally and technically supported, explain exact scope rather than promising a universal block. Ensure promotions and feed recommendations exclude minors, self-excluded users, and other restricted groups according to approved policy. Do not design recovery paths that bypass restrictions.

**Expected output:** control UI/contracts, policy integration points, and tests for active restrictions and re-entry attempts.

**KPI / acceptance:** 100% of restricted test accounts are blocked from regulated actions and promotional targeting; every control displays its scope/status; no bypass route is found in route/API tests. **STOP.**

## Prompt 12 — Privacy and account activity

**Copy-ready task**

Implement Prompt 12 only. Keep betting activity private by default. Define access-controlled operator links, account activity, authorized bet records, and transaction references. Never publish bets, wins/losses, deposits/withdrawals, operator choices, or gambling habits to public profile, Social Feed, contacts, or unrelated business analytics. Any optional user sharing must be an explicit, informed, separate action and must never include private transaction data by default. Use retention/export/deletion rules approved for the applicable jurisdiction.

**Expected output:** privacy/data-flow documentation, endpoint authorization, and tests for cross-user, public-profile, feed, and analytics isolation.

**KPI / acceptance:** zero betting records are visible to an unauthorized user or general feed/index; every retained field has purpose and retention status; optional sharing defaults off. **STOP.**

## Prompt 13 — Operator administration and audit

**Copy-ready task**

Implement Prompt 13 only. Add role-scoped operator onboarding, licence evidence review, activation/suspension, integration health, and compliance case workflows. Require separation of duties and dual review for high-risk changes where policy requires it. Record actor, reason, target, time, prior/new state, and correlation ID in an append-only audit trail. Secrets remain references to the secret manager; never render raw integration credentials in admin screens. Support staff cannot alter wager outcomes or financial records.

**Expected output:** admin workflows, permission matrix, audit event tests, and secret-redaction tests.

**KPI / acceptance:** 100% of privileged admin actions are permission-checked and audited; support roles cannot change financial/outcome state; no raw credential is readable from API/UI/logs. **STOP.**

## Prompt 14 — Virtual, live, and gaming products

**Copy-ready task**

Implement Prompt 14 only as capability flags and read-only product classification. Keep live betting, virtual sports, esports, casino, lotteries, fantasy contests, and peer-to-peer wagering disabled by default. Each product type requires its own legal classification, operator permission, data rights, provider contract, age/jurisdiction rules, and responsible-gambling review. Visually identify simulated events and never mix them with real sporting events. Do not implement a game or real-money action without the signed approvals recorded in the decision register.

**Expected output:** product-capability registry, disabled-by-default configuration, and tests proving absent approvals keep each capability off.

**KPI / acceptance:** all unapproved product flags resolve disabled; zero simulated events are labelled real; tests prove API and UI denial when permission or jurisdiction is missing. **STOP.**

## Prompt 15 — Accessible responsive experience

**Copy-ready task**

Implement Prompt 15 only. Complete the responsive Betting & Gaming experience using the shared BidhaaLink design system while preserving its distinct sports theme and persistent return path. On desktop, support sports navigation, central event content, and a compact slip panel. On narrow screens, use a deliberate mobile layout and accessible slip screen/bottom sheet rather than shrinking the desktop columns. Use semantic status text, visible focus, sufficient contrast, scalable type, keyboard operation, and reduced-motion behavior.

**Expected output:** responsive routes/components, accessibility tests, and documented design-system reuse.

**KPI / acceptance:** no horizontal overflow at supported viewport sizes; all primary journeys work by keyboard; automated accessibility checks meet the project threshold with zero critical/serious violations. **STOP.**

## Prompt 16 — Support, disputes, and operations

**Copy-ready task**

Implement Prompt 16 only. Provide clear operator support, complaint, and dispute handoffs. Show who is responsible for odds, wager acceptance, settlement, funds, and resolution for each integration. Add operational health signals for feed freshness, handoff failures, webhook verification, reconciliation mismatches, and provider outages. Define escalation and evidence access without broadening support permissions. Preserve a clear unavailable/degraded state during outages.

**Expected output:** support pathways, operational dashboards/alerts, runbooks, and tests for outage and reconciliation mismatch states.

**KPI / acceptance:** every user-visible failure has an owner and next step; 100% of high-severity mismatch/outage fixtures raise the configured alert; support access remains least-privilege. **STOP.**

## Prompt 17 — Security and end-to-end verification

**Copy-ready task**

Implement Prompt 17 only. Exercise the complete permitted journey from both entry points through eligibility, operator discovery, read-only event/market review, selection, and authorized handoff/return. Test identity federation boundaries, unauthorized access, CSRF/redirect protections, webhook signatures/replay handling where applicable, rate limits, privacy isolation, admin roles, and failure recovery. Use test providers only. Do not run real wagering or payments in production. Record any penetration/security review as pending unless actually completed by an authorized reviewer.

**Expected output:** focused unit, integration, end-to-end, security regression suites and an evidence report.

**KPI / acceptance:** all defined journeys and negative tests pass; zero critical/high unresolved findings for launch; no production money movement or wager placement occurs in tests. **STOP.**

## Prompt 18 — Release and regulated launch gate

**Copy-ready task**

Implement Prompt 18 only. Prepare a launch-readiness matrix covering legal opinion on BidhaaLink’s role, licences/approvals or lawful referral basis, signed operator contracts, independently verified operator permissions, age and jurisdiction checks, responsible-gambling controls, privacy separation, financial reconciliation where applicable, complaints/disputes, advertising review, support staffing, security review, monitoring, recovery, retention, and regulator obligations. Use evidence links and named approvers. If any prerequisite is missing, keep all affected regulated features disabled and prepare a limited read-only release plan instead.

**Expected output:** signed-off release checklist, feature-flag matrix, rollback plan, and unresolved-decision list.

**KPI / acceptance:** 100% of mandatory gates have dated evidence and an accountable approver before any real-money launch; otherwise 0 regulated wagering capabilities are enabled. The report must clearly say “not approved to launch” when a gate is incomplete. **STOP.**

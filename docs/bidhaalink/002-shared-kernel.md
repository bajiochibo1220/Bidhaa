# 002 — Shared Kernel

> **Role:** Define the shared platform foundation used by the web app, future mobile apps, Social Feed, and all sector domains. This is a target specification, not evidence that these services exist.
>
> **Read first:** [001 — Full platform definition](001-platform-definition.md) and [001 — Repository architecture](001-repository-architecture.md). Then execute the source prompts in `prompts\002-shared-kernel\` one at a time.

## 1. Kernel mission

The Kernel is the small set of stable, reusable capabilities that lets BidhaaLink behave as one platform rather than a collection of unrelated sector apps. It owns shared contracts and cross-cutting infrastructure. It does not own every sector’s business rules, nor does it mean every sector may read or write every user record.

Every Kernel capability must have:

- a defined owner, API, data classification, permissions, and failure behavior;
- a domain-neutral contract with explicit versioning and compatibility rules;
- focused unit and integration tests, including unauthorized and invalid-input cases;
- audit and observability appropriate to the sensitivity of the operation;
- a documented boundary showing which domain data is intentionally not shared.

Domains consume Kernel contracts. The Kernel must not import or depend on a domain implementation. No domain should create a competing identity, consent, notification, audit, search, or security subsystem.

## 2. Shared identity and account model

### One person, one BidhaaLink identity

The identity service represents a human’s platform-level account once. The stable internal user identifier is the common subject for permitted activity across Feed, Directory, Profile, AI, Favourites, Handoffs, and eligible domain experiences. Authentication proves control of an account; it does not itself grant access to every domain or disclose every account attribute.

A person may hold multiple roles (for example, student and business owner) under one identity. Roles are contextual grants, not alternate accounts. Organization ownership, staff membership, delegated authority, verification evidence, scope, expiry, suspension, and revocation are modeled separately from the human login.

### Authentication is not authorization

- Authentication establishes the user or service identity.
- Authorization checks the requested action, resource, role, organization membership, jurisdiction, consent, and current restrictions.
- Consent records the purpose, data, recipient, scope, time, and revocation state for a permitted disclosure.
- A domain must deny by default if required identity claims or policy inputs are missing, stale, or unverifiable.
- Staff accounts require narrowly scoped roles, strong authentication, separation of duties, and auditable access.

Use short-lived, audience-restricted credentials between services. Do not send passwords, recovery codes, full identity documents, or unrestricted profile data to domains or external partners. Account recovery and high-risk account changes require fresh authentication and independently verified existing factors; a newly supplied phone number or email address is not proof of ownership.

### Domain and operator identities remain distinct

The shared account is not a shared business account, bank account, health record, school record, or gambling account. Each domain owns its authorization and data-access policy. For Betting & Gaming, the BidhaaLink identity is used to sign in, while eligibility, operator-account linkage, betting records, balances, and operator-specific duties remain separately controlled. Operators receive only approved, scoped claims through supported federation or a disclosed handoff; BidhaaLink credentials are never forwarded.

## 3. Kernel capability catalogue

| Capability | Kernel responsibility | Boundary / non-goal |
|---|---|---|
| Identity and sessions | Account lifecycle, authentication contracts, secure sessions, recovery, and service identities | Does not automatically authorize access to sector data |
| Roles and permissions | Policy primitives, scoped grants, organization membership, delegation, expiry, and revocation | Sector eligibility and business rules remain in the owning domain |
| Consent and privacy | Consent capture/revocation, purpose-bound disclosure, data classification, export/deletion workflows | A consent record does not replace a legal basis or domain policy |
| Security Vault | Secret references, encryption helpers, privileged-action controls, session/device security hooks | No secrets in source, frontend bundles, ordinary logs, or plaintext admin views |
| Audit | Append-only security and administrative event contracts, actor/resource/time/correlation fields | Audit events do not become general user tracking or public analytics |
| Notifications | User preferences, templates, delivery adapters, deduplication, and delivery status | Domains choose lawful triggers; marketing is not silently enabled |
| Inbox and messaging | Conversation identity, authorization hooks, attachments policy, moderation and retention hooks | Domain-sensitive content is not exposed to unrelated staff or domains |
| Search and aggregation | Shared query contracts, indexing lifecycle, visibility and freshness filters | Only approved public/discoverable fields are indexed |
| Location | Shared, permission-aware location and hierarchy contracts | Precise location is not made public by default |
| Media | Upload authorization, validation, metadata, accessible delivery and CDN/provider adapter contracts | Private or sensitive uploads do not become public through shared defaults |
| Navigation and design system | Shared shell, routes, tokens, accessible components, loading/error/empty states | Domains may theme their experience without forking identity or accessibility rules |
| AI and plain language | Provider abstraction, source-grounded retrieval, disclosures, evaluation, privacy and escalation hooks | No autonomous high-stakes decisions or unsupported professional advice |
| Matching and recommendations | Explainable candidate retrieval, consent-aware signals, exclusions and ranking interfaces | No discriminatory or opaque eligibility decisions; domain policy owns final eligibility |
| Favourites | User-owned saved references and visibility controls | Saving an item does not create a transaction or disclose it publicly |
| Handoffs | Verified external destinations, consent/disclaimer capture, safe return context and click audit | A handoff is not an assertion that the external service accepted a request |
| Calendar | Shared event/reminder contracts, time zones, preference and notification hooks | Domain-specific event rules and protected schedules remain isolated |
| Anchor and quote engine | Cross-category context and quote orchestration interfaces | No quote is a binding offer unless the responsible provider confirms it |
| Wallet and payments | Provider adapter contracts, payment state, idempotency, ledger/reconciliation patterns | No custody, stored value, escrow, split settlement, or cross-domain commingling without legal and provider authorization |
| Time-Bank | Separate promotional visibility entitlements, lifecycle and audit | Entitlement time is not a money balance and is not a gambling stake |
| Trust and safety | Reports, moderation/case interfaces, restrictions, escalation and policy hooks | Each domain must supply its own content and risk policy |
| Localization and configuration | Locale, currency, time-zone, jurisdiction and feature-flag contracts | A locale choice does not prove legal eligibility |
| Observability and operations | Health, metrics, traces, structured logs, alerts, backup/recovery hooks | Sensitive data and credentials must be redacted |

This list consolidates the original Kernel capabilities and later cross-cutting additions. If implementation reveals overlapping or conflicting service ownership, record the decision before creating a second source of truth.

## 4. Money, balances, and entitlements

The phrase “one platform wallet” in early concept material must not be interpreted as permission to combine all funds. Implement a shared payment integration pattern and reconciliation model, not one universal spendable balance.

- Money, payment state, and promotional entitlements are different concepts and must use distinct types and records.
- A payment request is not a settled payment. Use authoritative provider confirmation, idempotency, replay protection, and reconciliation.
- Never store raw payment-card security codes.
- Do not enable custodial balances, deposits, withdrawals, escrow, split settlement, or payouts without an approved legal basis and authorized provider.
- Betting funds, operator balances, wagers, and settlements are operator-owned or held by an explicitly authorized provider. Do not mix them with marketplace or business funds.
- Record currency, owner/custodian, source, status, timestamps, external references, and reversals. Do not display a balance without authoritative provenance.

## 5. Data and integration boundaries

Classify information as public, internal, personal, or sensitive. Every API and event must state its owner, caller, purpose, permitted fields, retention, and audit behavior. External integrations receive only the minimum fields needed for the approved contract. Internal database access is never granted to an external partner.

Shared services publish versioned typed contracts. Domains may add domain-owned records and policies, but they must not copy Kernel records into competing tables or bypass Kernel authorization. Webhooks must be authenticated, replay-safe, idempotent where they change state, and reconciled with the authoritative provider when appropriate.

Keep high-sensitivity data private by default. In particular, health, financial, identity-verification, and betting activity must not leak into public profiles, general feed ranking, unrelated analytics, or broad staff views. Access for support, fraud, compliance, and administrators must be purpose-limited and audited.

## 6. Required integration behavior

1. A user signs in once through BidhaaLink and reaches the Social Feed as the normal entry experience.
2. A domain receives the stable user subject and only the claims it needs.
3. Before any sensitive action, the domain evaluates its own policy, current consent, account status, eligibility, and restrictions.
4. Domain-owned data remains behind the domain API and its authorization checks.
5. Notifications, search, audit, and other Kernel calls use explicit contracts and return observable errors.
6. External handoffs make the recipient and data being shared clear, capture any required consent, and offer a safe return path.
7. Revocation, account closure, organization membership changes, and restrictions propagate to relevant services with tested, bounded delay and an auditable result.

## 7. Quality and acceptance KPIs

Document 002 is ready to exit only when all source prompts pass and evidence demonstrates:

- **Identity:** every shipped domain uses the same BidhaaLink person subject; tests prove no duplicate general-purpose identity is created for a domain.
- **Authorization:** 100% of protected Kernel endpoints and sensitive operations have positive and negative permission tests; default-deny behavior is verified.
- **Isolation:** cross-user, cross-organization, and cross-domain unauthorized access tests return no protected data.
- **Consent:** grant, scope, expiry, and revocation behavior is tested for each supported disclosure flow.
- **Payments:** duplicate/replayed event tests do not double-apply state; no success is shown without authoritative confirmation.
- **Security:** zero secrets in source, frontend bundles, or ordinary logs; privileged actions are authenticated and auditable.
- **Reliability:** required CI checks pass; backup/restore and migration procedures are documented and testable before production use.
- **Traceability:** 100% of source requirements map to code, a test, or a decision record. Unapproved features remain disabled and are labelled accurately.

## 8. Source and open decisions

Use the original Kernel prompt files in [`prompts\002-shared-kernel\`](prompts/002-shared-kernel/) as the detailed implementation sequence. The text-normalized source overview is [`002-shared-kernel-source-overview.md`](002-shared-kernel-source-overview.md); the complete original specification is in the [master source PDF](../../BidhaaLink_Complete_Master_System_Document_Nov_2026.pdf).

Do not silently decide jurisdiction, data retention periods, identity proofing provider, account-recovery assurance level, payment custody, or external identity-federation protocols. Record the evidence, approver, decision, affected contracts, and re-review trigger in the architecture decision log.

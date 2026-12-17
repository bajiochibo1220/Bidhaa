# BidhaaLink Shared Kernel Capability Catalogue

## Purpose and status

The Shared Kernel is the reusable contract and infrastructure layer that helps
BidhaaLink behave as one platform. It does not own every sector rule, and it
does not make data or permissions universally shared. This catalogue defines
scope and ownership; it does not claim that a capability is implemented,
operational, licensed, or connected to an external provider.

The original source names 22 Kernel components. The catalogue below preserves
those 22 entries, then maps later cross-cutting requirements to a responsible
Kernel capability or supporting architecture. The detailed implementation
contract remains the [Shared Kernel specification](../bidhaalink/002-shared-kernel.md).

## The original 22 shared components

| # | Original component | Kernel responsibility | Ownership boundary |
|---:|---|---|---|
| 1 | **Identity** | Provide the stable person subject, account lifecycle, authentication and service-identity contracts. | Authentication proves account control; the owning domain still decides authorization and eligibility. |
| 2 | **Consent** | Record purpose-, recipient-, data-, scope-, and time-bounded consent, including revocation and audit hooks. | Consent does not replace a legal basis, domain policy, or required user eligibility. |
| 3 | **Wallet** | Provide namespaced payment-state, provider-adapter, ledger, and reconciliation patterns. | A shared integration pattern is not one universal spendable balance or permission to hold funds, provide escrow, or combine domain balances. |
| 4 | **Inbox** | Provide shared conversation identity, delivery interfaces, and authorization, attachment, moderation, and retention hooks. | A conversation remains scoped to its participants and domain; unrelated staff and domains do not inherit access. |
| 5 | **Notifications** | Provide templates, user preferences, delivery adapters, deduplication, priority, and delivery status. | Domains own lawful triggers and content; marketing is not enabled by default. |
| 6 | **Calendar** | Provide shared event, reminder, time-zone, and scheduling contracts. | A domain owns the rules and protected details for its bookings; external calendar-provider sync is not assumed to be configured. |
| 7 | **Search** | Provide query, indexing-lifecycle, filtering, autocomplete, and freshness contracts across approved categories. | Only approved public/discoverable fields are indexed; search does not grant access to private domain data or guarantee complete coverage. |
| 8 | **Location** | Provide permission-aware location, jurisdiction, hierarchy, and proximity contracts. | Precise or sensitive location is not made public by default; domains define location-specific eligibility and scope. |
| 9 | **Media** | Provide authorized upload, validation, metadata, accessible-delivery, and storage/CDN adapter contracts. | A shared media service does not make private or sensitive uploads public or remove domain retention rules. |
| 10 | **Design System** | Provide shared tokens and accessible interface components, including consistent states and supported presentation modes. | Domains may provide domain-specific workflows and content but must not fork shared accessibility or security behavior. |
| 11 | **Navigation** | Preserve route, history, deep-link, breadcrumb, and return-to-context behavior across the product. | Navigation carries context; it does not authorize access to the destination or report an external action as complete. |
| 12 | **Icons** | Provide a consistent icon vocabulary for common actions, with text labels where meaning needs clarification. | Icons communicate actions; they are not a substitute for accessible names, disclosures, or authorization. |
| 13 | **AI Chatbot** | Provide a context-aware assistant interface, source-grounded retrieval hooks, disclosures, evaluation, and escalation. | The assistant must distinguish sources from generated explanations and must not make unsupported high-stakes decisions or professional claims. |
| 14 | **Matching Engine** | Provide explainable candidate retrieval, ranking interfaces, and notification hooks for cross-category matches. | The domain owns eligibility and final decisions; matching cannot use unauthorized or discriminatory signals. |
| 15 | **Anchor Window** | Preserve the user's active need, requirements, and related-item context while navigating. | Preserved context is not a booking, offer, payment, or permission to expose saved information publicly. |
| 16 | **Quote Engine** | Coordinate cross-category quote requests through typed, versioned provider contracts and retain item-level status. | Providers own their offers and acceptance; estimates and assembled quotes are not binding offers or proof of settlement. |
| 17 | **Audit Log** | Provide append-only security and administrative event contracts with actor, resource, time, and correlation context. | Audit data is purpose-limited evidence, not general user tracking or public analytics. |
| 18 | **Recommendation Engine** | Provide consent-aware recommendation interfaces for feeds and discovery with explainable controls. | Domains own eligibility and safety policy; sensitive attributes and unreviewed content are not unrestricted ranking inputs. |
| 19 | **Favourites** | Store user-owned references to items and provide visibility and retrieval controls. | A saved item is not a transaction, a public endorsement, or a copy of the domain's private record. |
| 20 | **Handoffs** | Manage approved external destinations, labels/disclaimers, any required consent, click audit, and return context. | Opening a handoff does not mean the external service accepted or completed a request; external credentials and records remain external. |
| 21 | **Aggregation** | Provide category-directory composition and shared filtering/sorting contracts for discoverable listings. | Participating domains expose only approved fields and coverage status; aggregation does not claim that every provider is represented. |
| 22 | **Comparison** | Provide consistent side-by-side comparison of compatible, public attributes and a way to save or share a comparison. | Domains define field meaning and freshness; missing or non-equivalent fields must remain visible rather than being inferred. |

These are source component names, not a requirement to build 22 separate
deployable services. Related components may share an implementation while
retaining explicit contracts and ownership.

## Later cross-cutting additions and owners

The later additions below are mapped to a Kernel capability or a named
supporting architecture. A supporting architecture provides standards,
operations, or tooling; it is not automatically a new user-facing module or a
central service that overrides domain authority.

| Later addition | Owner | Responsibility and boundary |
|---|---|---|
| **Time-Bank** | Kernel Time-Bank entitlement capability, using payment-state and audit contracts | Track promotional visibility entitlements and their lifecycle separately from money. Entitlement time is not a wallet balance, stored value, or a betting stake. |
| **Plain-language AI and AI translation** | Kernel AI and plain-language capability, coordinated with Localization | Explain or translate authorized content and disclose AI assistance. Preserve source meaning, mark uncertainty, and require appropriate human review for high-risk translations; locale or translation does not establish legal eligibility. |
| **Security Vault** | Kernel security and secrets-management capability | Provide secret references, encryption and privileged-action hooks. Secrets and sensitive evidence must not appear in source, frontend bundles, ordinary logs, or broad administrative views. |
| **KYB, organization, and professional verification** | Kernel verification contracts with Identity and Roles/Permissions; domain-owned verification policy | Manage verification state and controlled evidence references. The domain defines relevant criteria; a badge must state what was checked and does not guarantee licensing or service quality. |
| **Trust, Safety, and child safety** | Kernel Trust and Safety interfaces, supported by Privacy/Consent and Audit | Provide reporting, moderation cases, restrictions, escalation, appeals, and safety hooks. Domains own content/risk policy; sensitive evidence is separately access-controlled. |
| **Payments, refunds, tax, and reconciliation** | Kernel Wallet and Payments capability with provider adapters and auditable ledger patterns | Track provider-backed transaction states and reconciliation. Provider contracts, legal basis, custody, tax treatment, and domain rules remain explicit prerequisites; no success without authoritative confirmation. |
| **Fraud controls and dispute handling** | Shared risk/dispute interfaces and case-management support; domain-owned policy and outcomes | Share scoped signals and case contracts without exposing unrelated data. Domains define risk thresholds, evidence rules, decisions, timelines, and appeals. |
| **Governance, privacy, and compliance evidence** | Supporting platform governance and decision records, with Kernel Consent/Privacy and Audit | Record owners, decisions, evidence, and review triggers. No Kernel capability can declare blanket legal compliance or replace domain and jurisdiction review. |
| **Internal staff controls** | Kernel Roles/Permissions, Security Vault, and Audit; supporting operations case management | Enforce least privilege, staff authentication, separation of duties, scoped case access, and audit. A job title or super-admin label is not universal data access. |
| **Observability and operations** | Supporting platform observability/SRE architecture, using Kernel operational hooks | Provide health, metrics, traces, structured logs, alerts, and operational status. Redact secrets and sensitive data; each domain owns meaningful service indicators. |
| **Analytics** | Supporting privacy-safe analytics architecture, using consent, audit, and domain event contracts | Measure approved platform and domain outcomes with purpose limitation and appropriate aggregation. Analytics does not grant access to source records or permit sensitive-data leakage into recommendations. |
| **Developer interfaces and APIs** | Supporting API/contract architecture and developer documentation; Kernel owns shared contract conventions | Publish versioned, typed interfaces and compatibility rules. Domain APIs own domain data and authorization; external partners receive only contract-approved fields. |
| **Localization and internationalization** | Kernel Localization and Configuration capability | Provide locale, language, currency, unit, time-zone, address, and jurisdiction context. Domains own terminology and country-specific rules; selecting a locale does not prove eligibility or compliance. |
| **Disaster recovery and business continuity** | Supporting infrastructure/SRE architecture, using Kernel backup and recovery hooks | Define backup, restore, continuity, and recovery exercises. Infrastructure and data owners establish recovery objectives; no recovery capability is claimed until tested. |
| **Accessibility** | Kernel Design System and Navigation, supported by platform quality standards | Provide reusable accessible behavior and verification criteria. Each domain remains responsible for accessible content and its own workflow. |

## Category-to-Kernel dependency rules

1. **Domains consume shared contracts; the Kernel does not consume domains.**
   A sector module may call a versioned Kernel interface. The Kernel must not
   import a sector package, use sector-specific business rules, or query a
   domain's tables directly.
2. **The owner decides domain behavior.** The Kernel supplies generic identity,
   consent, audit, safety, and service contracts. A health, education, finance,
   public-service, or other domain owns its specialist records, eligibility,
   workflows, and policy decisions.
3. **Protected actions require explicit authorization.** A domain uses shared
   identity and permission contracts, then checks its own role, consent,
   eligibility, jurisdiction, and restrictions. Missing or unverifiable inputs
   fail closed. Public discovery may remain available without exposing private
   data.
4. **Use only the capabilities a workflow needs.** Search/aggregation and
   location support discovery; Media supports authorized uploads; Inbox and
   Notifications support permitted communication; Calendar supports scheduling;
   AI and matching are optional and governed. Payment, Time-Bank, and quote
   capabilities are opt-in and remain subject to separate provider, legal, and
   domain approval.
5. **Keep one source of truth for shared concerns.** Domains must not create
   competing identity, consent, permission, notification, audit, search, or
   security stores. Domain-owned data remains behind its domain API and
   authorization policy.
6. **Cross-category flows use explicit contracts.** Comparison, matching,
   recommendations, and quote orchestration exchange only typed, minimum
   necessary fields through shared interfaces or registered adapters. One
   category must not import or directly query another category's internals.
7. **Make failure and revocation observable.** Kernel and domain interfaces
   return explicit errors; they do not silently broaden access or fabricate a
   successful handoff, payment, quote, or delivery. Consent, membership,
   restriction, and account changes propagate through tested, auditable
   contracts.

The dependency direction is:

```text
Shared infrastructure and Kernel contracts
                    ↑ consumed by
       Sector and platform-domain modules
```

For cross-domain activity, a shared orchestration contract may coordinate
domain adapters, but it does not own their underlying records or decisions.
Any exception to these boundaries requires an explicit architecture decision,
security/privacy review, and documented data owner before implementation.

## Source alignment and open decisions

The [source platform definition](../bidhaalink/001-platform-definition.md)
names the original 22 components and later additions. The [Shared Kernel
specification](../bidhaalink/002-shared-kernel.md) consolidates overlapping
components into implementation-oriented capability rows. Preserve both levels
for traceability: the source names remain countable, while implementation may
combine components behind stable contracts.

Provider selection, jurisdiction, retention periods, identity-proofing
methods, payment custody, legal approvals, and external federation protocols
remain decisions for their owners. This catalogue does not resolve or authorize
them.

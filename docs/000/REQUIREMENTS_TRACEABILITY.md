# BidhaaLink Requirements Traceability

## Purpose and status

This matrix maps major source requirements to their responsible working
document and a verification method. It covers the consolidated master source,
Appendices A/B/D, and the supplied Betting & Gaming source at the level of
major features, Kernel components, categories, and cross-cutting additions.

**A mapping is not proof of implementation or acceptance.** The verification
methods below describe evidence required from the owning document or later
implementation; they do not claim those tests have passed. Known incomplete
implementation gates and unavailable source files are listed under
[Unresolved and uncovered requirements](#unresolved-and-uncovered-requirements).

Sources are the [consolidated master PDF](../../BidhaaLink_Complete_Master_System_Document_Nov_2026.pdf),
the [dedicated Betting & Gaming PDF](../../BidhaaLink_Betting_Gaming_Module_Specification.pdf),
their normalized working copies, and the
[source register](SOURCE_REGISTER.md). The repository contains two PDFs, not
the 15 separately named primary PDFs mentioned in the source materials.

## Product and shared experience requirements

| Requirement area | Source | Responsible document | Required verification evidence |
|---|---|---|---|
| Product identity, vision, mission, ten layers, six visible zones, one-person-one-account principle, and product boundaries | Master PDF, legacy Document 000; Appendix B1 | [System Definition](../SYSTEM_DEFINITION.md) | Check the ten layers and six zones are present; review that identity, external-system boundaries, and future-state status are explained without claiming implementation. |
| Individual, professional, business, institution, agency, organization-staff, and platform-staff personas | Master PDF, legacy Document 000; Appendix B1 | [Users and Account Types](USERS_AND_ACCOUNT_TYPES.md) | Each persona has goals, scoped permissions, a journey, and an explicit account/data boundary; test cross-user and cross-organization denial. |
| Search, comparison, contact, application, booking, purchase, quotes, and institutional handoffs | Master PDF, legacy Document 000, Parts 10/15/16; Appendix B4 | [Platform Journeys](PLATFORM_JOURNEYS.md) | For each flow verify entry, action, success, failure, and return paths; external success requires evidence from the responsible provider. |
| Social feed formats, tabs, filters, professional credentials, engagement and commerce actions, sponsored placement, safety and accessibility | Master PDF, legacy Document 000, Part 8; Appendix B3/B7/B8/B11 | [Social Platform Definition](SOCIAL_PLATFORM_DEFINITION.md) | Verify supported cards/actions, sponsorship labels, no purchasable trust/ranking, safety controls, and accessible low-bandwidth journeys. |
| Plain language, preservation of official text, translation, localization, and inclusive access | Master PDF, legacy Document 000; Appendix B11 | [Accessibility and Plain Language](ACCESSIBILITY_AND_PLAIN_LANGUAGE.md) | Compare displayed official text to its source; test keyboard, screen reader, captions, contrast, locale, comprehension, and low-bandwidth conditions. |
| Commercial model, free participation, Time-Bank packages, price authority, refunds, and financial boundaries | Master PDF, legacy Document 000, Parts 10/17; Appendix A/B10 | [Time-Bank and Business Model](TIME_BANK_AND_BUSINESS_MODEL.md) | Verify time entitlements are separate from money; payment confirmation, activation, expiry, sponsorship, cancellation, and refund states are evidence-based. |
| Payout changes, account takeover, impersonation, fraud, recovery, Vault, and privileged staff access | Master PDF, legacy Document 000, Part 11; Appendix A/B7/B9/B10 | [Security Vault Requirements](SECURITY_VAULT_REQUIREMENTS.md) | Walk through unauthorized payout redirection and compromised-email recovery; verify independent factors, notifications, review, audit, and recovery. |
| Privacy, consent, classification, retention, rights, incident response, and jurisdiction review | Master PDF, legacy Document 000, Part 12; Appendix B4/B7/B11 | [Privacy and Compliance](PRIVACY_AND_COMPLIANCE.md) | Check data-owner/purpose fields, consent and access enforcement, rights and deletion paths, sector boundaries, incident process, and completed legal review per launch jurisdiction. |
| AI assistant, retrieval, translation, matching, recommendations, explainability, and human escalation | Master PDF, legacy Document 000, Parts 9/14; Appendix B8/B12 | [AI and Matching Requirements](AI_AND_MATCHING_REQUIREMENTS.md) | Test source attribution, access control before retrieval, protected-attribute restrictions, refusal/escalation, matching correctness, and human review. |
| Platform teams, support, verification, moderation, fraud, disputes, and operations | Master PDF, legacy Document 000, Part 13; Appendix B7/B9/B10/B12 | [Operations and Trust](OPERATIONS_AND_TRUST.md) | Review bounded role scopes, case lifecycle, separation of duties, audit records, appeals, and traceable approval for sensitive actions. |
| Modular monorepo, web/mobile direction, adapters, infrastructure, reliability, security, and localization inputs | Master PDF, legacy Documents 000/001; Appendix B2/B11/B12 | [Quality and Infrastructure Requirements](QUALITY_AND_INFRASTRUCTURE_REQUIREMENTS.md) | Confirm each NFR has a metric/measurement method or explicit TBD; test package boundaries, release gates, backup/restore, monitoring, and security controls in Document 001 and implementation. |

## Original 22 Shared Kernel components

All entries originate in the master PDF, legacy Document 000, Part 7. The
component names are preserved in the
[Kernel Capability Catalogue](KERNEL_CAPABILITY_CATALOGUE.md); implementation
contracts and tests belong to [Document 002 — Shared Kernel](../bidhaalink/002-shared-kernel.md).

| # | Component | Responsible document | Required verification evidence |
|---:|---|---|---|
| 1 | Identity | [Kernel Catalogue](KERNEL_CAPABILITY_CATALOGUE.md); Document 002 | One stable person subject across domains; unauthorized account and role access is denied. |
| 2 | Consent | [Kernel Catalogue](KERNEL_CAPABILITY_CATALOGUE.md); Document 002 | Grant, purpose/scope, expiry, recipient, and revocation tests for each disclosure flow. |
| 3 | Wallet | [Kernel Catalogue](KERNEL_CAPABILITY_CATALOGUE.md); Document 002; [Time-Bank and Business Model](TIME_BANK_AND_BUSINESS_MODEL.md) | Payment idempotency and authoritative status; money is not mixed with promotional time or domain balances. |
| 4 | Inbox | [Kernel Catalogue](KERNEL_CAPABILITY_CATALOGUE.md); Document 002 | Cross-user/organization access denial, attachment policy, moderation, and retention tests. |
| 5 | Notifications | [Kernel Catalogue](KERNEL_CAPABILITY_CATALOGUE.md); Document 002 | Preference, delivery failure, deduplication, and authorization tests; no silent marketing opt-in. |
| 6 | Calendar | [Kernel Catalogue](KERNEL_CAPABILITY_CATALOGUE.md); Document 002 | Time-zone and event-scope tests; domain booking rules remain domain-owned. |
| 7 | Search | [Kernel Catalogue](KERNEL_CAPABILITY_CATALOGUE.md); Document 002 | Only approved public fields are indexed; measure freshness, coverage, filters, and error states. |
| 8 | Location | [Kernel Catalogue](KERNEL_CAPABILITY_CATALOGUE.md); Document 002 | Precise location is not public by default; jurisdiction and proximity filters enforce permission. |
| 9 | Media | [Kernel Catalogue](KERNEL_CAPABILITY_CATALOGUE.md); Document 002 | Upload authorization, validation, private-media access, and accessible delivery tests. |
| 10 | Design System | [Kernel Catalogue](KERNEL_CAPABILITY_CATALOGUE.md); Document 002; [Accessibility Standard](ACCESSIBILITY_AND_PLAIN_LANGUAGE.md) | Accessibility checks for shared components and consistent loading, error, and empty states. |
| 11 | Navigation | [Kernel Catalogue](KERNEL_CAPABILITY_CATALOGUE.md); Document 002; [Platform Journeys](PLATFORM_JOURNEYS.md) | Deep-link, back-navigation, and return-to-context tests, including external handoffs. |
| 12 | Icons | [Kernel Catalogue](KERNEL_CAPABILITY_CATALOGUE.md); Document 002 | Accessible names and text labels are available; no action depends on an icon alone. |
| 13 | AI Chatbot | [Kernel Catalogue](KERNEL_CAPABILITY_CATALOGUE.md); Document 002; [AI Requirements](AI_AND_MATCHING_REQUIREMENTS.md) | Source-grounded answers, access-before-retrieval, refusal, privacy, and escalation tests. |
| 14 | Matching Engine | [Kernel Catalogue](KERNEL_CAPABILITY_CATALOGUE.md); Document 002; [AI Requirements](AI_AND_MATCHING_REQUIREMENTS.md) | Explainable criteria, consent/permission checks, protected-attribute review, and non-final eligibility wording. |
| 15 | Anchor Window | [Kernel Catalogue](KERNEL_CAPABILITY_CATALOGUE.md); Document 002; [Platform Journeys](PLATFORM_JOURNEYS.md) | Context persists across navigation without exposing private state or implying a transaction. |
| 16 | Quote Engine | [Kernel Catalogue](KERNEL_CAPABILITY_CATALOGUE.md); Document 002; [Platform Journeys](PLATFORM_JOURNEYS.md) | Provider/item status, missing prices, expiry, and quote-versus-binding-offer/payment boundaries are tested. |
| 17 | Audit Log | [Kernel Catalogue](KERNEL_CAPABILITY_CATALOGUE.md); Document 002; [Operations and Trust](OPERATIONS_AND_TRUST.md) | Append-only action evidence, access control, purpose limitation, and secret/sensitive-data redaction. |
| 18 | Recommendation Engine | [Kernel Catalogue](KERNEL_CAPABILITY_CATALOGUE.md); Document 002; [AI Requirements](AI_AND_MATCHING_REQUIREMENTS.md) | Consent, user controls, child/safety exclusions, explanation, and non-purchased organic ranking. |
| 19 | Favourites | [Kernel Catalogue](KERNEL_CAPABILITY_CATALOGUE.md); Document 002; [Platform Journeys](PLATFORM_JOURNEYS.md) | User ownership, private-by-default behavior, save failure, and stale/unavailable item handling. |
| 20 | Handoffs | [Kernel Catalogue](KERNEL_CAPABILITY_CATALOGUE.md); Document 002; [Platform Journeys](PLATFORM_JOURNEYS.md) | Destination verification, consent/disclaimer, click audit, return context, and no fabricated external success. |
| 21 | Aggregation | [Kernel Catalogue](KERNEL_CAPABILITY_CATALOGUE.md); Document 002; [Category Taxonomy](CATEGORY_TAXONOMY.md) | Coverage and freshness accuracy, category filters, data-source status, and disclosed missing records. |
| 22 | Comparison | [Kernel Catalogue](KERNEL_CAPABILITY_CATALOGUE.md); Document 002 | Compatible fields compare correctly; unknown/non-equivalent values remain explicit; save/share authorization tested. |

## Canonical 20 categories and future owners

The source is the master PDF, legacy Document 000, Part 17. The four product /
service overlaps are intentional; the 20 unique categories are not 24.
The [Category Taxonomy](CATEGORY_TAXONOMY.md) records each category's purpose,
data/workflows, verification considerations, handoff boundary, and owner.

| Category | Owner document | Required verification evidence |
|---|---|---|
| Health | [004 — Health](../bidhaalink/004-health.md) | Provider/facility claims, sensitive-data boundaries, booking and official patient-system handoffs. |
| Education & Training | [005 — Education](../bidhaalink/005-education-training.md) | Institution/program data, requirements, student-record isolation, and application/portal handoffs. |
| Agriculture & Farming | [006 — Agriculture](../bidhaalink/006-agriculture.md) | Listing availability, seller/claim checks, buyer matching, and external ag-service boundaries. |
| Hospitality & Accommodation | [008 — Hospitality](../bidhaalink/008-hospitality.md) | Operator/listing claims, availability/booking status, and external reservation systems. |
| Travel & Leisure | [009 — Travel](../bidhaalink/009-travel-leisure.md) | Operator/routes/availability checks and external ticket/reservation boundaries. |
| Real Estate & Property | [007 — Real Estate](../bidhaalink/007-real-estate.md) | Listing authority/status and separation from title, conveyance, and official land records. |
| Events & Entertainment | [010 — Events](../bidhaalink/010-events-entertainment.md) | Organizer/event/ticket state, age/safety controls where relevant, and external ticketing. |
| FinTech & Financial Services | [011 — FinTech](../bidhaalink/011-fintech-financial-services.md) | Provider/product claims, authorization, no external account credentials, and safe application handoffs. |
| Automotive & Transport | [012 — Automotive](../bidhaalink/012-automotive-transport.md) | Seller/provider/vehicle claims, booking state, and authority-owned registration/insurance boundaries. |
| Beauty & Personal Care | [013 Retail products](../bidhaalink/013-retail-admin.md); [014 salon services](../bidhaalink/014-service-admin.md) | Product claim and seller checks; separately verify applicable practitioner claims and appointment boundaries. |
| Clothing & Footwear | [013 — Retail Admin](../bidhaalink/013-retail-admin.md) | Product variants, availability, merchant authority, and order/return state. |
| Food & Dining | [013 grocery](../bidhaalink/013-retail-admin.md); [014 restaurant](../bidhaalink/014-service-admin.md) | Distinguish grocery products from restaurant workflows; validate supplied allergen/food claims and provider order status. |
| Furniture & Home Decor | [013 — Retail Admin](../bidhaalink/013-retail-admin.md) | Product dimensions/material claims, stock, delivery, and seller-owned fulfillment. |
| Home Appliances & Kitchenware | [013 — Retail Admin](../bidhaalink/013-retail-admin.md) | Product/warranty claims, stock, and manufacturer service boundary. |
| Hardware & Construction | [013 retail](../bidhaalink/013-retail-admin.md); [014 contractor services](../bidhaalink/014-service-admin.md) | Keep product inventory separate from contractor scopes, estimates, credentials, and permit handoffs. |
| Technology & Electronics | [013 — Retail Admin](../bidhaalink/013-retail-admin.md) | Product specs, authenticity/warranty claims, and merchant/manufacturer service boundary. |
| Sports & Fitness | [013 equipment](../bidhaalink/013-retail-admin.md); [014 gyms/services](../bidhaalink/014-service-admin.md) | Separate equipment catalogues from gym/provider schedules and credentials. |
| Home Improvement & Services | [014 — Service Admin](../bidhaalink/014-service-admin.md) | Provider scope, estimate/booking states, and permit/contract/payment boundaries. |
| Professional Services | [014 — Service Admin](../bidhaalink/014-service-admin.md) | Relevant credential scope, professional eligibility, confidentiality, and referral boundaries. |
| Media, Marketing & Creative | [014 — Service Admin](../bidhaalink/014-service-admin.md) | Portfolio rights, provider claims, brief confidentiality, and contract/deliverable ownership. |

**Shared administration counts:** nine specialist owners (Documents 004–012),
Retail Admin across eight categories (Document 013), and Service Admin across
seven service categories (Document 014). Beauty & Personal Care, Food & Dining,
Hardware & Construction, and Sports & Fitness use both shared admins for
different workflows. Validate both the module-specific path and shared-admin
reuse without duplicating domain records.

## Later additions and cross-platform amendments

| Requirement/addition | Source | Responsible document(s) | Required verification / status |
|---|---|---|---|
| Time-Bank promotional entitlements | Master PDF, Appendix A/B; legacy Document 000 | [Time-Bank and Business Model](TIME_BANK_AND_BUSINESS_MODEL.md); Kernel Catalogue | Activation only after provider confirmation and eligibility; verify separate money/time records, expiry, sponsor labels, refund and audit states. Price and providers remain unapproved. |
| Security Vault, account recovery, payout/ownership changes | Appendix A; Appendix B7/B9 | [Security Vault Requirements](SECURITY_VAULT_REQUIREMENTS.md); Document 002 | Step-up with independent existing factors; test compromised-email and payout scenarios, notifications, manual review, audit and recovery. Provider/factor choices remain open. |
| AI plain language and translation | Master PDF, Appendix A; Appendix B11/B12 | [Accessibility Standard](ACCESSIBILITY_AND_PLAIN_LANGUAGE.md); [AI Requirements](AI_AND_MATCHING_REQUIREMENTS.md) | Original source remains unchanged; disclose generated text; measure source fidelity, translation review, and high-risk escalation. |
| KYB, professional credentials, institution verification | Appendix A/B9 | [Operations and Trust](OPERATIONS_AND_TRUST.md); [Category Taxonomy](CATEGORY_TAXONOMY.md) | Evidence source, scope, reviewer, expiry, appeal, and public claim are traceable; no badge implies more than verified. |
| Trust, Safety, Privacy, child safety, reporting and appeals | Appendix B7/B8; derived Document 002A | [002A Trust, Safety, and Privacy](../bidhaalink/002A-trust-safety-privacy.md); [Operations and Trust](OPERATIONS_AND_TRUST.md); [Privacy Baseline](PRIVACY_AND_COMPLIANCE.md) | Test least-privilege queues, uncertain/high-impact human review, child-safety escalation, user controls, appeals, and privacy boundaries. |
| Payments, refunds, tax, reconciliation, and provider adapters | Appendix A/B10; Kernel source | [Time-Bank and Business Model](TIME_BANK_AND_BUSINESS_MODEL.md); [FinTech](../bidhaalink/011-fintech-financial-services.md); Document 002 | Authoritative provider-state, idempotency, reconciliation, refund and audit evidence; no custody/regulated capability without explicit approval. |
| Fraud, disputes, complaints, and impersonation | Appendix B7/B9/B10 | [Operations and Trust](OPERATIONS_AND_TRUST.md); [Security Vault Requirements](SECURITY_VAULT_REQUIREMENTS.md); domain owners | Signals are not proof; verify evidence, decision owner, timelines, escalation, notification, and appeal. |
| Governance, compliance, and internal staff controls | Master PDF, Appendix A/B12 | [Operations and Trust](OPERATIONS_AND_TRUST.md); [Privacy Baseline](PRIVACY_AND_COMPLIANCE.md); [Quality/Infrastructure](QUALITY_AND_INFRASTRUCTURE_REQUIREMENTS.md) | Verify scoped roles, separation of duties, decision records, legal review, and access audits. |
| Observability, analytics, developer APIs | Master PDF, Appendix A/B2/B12; Document 002 | [Kernel Catalogue](KERNEL_CAPABILITY_CATALOGUE.md); [Quality/Infrastructure](QUALITY_AND_INFRASTRUCTURE_REQUIREMENTS.md) | Verify versioned contracts, event privacy, redaction, metric owners, alert/runbook behavior; vendors and targets remain TBD. |
| Localization, accessibility, low bandwidth, and internationalization | Appendix B11; source platform definition | [Accessibility Standard](ACCESSIBILITY_AND_PLAIN_LANGUAGE.md); [Privacy Baseline](PRIVACY_AND_COMPLIANCE.md); [Quality/Infrastructure](QUALITY_AND_INFRASTRUCTURE_REQUIREMENTS.md) | Test each supported locale and assistive/network profile; do not infer legal eligibility from locale. |
| Disaster recovery and business continuity | Master PDF, Appendix A/B12; Kernel source | [Quality/Infrastructure](QUALITY_AND_INFRASTRUCTURE_REQUIREMENTS.md); backup/recovery runbook | Record RPO/RTO, run isolated restore exercises, validate integrity/access, and document evidence; values currently TBD. |
| Government, elections, jurisdictional feedback | Appendix B5/B6; supplemental Document 017 | [017 Government and Accountability](../bidhaalink/017-government-accountability.md); [Privacy Baseline](PRIVACY_AND_COMPLIANCE.md) | Verify authority, geographic scope, resident eligibility, neutral claims, public-record boundary, and legal review; no official register is implied. |
| Betting & Gaming | Dedicated Betting PDF and Appendix C; supplemental Document 016 | [016 Betting & Gaming](../bidhaalink/016-betting-gaming.md); Shared Kernel and Trust/Safety | Verify age/jurisdiction/operator authorization, self-exclusion, separate operator identity/balances, and licensing before any regulated capability. |

## Appendix B amendment coverage

Each later amendment refines only its stated scope. The complete wording remains
in [Cross-platform Amendments](../bidhaalink/001-platform-amendments.md).

| Appendix B item | Current target | Verification or unresolved boundary |
|---|---|---|
| B1 Unified identity | [System Definition](../SYSTEM_DEFINITION.md), [Users and Account Types](USERS_AND_ACCOUNT_TYPES.md), Document 002 | Test one person subject, contextual roles, separate organization membership, and denial across unrelated scopes. |
| B2 Shared Kernel and bounded domains | [Kernel Catalogue](KERNEL_CAPABILITY_CATALOGUE.md), [Quality/Infrastructure](QUALITY_AND_INFRASTRUCTURE_REQUIREMENTS.md) | Dependency checks show domains consume Kernel contracts and do not create cycles or duplicate shared sources of truth. |
| B3 Social-feed-first experience | [Social Platform Definition](SOCIAL_PLATFORM_DEFINITION.md) | Verify actionable cards route to their owning Profile/workflow; final navigation labels require usability testing. |
| B4 External-system data ownership | [Platform Journeys](PLATFORM_JOURNEYS.md), [Privacy Baseline](PRIVACY_AND_COMPLIANCE.md) | Verify credentials and private records stay external unless a documented, authorized interface exists. |
| B5 Government/election boundaries | [017 Government and Accountability](../bidhaalink/017-government-accountability.md) | Verify jurisdiction, official-authority claims, public scope, and election/legal review. |
| B6 Local resident feedback | [017 Government and Accountability](../bidhaalink/017-government-accountability.md) | Test server-side residence/jurisdiction eligibility and distinguish feedback from proof or official findings. |
| B7 Trust, Safety, and Privacy | [002A](../bidhaalink/002A-trust-safety-privacy.md), [Operations and Trust](OPERATIONS_AND_TRUST.md) | Test content lifecycle, specialist child-safety access, privacy rights, human review, incident and appeal controls. |
| B8 Responsible feed ranking | [Social Platform Definition](SOCIAL_PLATFORM_DEFINITION.md), [AI Requirements](AI_AND_MATCHING_REQUIREMENTS.md) | Test sponsored labels, user controls, safety exclusions, and no engagement-only amplification. |
| B9 Business/institutional trust | [Category Taxonomy](CATEGORY_TAXONOMY.md), [Operations and Trust](OPERATIONS_AND_TRUST.md) | Verify status scope/date, ownership and staff permissions, re-verification, review integrity, and no guarantee implication. |
| B10 Financial/dispute foundations | [Time-Bank and Business Model](TIME_BANK_AND_BUSINESS_MODEL.md), [Operations and Trust](OPERATIONS_AND_TRUST.md), Document 002 | No regulated payment/custody launch without legal entity, provider, safeguarding, reconciliation, refunds, tax, audit, and dispute approval. |
| B11 Internationalization/accessibility | [Accessibility Standard](ACCESSIBILITY_AND_PLAIN_LANGUAGE.md), [Privacy Baseline](PRIVACY_AND_COMPLIANCE.md) | Test locale, assistive access, translations, and jurisdiction-specific legal review; no blanket compliance claim. |
| B12 AI/governance/operations | [AI Requirements](AI_AND_MATCHING_REQUIREMENTS.md), [Operations and Trust](OPERATIONS_AND_TRUST.md), [Quality/Infrastructure](QUALITY_AND_INFRASTRUCTURE_REQUIREMENTS.md) | Test model/provider inventory, source attribution, bias review, human decisions, observability, incident and recovery readiness. |

## Conflicts, duplicates, deferrals, and legal sensitivity

| Issue | Handling and status |
|---|---|
| **Legacy Document 000 vs current working label 001** | The [Document Map](DOCUMENT_MAP.md) preserves legacy IDs and distinct repository-architecture Document 001. Use source ID for traceability; do not renumber the Kernel or domains. |
| **Fifteen primary PDFs vs files supplied** | Only the consolidated master and dedicated Betting PDF are present. Missing separately issued PDFs are a source gap, not inferred documents; update the [Source Register](SOURCE_REGISTER.md) if supplied. |
| **Twenty categories vs 9 + 8 + 7 counts** | These are overlapping administration counts. Four categories share retail and service workflows; there are exactly 20 unique categories. |
| **“One wallet/balance” wording vs later financial safeguards** | The original concept is refined by Appendix B10 and Document 002: shared payment adapters do not authorize a universal spendable balance, custody, escrow, or cross-domain commingling. |
| **Trending tab vs later Categories control** | Both appear in source material. For You, Following, Nearby, and Categories are proposed controls; Trending remains optional pending usability, safety, and ranking validation. |
| **Prices, paid verification, application fees, and “free” claims** | Prices are illustrative; job-application charges and paid verification are proposals, not approved rules. Paid placement cannot buy verification, reviews, or organic ranking. |
| **Greenfield prompt assumptions vs current repository** | Some source prompts describe an empty repository. The current repository already contains application code and data/configuration. Document 001 must reconcile source assumptions with the actual tree; do not delete or overwrite existing work to simulate an empty project. |
| **Regulated or sensitive domains** | Health, finance, employment, children, government/elections, political content, and Betting & Gaming require domain and jurisdiction review. No license, data-sharing agreement, provider, or government authority is assumed. |
| **Provider and operational choices** | Search, AI, storage/CDN, payment, authentication, deployment, regions, and observability providers are unselected unless an approved decision record says otherwise. Keep adapters unconfigured and states honest. |
| **NFRs and price policy** | Search freshness, performance, availability, capacity, RPO/RTO, support targets, locale list, retention, prices, and refund rules are TBD where owners have not approved measurable values. |

## Unresolved and uncovered requirements

No identified major feature is intentionally orphaned in this matrix, but
mapping is not implementation proof. The following evidence remains outstanding:

1. **Prompt 093 Shared Kernel completeness gate:** the
   [Shared Kernel traceability record](../bidhaalink/shared-kernel-traceability.md)
   explicitly says the requirement-level audit is incomplete and not accepted.
   The matrix does not bypass that gate.
2. **Directory Prompts 077–079:** current record says the migration/data source,
   trusted admin authentication, map provider, complete authoritative data,
   and production KPI evidence are not present; saved comparisons/share
   delivery remain limited. Do not claim category completeness or launch
   readiness from demo fixtures.
3. **All category implementation tests:** the category owners exist, but
   source-specific data models, permissions, integrations, and acceptance
   tests must be completed in each owning module before calling it implemented.
4. **External integrations:** provider contracts, secrets, legal agreements,
   production data sources, and credentials are not evidenced by this
   traceability document.
5. **Legal and privacy approvals:** country-specific assessments, retention
   schedules, lawful bases, data-transfer mechanisms, and regulated-service
   approvals must be completed by accountable owners.
6. **Production quality evidence:** no system-wide SLO, measured baseline,
   recovery exercise, or security/accessibility release report is established
   here.
7. **Source completeness:** if individual primary PDFs are later supplied,
   reconcile their exact page-level requirements against this matrix and
   update any affected owner or verification method.

Before any mapped requirement is reported complete, its owning module must
provide evidence for the listed verification method, record deviations or
approved deferrals, and update the status. This document records traceability
and known gaps only.

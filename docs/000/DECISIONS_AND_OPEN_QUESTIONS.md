# BidhaaLink Decisions and Open Questions

## Purpose and decision authority

This register separates source-confirmed product boundaries from proposals and
unresolved choices. It preserves conflicting source wording rather than
silently converting a suggestion into an approved feature.

“Confirmed” below means a requirement or boundary is explicit in the supplied
source material; it does **not** mean the capability is implemented, legally
approved, or ready to launch. “Proposed” is not authorization. An open item
becomes accepted only after its accountable role records evidence, the
decision, and any required legal/security approval. Named decision-makers
remain to be assigned by project governance.

Related references: [system definition](../SYSTEM_DEFINITION.md),
[source and numbering map](DOCUMENT_MAP.md),
[requirements traceability](REQUIREMENTS_TRACEABILITY.md),
[cross-platform amendments](../bidhaalink/001-platform-amendments.md), and
[architecture decision workflow](../decisions/README.md).

## Source-confirmed decision records

### ADR-DL-001 — Preserve legacy document IDs and current working labels

- **Status:** Confirmed source-mapping policy
- **Decision owners:** Documentation owner; architecture owner
- **Scope:** Source citations, working documents, prompts, and traceability

**Context:** Legacy source IDs and current filenames are not identical.
Legacy Document 000 is the platform definition; legacy Document 001 is
repository architecture. Both working documents currently use a `001` label.
Prompt numbers restart in their respective folders.

**Decision:** Cite the legacy source ID when mapping a requirement. Keep
current filenames and prompt-folder numbers unchanged, explicitly show the
mapping, and do not shift Shared Kernel or domain IDs to resolve the working
label collision. The new decisions register is a supporting artifact, not a
new numbered source document.

**Consequences:** References remain stable and source traceability is
unambiguous. Readers must distinguish a legacy document ID, a working filename,
and a prompt number.

**Alternatives considered:** Renumber the source sequence or rename working
documents. Rejected because either would obscure source history and break
existing links.

**Evidence:** [Document Map](DOCUMENT_MAP.md) and
[Source Register](SOURCE_REGISTER.md).

**Revisit trigger:** A corrected authoritative source set or an approved
repository-wide document renumbering.

### ADR-DL-002 — Large institutions retain their systems; BidhaaLink provides visibility and handoffs

- **Status:** Confirmed product boundary
- **Decision owners:** Product owner; institutional partnerships owner; privacy/security owners
- **Scope:** Banks, universities, hospitals, government agencies, and other large institutions

**Context:** The platform definition distinguishes public discovery from
private institutional records and workflows.

**Decision:** Provide approved public profiles, structured information, and
clearly identified routes to official institutional systems. The institution
retains its private records, credentials, and internal workflow. Do not collect
external passwords or claim to complete an external transaction from a link
click. A deeper integration requires an authorized interface, appropriate
agreement and consent, documented data boundaries, and applicable legal and
security review.

**Consequences:** Handoffs must identify the destination, limits, and return
path. Integrations are optional and cannot be inferred from a profile or
partnership claim.

**Alternatives considered:** Replace or mirror institutional systems, or
collect external credentials. Rejected as contrary to data ownership,
least-privilege, and source requirements.

**Evidence:** [System Definition](../SYSTEM_DEFINITION.md),
[Platform Journeys](PLATFORM_JOURNEYS.md), and Appendix B4 in the
[amendments](../bidhaalink/001-platform-amendments.md).

**Revisit trigger:** A named institution proposes a specific integration and
the required interface, agreement, consent, privacy, security, and legal
evidence is reviewed.

### ADR-DL-003 — Offer bounded operations to small businesses without treating them as enterprise replacements

- **Status:** Confirmed product direction; exact feature scope remains open
- **Decision owners:** Product owner; small-business domain owner; privacy/security and finance owners
- **Scope:** Small-business profiles and supported business workflows

**Context:** Small businesses may need practical software that large
institutions already operate themselves.

**Decision:** Support appropriately scoped workflows such as inquiries,
bookings, orders, customer records, inventory, and analytics where a domain
specification, permissions, and operational support exist. Keep business
records and staff permissions separately scoped. Do not imply that every
business receives every workflow, that BidhaaLink replaces enterprise systems,
or that payments, custody, and regulated services are enabled.

**Consequences:** Each workflow needs an owner, data lifecycle, access rules,
failure handling, and handoff or provider boundary. Feature availability,
prices, and provider integrations remain unapproved until specified.

**Alternatives considered:** Require every business to bring a separate
system, or provide an unrestricted universal business console. Neither matches
the source direction or least-privilege boundaries.

**Evidence:** [System Definition](../SYSTEM_DEFINITION.md),
[Users and Account Types](USERS_AND_ACCOUNT_TYPES.md), and the shared
administration mapping in [Category Taxonomy](CATEGORY_TAXONOMY.md).

**Revisit trigger:** Domain implementation planning, a material change in
supported business workflows, or a proposed regulated capability.

### ADR-DL-004 — Keep ordinary social-feed participation free; constrain paid visibility

- **Status:** Confirmed product constraint; commercial details remain open
- **Decision owners:** Product owner; Trust & Safety owner; advertising/commercial owner; legal/compliance owner
- **Scope:** Feed access, ordinary posting and communication, sponsored content, verification, reviews, and ranking

**Context:** The source defines normal browsing, posting, and ordinary
communication as free within abuse-prevention limits. It allows labeled paid
promotion while prohibiting purchase of organic ranking, genuine verification,
or reviews.

**Decision:** Do not charge for ordinary feed participation. Any approved paid
promotion must be distinguishable from organic content and must not purchase
verification, reviews, or organic rank. Safety and user controls take priority
over engagement and advertising revenue. This does not approve any particular
ad product, price, targeting method, subscription, or political campaign.

**Consequences:** Ad labels, eligibility, targeting, billing, measurement,
child protections, jurisdiction rules, and user controls need separate
decisions and tests before launch.

**Alternatives considered:** Paywall ordinary access or let payment change
verification, reviews, or organic position. Rejected by the source constraints.

**Evidence:** “Free Social Feed” in the [platform definition](../bidhaalink/001-platform-definition.md)
and Appendix B3/B8 in the [amendments](../bidhaalink/001-platform-amendments.md).

**Revisit trigger:** A proposed monetization or advertising design, especially
one involving sensitive categories, children, public information, elections,
or jurisdiction-specific restrictions.

## Open decisions and conflicts

Every item below has an accountable **role**. The project must assign a named
owner before accepting a decision. Proposed resolutions are safeguards for
review, not silent changes to source requirements.

| ID / status | Question or conflict | Accountable owner | Impact if unresolved | Proposed safer resolution | Evidence required to close |
|---|---|---|---|---|---|
| DQ-01 — Open | **Charge to apply:** Should a job seeker or opportunity applicant pay to submit an application? The source material treats application charges as a proposal, not an approved rule. | Product owner for opportunities; inclusion/accessibility owner; legal/compliance owner | Excludes applicants by ability to pay, invites fraud, and may trigger employment, consumer, or jurisdictional obligations. | Default to free application submission. Do not introduce a fee without demonstrated necessity, inclusion analysis, applicable legal review, transparent refund terms, and explicit approval. | Approved business case, user research, legal review for launch jurisdictions, fee/refund policy, and documented product approval. |
| DQ-02 — Open | **Pay to verify:** May a business or professional pay for a verification badge or faster/favorable review? | Trust/verification owner; legal/compliance owner | Conflicts of interest undermine trust and may imply endorsement or guarantee. | No payment may buy a badge, favorable result, or faster eligibility decision. If cost recovery is considered, assess separately; keep criteria, queues, and outcomes independent of payment. | Published verification scope/criteria, conflict controls, legal/inclusion review, and auditable decision workflow. |
| DQ-03 — Open; regulated | **Wallet custody:** Does BidhaaLink ever hold customer funds, provide stored value, escrow, split settlement, lending, or insurance? | Finance owner; legal/compliance owner; payments/security owners | Licensing, safeguarding, reconciliation, tax, fraud, dispute, and loss exposure; a UI balance may mislead users. | Do not custody funds or represent a promotional entitlement as money. If a capability is later approved, use an appropriately authorized provider and documented legal entity, safeguarding, reconciliation, refunds, audit, and operational controls. | Jurisdiction-specific legal approval, provider contracts, safeguards, operational runbooks, reconciliation tests, and an accepted ADR. |
| DQ-04 — Partly settled; recovery method open | **Security-question recovery:** Can security questions reset an account or authorize a payout/ownership change? | Security/authentication owner; privacy owner; Trust/Vault operations owner | Answers may be guessed, discovered, reused, or phished and can enable account takeover. | Security questions are not approved as a primary or sole factor. Use a pre-existing independent trusted factor for high-risk changes; if unavailable, hold sensitive actions and use restricted, audited manual recovery rather than lowering proof requirements. Select providers, fallback, staffing, and thresholds only after review. | Threat model, approved factor and fallback, recovery usability/accessibility review, authorization tests, incident and appeal workflow. |
| DQ-05 — Open | **Paid visibility details:** Which placements, prices, targeting, campaign categories, and measurement are permitted? | Product/advertising owner; Trust & Safety owner; legal/compliance owner | Hidden sponsorship, discriminatory targeting, harmful amplification, or misleading public/election information. | Preserve free ordinary feed participation and clearly label any permitted sponsorship. Do not sell organic ranking, verification, reviews, or access to sensitive personal attributes; require stronger review for children, health, finance, employment, government, and elections. | Ad policy, targeting/data review, labeling and ranking tests, user controls, jurisdiction review, and named approvals. |
| DQ-06 — Open conflict | **Greenfield instructions vs current repository:** Some source prompts say the project starts empty, while the repository already contains application code and data/configuration. | Architecture owner; repository maintainer; product owner | Destructive replacement could discard existing behavior or data; blindly following the current tree could also violate intended architecture. | Treat the actual repository as authoritative evidence of current state. Preserve existing work; reconcile source architecture and current implementation in a documented plan before any destructive restructure or migration. | Baseline inventory, behavior/test evidence, source-to-current architecture mapping, and approved migration/rewrite decision. |
| DQ-07 — Open | **Institutional integrations:** When may a public profile become a deeper API or data integration? | Institutional partnerships owner; privacy/security owners; legal/compliance owner | Unauthorized access, credential exposure, unclear data ownership, or false claims of official integration. | Keep the external system as the system of record. Require an authorized interface, written agreement, consent where applicable, data minimization, security review, and explicit status before enabling integration. | Partner authorization, interface contract, data-flow/privacy assessment, security review, and integration acceptance tests. |
| DQ-08 — Open | **Small-business operations scope:** Which business workflows, records, staff roles, and service levels are supported in each domain? | Small-business product owner; domain owners; support/privacy owners | Overbroad access, unsupported operational promises, and cross-domain record leakage. | Enable only explicitly owned and tested workflows; keep organization membership and domain data scoped; state unsupported functions and failure/handoff paths. | Per-workflow requirements, permission matrix, retention/support plan, and domain acceptance tests. |
| DQ-09 — Open | **Feed controls and labels:** Which initial feed tabs ship, and does “Trending” remain alongside “Categories”? | Social product owner; Trust & Safety owner; accessibility/usability owner | Confusing navigation or engagement-driven ranking that conflicts with safety and user choice. | Validate a simple accessible control set such as For You, Following, Nearby, and Categories; treat Trending as optional and do not rank solely by engagement. | Usability and accessibility testing, ranking policy, safety evaluation, and product approval. |
| DQ-10 — Open | **Prices and other provider choices:** What are the approved Time-Bank prices, supported payment/authentication/AI/storage providers, deployment region, and contract terms? | Product/finance owner for prices; architecture owner for providers; security/privacy and legal owners for reviews | Unapproved pricing or provider assumptions can create cost, data-transfer, security, regulatory, and availability risks. | Keep illustrative prices and provider mentions as candidates only. Approve each price/provider/region through a separate record with threat, privacy, cost, reliability, contract, and exit review; do not enable credentials or live claims before approval. | Cost and reliability comparison, data-flow and security review, applicable contracts/terms, named approver, and integration tests. |
| DQ-11 — Open; jurisdiction-sensitive | **Election and public-figure paid visibility:** May aspirants or public bodies pay for profile placement or campaign promotion, including the proposed KSh 5,000 monthly fee? | Government/accountability product owner; legal/compliance owner; Trust & Safety owner | Election-advertising, campaign-finance, neutrality, and public-trust risks; payment may be misread as official status. | Do not charge or launch political promotion until jurisdiction-specific legal review. Any later permitted promotion must be labeled and must not alter neutral factual records, eligibility, verification, or organic ranking. | Legal opinion, published political-ad policy, identity/authorization rules, ad transparency, and explicit launch approval. |
| DQ-12 — Open | **Verification sources, recovery thresholds, and review timing:** Which evidence sources, staffing levels, and hold durations apply? | Trust/Vault operations owner; security owner; legal/privacy owners | Weak evidence permits fraud; excessive friction or delays block legitimate users and may expose sensitive documents. | Minimize retained evidence, scope access, prefer independent authoritative checks, publish status limits, and set risk-based holds only after usability and operational capacity review. | Evidence-source assessment, privacy/retention review, staffing/runbook, threat model, and measured recovery/verification tests. |

## Promotion and change-control rules

1. Keep source-confirmed requirements, proposals, and implementation status
   distinct. A safer recommendation does not supersede a source requirement
   until the authorized decision is recorded.
2. Record the named decision owner, approver, date, evidence, affected
   requirement IDs/modules, and revisit trigger when an open row is closed.
3. If a decision affects law, regulated services, sensitive data, payments,
   elections, children, or account security, obtain the applicable specialist
   review before implementation or launch.
4. Update this register and the owning specification together; preserve the
   prior decision history rather than silently deleting a conflict.

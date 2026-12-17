# BidhaaLink implementation document set

This folder reorganizes the supplied specifications into a build sequence. The existing PDFs remain the source of record; the Markdown files are an implementation-oriented working set and do not claim that any feature is already built, licensed, or approved.

Start with the standalone [BidhaaLink system definition](../SYSTEM_DEFINITION.md), then follow the document sequence below.

For the repository baseline, legacy-to-current document crosswalk, and source provenance, see
[`docs/000/REPOSITORY_BASELINE.md`](../000/REPOSITORY_BASELINE.md),
[`docs/000/DOCUMENT_MAP.md`](../000/DOCUMENT_MAP.md), and
[`docs/000/SOURCE_REGISTER.md`](../000/SOURCE_REGISTER.md).

## Read and execute in this order

1. **[001 — Full platform definition](001-platform-definition.md)** — product vision, mission, platform boundaries, user/account model, sector coverage, trust rules, and non-negotiable experience principles. This maps the legacy Document 000 to the requested Document 001. Read the [cross-platform amendments](001-platform-amendments.md) alongside it.
2. **[001 — Repository architecture and bootstrap](001-repository-architecture.md)** — the original repository architecture specification, kept as a Document 001 prerequisite. Complete its prompts before implementing the Kernel.
3. **[002 — Shared Kernel](002-shared-kernel.md)** — the cross-platform identity, consent, permissions, security, and service contracts. The detailed original Kernel prompt source is also available in [002 source overview](002-shared-kernel-source-overview.md).
4. **[002A — Trust, Safety, and Privacy](002A-trust-safety-privacy.md)** — complete this shared safety foundation before public-feed or sector launches.
5. **[003 — Social Feed](003-social-feed.md)** — the platform’s front door and shared discovery surface.
6. [004 — Health](004-health.md) through [015 — Integration and launch](015-integration-launch.md) — domain specifications, shared Retail and Service administration, integration, and release gates.
7. **[016 — Betting & Gaming](016-betting-gaming.md)** — a dedicated domain that uses the shared BidhaaLink identity but keeps operator accounts, funds, wagers, and private activity separate.
8. **[017 — Government and accountability](017-government-accountability.md)** — jurisdiction-scoped public information, elections, projects, and verified resident feedback.
9. **[001 — Platform completeness review](001-platform-completeness-review.md)** — supplemental requirements and legacy prompts from the master appendix. Run these after the primary sequence, and reconcile proposals or duplicate scopes before implementation.

The source prompt sequence for each document is in `prompts\<document-name>\`. Run exactly one prompt at a time, in filename order. Read 001 first, then 002, then the current document overview and only the next prompt. Do not batch prompts or proceed after a failed gate.

## Document and prompt map

| Document | Scope | Prompt folder |
|---|---|---|
| 001 | Platform definition | `prompts\001-platform-definition\` |
| 001 | Repository architecture | `prompts\001-repository-architecture\` |
| 001 | Supplemental platform-completeness prompts | `prompts\001-platform-completeness-review\` |
| 002 | Shared Kernel | `prompts\002-shared-kernel\` |
| 002A | Trust, Safety, and Privacy | `prompts\002A-trust-safety-privacy\PROMPTS.md` |
| 003 | Social Feed | `prompts\003-social-feed\` |
| 004 | Health | `prompts\004-health\` |
| 005 | Education and Training | `prompts\005-education-training\` |
| 006 | Agriculture and Farming | `prompts\006-agriculture\` |
| 007 | Real Estate and Property | `prompts\007-real-estate\` |
| 008 | Hospitality and Accommodation | `prompts\008-hospitality\` |
| 009 | Travel and Leisure | `prompts\009-travel-leisure\` |
| 010 | Events and Entertainment | `prompts\010-events-entertainment\` |
| 011 | FinTech and Financial Services | `prompts\011-fintech-financial-services\` |
| 012 | Automotive and Transport | `prompts\012-automotive-transport\` |
| 013 | Retail Admin, shared across eight retail categories | `prompts\013-retail-admin\` |
| 014 | Service Admin, shared across seven service categories | `prompts\014-service-admin\` |
| 015 | Final integration, quality, and launch | `prompts\015-integration-launch\` |
| 016 | Betting & Gaming | `prompts\016-betting-gaming\PROMPTS.md` |
| 017 | Government and public-project accountability | `prompts\017-government-accountability\PROMPTS.md` |

The source-derived prompt directories contain **698 individually addressable prompt artifacts**: 696 sequential prompts plus two legacy “Prompt 0” files marked review-only because they conflict with the current source of truth. Prompt filenames define the new execution order within each section; original source numbers and titles are retained, and repeated source numbers remain distinct rather than being silently merged or dropped. The Betting, Government, and Trust/Safety packs add **37 focused prompts** (18 + 10 + 9), for **735 prompt artifacts total** including the two review-only files.

## Shared account rule

BidhaaLink has one human platform identity across sectors. A person can hold multiple eligible roles and organization memberships without creating duplicate BidhaaLink accounts. A module receives only the identity claims and permissions needed for its approved purpose.

This does **not** make every domain account, balance, or permission universal. An organization’s staff memberships and delegated permissions are separate from a person’s login. Banking, health, education, and betting records remain subject to domain-specific access, consent, legal, and retention controls. In particular, Betting & Gaming reuses BidhaaLink sign-in but must not merge operator credentials, betting balances, wagers, or private betting activity into the general platform account.

## KPI and execution gate

Each source prompt has a measurable stop gate: 100% of explicit requirements traced to implementation or evidence, 100% of applicable focused checks passing, zero new validation failures, zero committed secrets, and no fabricated provider or regulated-service success. Domain-specific numeric targets must be measured as written; do not invent performance claims. If a target is missed or a required approval is absent, report the exact blocker and stop.

## Source documents

- [Complete master system document](../../BidhaaLink_Complete_Master_System_Document_Nov_2026.pdf)
- [Betting & Gaming module specification](../../BidhaaLink_Betting_Gaming_Module_Specification.pdf)

The betting source is also included in full, with the consolidated Betting & Gaming amendment, in [016-betting-gaming.md](016-betting-gaming.md).

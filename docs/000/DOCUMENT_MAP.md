# BidhaaLink Document Map

This map separates the legacy source-document numbers from the current working-document labels and prompt-folder
names. Prompt numbers restart inside each prompt folder; they are not document numbers.

## Primary source documents: 000–015

The original primary sequence is represented in the consolidated source PDF
[`BidhaaLink_Complete_Master_System_Document_Nov_2026.pdf`](../../BidhaaLink_Complete_Master_System_Document_Nov_2026.pdf).
The table below gives each legacy document exactly one source ID. The “current working copy” column records the
repository path, not a renumbering of the legacy source.

| Legacy source ID | Source document | Current working copy | Prompt folder | Scope |
|---|---|---|---|---|
| 000 | Complete system description / platform definition | [`001-platform-definition.md`](../bidhaalink/001-platform-definition.md) | [`001-platform-definition/`](../bidhaalink/prompts/001-platform-definition/) | Vision, mission, platform identity, shared layers, sectors, trust and experience rules |
| 001 | Repository organization and architecture | [`001-repository-architecture.md`](../bidhaalink/001-repository-architecture.md) | [`001-repository-architecture/`](../bidhaalink/prompts/001-repository-architecture/) | Monorepo structure, package boundaries, infrastructure and implementation setup |
| 002 | Shared Kernel | [`002-shared-kernel.md`](../bidhaalink/002-shared-kernel.md) and [`002-shared-kernel-source-overview.md`](../bidhaalink/002-shared-kernel-source-overview.md) | [`002-shared-kernel/`](../bidhaalink/prompts/002-shared-kernel/) | Cross-platform identity, security, service contracts and other shared capabilities |
| 003 | Social Feed | [`003-social-feed.md`](../bidhaalink/003-social-feed.md) | [`003-social-feed/`](../bidhaalink/prompts/003-social-feed/) | Social-first feed and its shared discovery surface |
| 004 | Health | [`004-health.md`](../bidhaalink/004-health.md) | [`004-health/`](../bidhaalink/prompts/004-health/) | Health discovery, provider profiles, workflows and handoffs |
| 005 | Education and Training | [`005-education-training.md`](../bidhaalink/005-education-training.md) | [`005-education-training/`](../bidhaalink/prompts/005-education-training/) | Education and training categories and workflows |
| 006 | Agriculture | [`006-agriculture.md`](../bidhaalink/006-agriculture.md) | [`006-agriculture/`](../bidhaalink/prompts/006-agriculture/) | Agriculture discovery and domain workflows |
| 007 | Real Estate | [`007-real-estate.md`](../bidhaalink/007-real-estate.md) | [`007-real-estate/`](../bidhaalink/prompts/007-real-estate/) | Property discovery and domain workflows |
| 008 | Hospitality | [`008-hospitality.md`](../bidhaalink/008-hospitality.md) | [`008-hospitality/`](../bidhaalink/prompts/008-hospitality/) | Accommodation and hospitality workflows |
| 009 | Travel and Leisure | [`009-travel-leisure.md`](../bidhaalink/009-travel-leisure.md) | [`009-travel-leisure/`](../bidhaalink/prompts/009-travel-leisure/) | Travel and leisure discovery and handoffs |
| 010 | Events and Entertainment | [`010-events-entertainment.md`](../bidhaalink/010-events-entertainment.md) | [`010-events-entertainment/`](../bidhaalink/prompts/010-events-entertainment/) | Events and entertainment workflows |
| 011 | FinTech and Financial Services | [`011-fintech-financial-services.md`](../bidhaalink/011-fintech-financial-services.md) | [`011-fintech-financial-services/`](../bidhaalink/prompts/011-fintech-financial-services/) | Financial discovery, safe handoffs and related services |
| 012 | Automotive and Transport | [`012-automotive-transport.md`](../bidhaalink/012-automotive-transport.md) | [`012-automotive-transport/`](../bidhaalink/prompts/012-automotive-transport/) | Automotive, transport and logistics workflows |
| 013 | Shared Retail Admin | [`013-retail-admin.md`](../bidhaalink/013-retail-admin.md) | [`013-retail-admin/`](../bidhaalink/prompts/013-retail-admin/) | Shared administration for retail-aligned categories |
| 014 | Shared Service Admin | [`014-service-admin.md`](../bidhaalink/014-service-admin.md) | [`014-service-admin/`](../bidhaalink/prompts/014-service-admin/) | Shared administration for service-aligned categories |
| 015 | Integration and Launch | [`015-integration-launch.md`](../bidhaalink/015-integration-launch.md) | [`015-integration-launch/`](../bidhaalink/prompts/015-integration-launch/) | Cross-module integration, quality, deployment and launch gates |

### Resolving the two “001” labels

Legacy source IDs 000 and 001 are distinct. The current working set labels the platform-definition copy as
“001 — Full platform definition” while retaining a separate “001 — Repository architecture” document. This is a
working-label collision, not two copies of the same source. Use the legacy source ID in the first column above when
tracing requirements or citing the original sequence. Do not silently shift the IDs of Shared Kernel or later domains.

## Supplemental and later material

These are additions or reviews, not replacements for the primary 000–015 sequence:

| Material | Repository location | Relationship and authority |
|---|---|---|
| Trust, Safety and Privacy (002A) | [`002A-trust-safety-privacy.md`](../bidhaalink/002A-trust-safety-privacy.md), [`PROMPTS.md`](../bidhaalink/prompts/002A-trust-safety-privacy/PROMPTS.md) | Cross-cutting addition derived from the Kernel and explicitly identified parts of Appendix B; complete before Social Feed/domain launch work |
| Appendix A completeness review | [`001-platform-completeness-review.md`](../bidhaalink/001-platform-completeness-review.md), [`001-platform-completeness-review/`](../bidhaalink/prompts/001-platform-completeness-review/) | Supplemental proposals and legacy prompts; reconcile and approve proposals before implementation |
| Betting and Gaming | [`016-betting-gaming.md`](../bidhaalink/016-betting-gaming.md), [`PROMPTS.md`](../bidhaalink/prompts/016-betting-gaming/PROMPTS.md) | Additional regulated domain derived from the dedicated Betting PDF and its Appendix C; does not establish licensing or operator authorization |
| Government and accountability | [`017-government-accountability.md`](../bidhaalink/017-government-accountability.md), [`PROMPTS.md`](../bidhaalink/prompts/017-government-accountability/PROMPTS.md) | Additional domain derived from Appendix B; not an official government or election register |
| Cross-platform amendments | [`001-platform-amendments.md`](../bidhaalink/001-platform-amendments.md) | Contains Appendices B and D. Apply amendments to earlier material only where an explicit change or assignment is stated |
| Review-only legacy sources | [`review-only/`](../bidhaalink/prompts/001-platform-completeness-review/review-only/) | Retained for traceability; not executable requirements and not an alternate source of truth |

The intended primary execution order and supplemental placement are summarized in
[`docs/bidhaalink/README.md`](../bidhaalink/README.md). The explicit dependency ordering for 002A and the supplemental
post-sequence review remains as stated in that README and in the relevant module documents.

## Precedence and change control

1. The supplied primary source documents define the initial requirements. Appendix B records confirmed product and
   architecture decisions; Appendix D records implementation governance and source-traceability assignments.
2. An amendment supersedes earlier wording only for the specific requirement it explicitly changes. Unrelated base
   requirements remain in force.
3. The dedicated Betting source governs Betting-specific details within its stated scope. It does not authorize a
   licence, operator integration, or changes to shared identity/security boundaries.
4. The Markdown module documents and prompt files are normalized working copies and execution aids. They preserve
   source references but do not silently override the source PDFs.
5. Appendix A proposals and files under `review-only/` are not approved requirements by inclusion alone. Record an
   explicit decision before promoting any unique proposal.

## Source-file availability

The repository currently contains a consolidated master PDF and a dedicated Betting & Gaming PDF, not 15 separately
named primary PDFs. The primary documents 000–015 above are mapped to the consolidated master and their normalized
working copies. No filenames are invented for individual source PDFs that are not present. If the separately issued
original PDFs are supplied later, add their exact filenames, page ranges and provenance to the source register without
removing the consolidated source.

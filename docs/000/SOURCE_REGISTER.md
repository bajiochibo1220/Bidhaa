# BidhaaLink Source Register

This register records files actually found in the repository and how they relate to the implementation sequence. It
does not infer approval, legal authority, provider availability, or completeness from a file's presence.

## Supplied source-of-record files

| Source filename | Status | Purpose / coverage | Priority and handling |
|---|---|---|---|
| [`BidhaaLink_Complete_Master_System_Document_Nov_2026.pdf`](../../BidhaaLink_Complete_Master_System_Document_Nov_2026.pdf) | Present at repository root | Consolidated primary source for Documents 000–015 and the included appendices | Primary source of record for the material it contains. Future-state requirements; apply Appendices B and D only where they explicitly refine or assign earlier requirements |
| [`BidhaaLink_Betting_Gaming_Module_Specification.pdf`](../../BidhaaLink_Betting_Gaming_Module_Specification.pdf) | Present at repository root | Dedicated 13-page Betting & Gaming module source; the normalized working copy also identifies the Appendix C cross-platform requirements | Module-specific source for Betting details, subject to shared platform/security rules. It is not evidence of a licence, operator agreement, or authorization |

The filesystem scan found these two PDFs. The prompt mentions an original set of 15 PDFs, but 15 separately named PDFs
are not present in the repository. The consolidated master is the available source for the primary document sequence.
Do not invent filenames or claim to have independently inspected absent files. If the individual PDFs are later
provided, register their exact names and page mappings here.

## Amendments and supplemental source material

| Source / working filename | Status | Purpose | Priority and handling |
|---|---|---|---|
| [`docs/bidhaalink/001-platform-amendments.md`](../bidhaalink/001-platform-amendments.md) | Present; normalized from the master source | Appendix B confirmed product/architecture decisions and Appendix D implementation governance/source traceability | Later amendment source. It refines the base only where it explicitly says so; it does not claim implementation or blanket legal compliance |
| Appendix A, represented by [`docs/bidhaalink/001-platform-completeness-review.md`](../bidhaalink/001-platform-completeness-review.md) | Present; normalized from the master source | Completeness review and supplemental proposals | Review material, not automatically approved. Reconcile proposals with the confirmed baseline before implementation |
| [`docs/bidhaalink/016-betting-gaming.md`](../bidhaalink/016-betting-gaming.md) | Present; normalized from the dedicated Betting PDF and Appendix C | Betting discovery, operator boundaries, safeguards and implementation sequence | Applies to the Betting domain. Must not be read as a claim of licensing or an enabled regulated service |
| [`docs/bidhaalink/002A-trust-safety-privacy.md`](../bidhaalink/002A-trust-safety-privacy.md) | Present; derived from the master Kernel and Appendix B | Cross-cutting trust, safety and privacy foundation | Supplemental requirements where stated; domain policies and legal review remain necessary |
| [`docs/bidhaalink/017-government-accountability.md`](../bidhaalink/017-government-accountability.md) | Present; derived from Appendix B | Government, election and public-project accountability domain | Supplemental future-state requirements; not an official register, partnership or legal approval |

## Primary sequence working copies

Each working copy is explicitly identified in its header as a text-normalized derivative; the supplied master PDF
remains its source of record. The repository document IDs and prompt folders are cross-referenced in
[`DOCUMENT_MAP.md`](DOCUMENT_MAP.md).

| Working copy | Primary source |
|---|---|
| [`001-platform-definition.md`](../bidhaalink/001-platform-definition.md) | Master source, legacy Document 000 |
| [`001-repository-architecture.md`](../bidhaalink/001-repository-architecture.md) | Master source, legacy Document 001 |
| [`002-shared-kernel.md`](../bidhaalink/002-shared-kernel.md) and [`002-shared-kernel-source-overview.md`](../bidhaalink/002-shared-kernel-source-overview.md) | Master source, legacy Document 002 |
| [`003-social-feed.md`](../bidhaalink/003-social-feed.md) | Master source, Document 003 |
| [`004-health.md`](../bidhaalink/004-health.md) | Master source, Document 004 |
| [`005-education-training.md`](../bidhaalink/005-education-training.md) | Master source, Document 005 |
| [`006-agriculture.md`](../bidhaalink/006-agriculture.md) | Master source, Document 006 |
| [`007-real-estate.md`](../bidhaalink/007-real-estate.md) | Master source, Document 007 |
| [`008-hospitality.md`](../bidhaalink/008-hospitality.md) | Master source, Document 008 |
| [`009-travel-leisure.md`](../bidhaalink/009-travel-leisure.md) | Master source, Document 009 |
| [`010-events-entertainment.md`](../bidhaalink/010-events-entertainment.md) | Master source, Document 010 |
| [`011-fintech-financial-services.md`](../bidhaalink/011-fintech-financial-services.md) | Master source, Document 011 |
| [`012-automotive-transport.md`](../bidhaalink/012-automotive-transport.md) | Master source, Document 012 |
| [`013-retail-admin.md`](../bidhaalink/013-retail-admin.md) | Master source, Document 013 |
| [`014-service-admin.md`](../bidhaalink/014-service-admin.md) | Master source, Document 014 |
| [`015-integration-launch.md`](../bidhaalink/015-integration-launch.md) | Master source, Document 015 |

## Working aids and review-only material

- [`docs/bidhaalink/README.md`](../bidhaalink/README.md) defines the current execution order and source/prompt map.
- Prompt folders under [`docs/bidhaalink/prompts/`](../bidhaalink/prompts/) contain source-derived bounded tasks. They
  are execution aids; prompt numbering restarts in each folder and does not change legacy document IDs.
- `docs/architecture/`, `docs/api/`, `docs/security/`, `docs/operations/`, and `docs/decisions/` contain supporting
  contracts, runbooks, templates and decisions. They are not independent replacements for the source PDFs.
- [`review-only/source-prompt-000-system-bible.md`](../bidhaalink/prompts/001-platform-completeness-review/review-only/source-prompt-000-system-bible.md)
  and [`review-only/source-prompt-000-platform-scaffold.md`](../bidhaalink/prompts/001-platform-completeness-review/review-only/source-prompt-000-platform-scaffold.md)
  are explicitly marked review-only because they conflict with or duplicate the current source series. Do not execute
  them as standalone sources of truth.

## Supersession rule

Record a requirement as superseded only when a later source explicitly changes that requirement. Appendices B and D
provide confirmed decisions and governance assignments, but do not blanket-replace the primary source. Appendix A
proposals remain proposals until an authorized decision promotes them. The dedicated Betting source governs its own
module details without overriding unrelated shared-platform requirements.

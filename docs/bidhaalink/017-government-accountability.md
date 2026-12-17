# 017 — Government, elections, and public-project accountability

> **Status:** Additional domain specification derived from Appendix B of the master document. This domain is not an official government or electoral register, and inclusion here does not establish a partnership, election authority, or legal approval.
>
> **Dependencies:** Read [001 — Full platform definition](001-platform-definition.md), [001 — Cross-platform amendments](001-platform-amendments.md), [002 — Shared Kernel](002-shared-kernel.md), and [003 — Social Feed](003-social-feed.md). Execute only one prompt at a time from [`prompts\017-government-accountability\PROMPTS.md`](prompts/017-government-accountability/PROMPTS.md).

## 1. Purpose and boundaries

Provide a trustworthy public-information and citizen-feedback experience for government offices, leaders, election-cycle participants, public announcements, and projects. BidhaaLink presents attributed information and evidence-aware status; it does not certify that a public claim is true merely because it was posted, popular, or supplied by an official profile.

The domain reuses the shared BidhaaLink account and Kernel services. It owns government geography, office and term history, election-cycle participant records, project records, jurisdictional feed scopes, evidence submissions, and review outcomes. Official government systems and election authority records remain external unless an authorized, documented integration exists.

## 2. Geographic model and access

Model administrative boundaries as durable, versioned records. The user-facing path may be **Country → County → Constituency → Ward**, while the data model must support boundary identifiers, parent-child relationships, effective dates, source/provenance, and changes over time.

Every government post, project, announcement, search result, notification, AI summary, API response, and publishing permission carries one or more explicit scopes: national, county, constituency, ward, or affected-area set. The same scope policy must apply on every surface. A personalized local feed uses a verified home jurisdiction; users may deliberately browse other public jurisdictions. Browsing does not grant local feedback or participation rights.

## 3. Permanent offices and election-cycle records

Keep places and public offices stable while officeholders and election participants change:

- A constituency or ward is a geographic record, not a person’s profile.
- An elected office is a durable position with dated officeholder terms and authorization evidence.
- An aspirant’s self-declared profile, agenda, campaign information, and election cycle are separate records.
- Preserve dated agendas, prior officeholders, and unsuccessful aspirant records under an approved retention policy so historical comparisons remain possible.
- Never label a platform participant as officially nominated, eligible, endorsed, or present on an authority’s register unless a lawful, verified basis supports that exact claim.

## 4. Project status and evidence

Represent a project as a scoped record with responsible government level(s), affected areas, funding/contract references where publishable, source links, dates, status history, and evidence. Candidate statuses include proposed, approved/funded, contracted, under construction, physically completed, operational, delayed, suspended, and cancelled.

Keep the government’s claim, local feedback, documentary evidence, and independent findings distinct. Physical completion is not the same as a functioning service. Attribute inherited, shared-funded, and cross-jurisdiction projects carefully. Publish methodology, provenance, uncertainty, and review status for summaries or comparisons.

## 5. Local citizen feedback

Public project pages are readable by all users. Local resident feedback is restricted server-side to verified residents of the affected area(s): a ward project to the relevant ward(s), a county project to eligible county residents, and a cross-county project to affected jurisdictions. Residence is not voter registration. A separate evidence-submission channel may accept material from journalists, auditors, contractors, or other knowledgeable sources, but must label it separately from local resident feedback.

Feedback may include “I can confirm this is completed,” “I dispute the completion claim,” or “I cannot confirm,” with an optional explanation and evidence. Feedback is an input, not proof. Conflicts trigger review, preserve the jurisdiction basis and effective date, and must not be resolved by popularity alone. Avoid enabling repeated residence changes intended to manipulate an outcome.

## 6. Trust, privacy, and neutral presentation

Use the shared identity for authentication and scoped role checks. Verify any person authorized to publish as an officeholder or official account. Keep public browsing separate from participation eligibility. Apply least privilege, consent where required, privacy controls, audit trails, appeals, and purpose-limited evidence retention.

Paid promotion must be labelled and must not alter neutral factual records, licence/verification status, project evidence, or civic feed scope. Proposed fees and monetization remain unapproved until legal review of election advertising, political communication, campaign finance, and relevant local rules. Do not claim BidhaaLink is an electoral authority.

## 7. Quality and release KPIs

- **Scope consistency:** 100% of government content and endpoints carry a validated geographic scope; feed, search, notifications, AI, API, and publishing tests enforce the same policy.
- **Participation authorization:** 100% of feedback writes enforce verified affected-area eligibility on the server; unauthorized attempts create no feedback record.
- **Evidence integrity:** 100% of project status changes retain actor, time, source, prior/new state, and review outcome; feedback is never rendered as authoritative proof.
- **Identity accuracy:** zero platform profiles are described as official electoral registrations without verified authority.
- **Privacy and audit:** zero cross-user or cross-jurisdiction data leakage in the focused access tests; all privileged edits are audited.
- **Release:** unresolved legal or verification prerequisites keep affected publishing and monetization functions disabled.

## 8. Source

The originating requirements are in [Appendix B — Confirmed product and architecture decisions](001-platform-amendments.md), especially government/election accountability and local citizen feedback. The original source remains the [master PDF](../../BidhaaLink_Complete_Master_System_Document_Nov_2026.pdf).

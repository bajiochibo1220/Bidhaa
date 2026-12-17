# BidhaaLink Privacy and Compliance Baseline

## Purpose and status

This baseline defines information governance expectations for future data
models, APIs, workflows, and launches. It is not a privacy notice, legal
opinion, completed impact assessment, certification, or claim that BidhaaLink
complies with any jurisdiction's laws.

The baseline follows the [system definition](../SYSTEM_DEFINITION.md), the
[Shared Kernel data and integration boundaries](../bidhaalink/002-shared-kernel.md),
the [Trust, Safety, and Privacy specification](../bidhaalink/002A-trust-safety-privacy.md),
and the [category taxonomy](CATEGORY_TAXONOMY.md). Security incidents and
high-risk identity changes must also follow
[Security Vault Requirements](SECURITY_VAULT_REQUIREMENTS.md).

## Core information-governance rules

1. **Identify an owner and purpose.** Every data set, API field, event, and
   external transfer has a named data owner, purpose, source, allowed
   recipients, access policy, retention rule, and failure behavior.
2. **Collect the minimum needed.** Do not collect a field “just in case.”
   Prefer a verified status and minimal audit evidence over indefinite copies
   of source identity or business documents where that is sufficient.
3. **Separate legal basis from consent.** Record the applicable legal basis
   and provide clear consent where consent is the appropriate basis or a
   required disclosure control. A consent record does not make an otherwise
   unauthorized or unlawful use permissible.
4. **Apply purpose limitation.** Use data only for its stated purpose. Do not
   repurpose private domain activity for public profiles, unrelated advertising,
   AI training, or general feed ranking without a documented basis, appropriate
   transparency, and required user controls.
5. **Authorize every access.** Check the person, role, organization,
   resource, purpose, jurisdiction, consent, and current restrictions. Deny
   by default when required information is absent or unverifiable.
6. **Protect and audit sensitive data.** Encrypt in transit and at rest using
   approved designs, restrict staff access, redact secrets and sensitive
   content from ordinary logs, and retain access evidence under an approved
   schedule.
7. **Respect domain and institutional ownership.** A shared BidhaaLink sign-in
   does not merge health, education, financial, government, employment, or
   betting records. External credentials and private institution records stay
   with their owner unless a separately authorized integration establishes
   documented boundaries.
8. **Do not infer compliance.** Every new category, provider, data flow, and
   country requires the appropriate privacy, security, safety, and legal
   review before release.

## Data classification and default access

| Class | Examples | Default access and handling |
|---|---|---|
| **Public** | Approved public organization profiles, offerings, public notices, public event details, and public posts. | May be displayed or indexed only after an authorized publisher makes it public. Public availability is not proof of accuracy, completeness, endorsement, or permission to repurpose it. |
| **Internal** | Non-public operations settings, staff procedures, case routing, internal correspondence, and non-public commercial configuration. | Available only to authorized organization or platform staff for their assigned duties. Not exposed to public search, feed ranking, or other tenants. |
| **Personal** | Account contact details, private messages, preferences, saved items, location data, applications, inquiries, and user-linked transaction records. | Available to the person and services that need it for a documented purpose, subject to consent/legal basis, role, and domain policy. Do not make private by default data public by accident. |
| **Sensitive / restricted** | Health or patient data, financial and payment information, identity or verification evidence, education records, children's data, precise location, private government records, sensitive employment or political information, and restricted safety evidence. | Minimize and keep private by default; use purpose-specific access, stronger safeguards, limited staff queues, encryption, audit, and explicit retention/deletion rules. Do not use in public profiles or unrelated analytics/recommendations. |

Classification follows the field's context, not only its table or API. A field
that is public in one workflow can be personal or sensitive in another. Every
model and event must state its classification and permitted uses.

## Consent, disclosure, and access rules

For each consented disclosure, record the person or organization granting
consent, purpose, recipient, specific data or category, scope, time, expiry or
review condition, and revocation state. Present the choice in understandable
language before disclosure; do not bundle unrelated purposes into one
unavoidable action.

Consent must be:

- specific enough for the user to understand who receives what and why;
- recorded with the version of the notice or purpose presented;
- limited to the approved recipient and minimum necessary fields;
- revocable through an accessible path when consent is the applicable control;
  and
- checked again at use time so expired, withdrawn, or inapplicable consent does
  not authorize disclosure.

Where another lawful basis applies, record it separately and provide the
required notice and controls. A user clicking an external Handoff is not
blanket consent to share their BidhaaLink profile, credentials, or unrelated
records.

For every API and event, specify:

- the data owner, caller, recipient, purpose, and user/organization scope;
- allowed fields, classification, source, and whether the user made it public;
- authorization and consent/legal-basis checks, including revocation behavior;
- retention and deletion triggers, audit requirements, and error responses; and
- external processing, storage region, subprocessors, and cross-border transfer
  review where applicable.

## Retention, export, correction, and deletion

No universal retention duration is approved by this baseline. Each data class
and workflow must have a schedule stating the purpose, legal or policy basis,
retention period or event-based trigger, owner, access roles, deletion method,
backup behavior, and any legal/safety/dispute hold process. Do not retain data
indefinitely because storage is inexpensive or because it may be useful later.

Where applicable and legally supported, provide the person with accessible
ways to:

- request access to personal data and understand its source and use;
- correct inaccurate account or profile information;
- export their data in a usable, secure format;
- withdraw relevant consent and stop future processing based on it; and
- request deletion or account closure.

Requests must be authenticated proportionately, routed to each responsible
data owner, and tracked to completion or a documented exception. A legal,
security, or dispute hold must have a reason, approver, scope, review date, and
expiry/release condition. It must not be used as a blanket reason to retain
unrelated data.

Deletion design must account for primary stores, replicas, search indexes,
caches, derived copies, analytics, external processors, and backups. If an
immediate deletion from an immutable backup is not feasible, document its
isolation, expiry, restore-time deletion handling, and user-facing explanation.
Retention periods and statutory exceptions are jurisdiction-specific and
remain open until reviewed.

## Sector-sensitive data and handoff boundaries

| Sector or workflow | Sensitive information and minimization rule | External ownership and handoff |
|---|---|---|
| **Health** | Patient, diagnostic, prescription, laboratory, insurance, and treatment information is sensitive. Do not build a clinical record or collect such data merely to support discovery or an appointment link. | Hospitals and providers retain patient and clinical records. Use an official patient portal or service Handoff unless a separately approved health integration defines purpose, consent, security, and retention. |
| **Education and training** | Student identity, enrollment, grades, exams, transcripts, and learning records are sensitive. Collect only application information needed by an explicitly approved BidhaaLink workflow. | Schools and institutions retain student records and portal credentials. Link to their official application, learning, results, or fee service where appropriate. |
| **Financial services and payments** | Bank-account, credit, insurance, transaction, payout, and payment credentials are sensitive. Never collect external banking passwords or raw card security codes. | Banks and authorized providers own their accounts, applications, and financial records. A payment adapter or handoff requires its own agreement and authorization; a payment request is not proof of settlement. |
| **Employment and professional services** | CVs, applications, qualifications, client files, and professional case information may be personal, confidential, or regulated. Limit use to the specific opportunity or service and authorized recipients. | Employers, recruiters, and professionals own their private systems and client files. A referral or application handoff does not imply access to the recipient's records or a successful outcome. |
| **Government and civic participation** | Identity, residence, eligibility, political views, resident feedback, and government-service records may be sensitive. Enforce jurisdiction and role requirements server-side and preserve only necessary evidence. | Agencies retain private case files, credentials, and official records. Public project information and authorized resident feedback are distinct from an official government transaction or election register. |
| **Children and safety cases** | Children's data, reports, abuse-related evidence, and safety investigations require strict minimization and specialist access. Do not circulate or copy harmful material for ordinary review. | Use approved specialist and legal escalation paths. General support staff and unrelated domains must not receive restricted evidence. |
| **Betting and Gaming** | Eligibility, self-exclusion, wagers, betting history, balances, and operator account data are sensitive and must remain separately controlled. | Operators or expressly authorized providers retain operator credentials, balances, wagers, and settlements. Shared BidhaaLink identity is not authorization to receive those records. |
| **Identity and business verification** | Government/business documents and credential evidence are sensitive. Collect only when justified, encrypt and restrict access, and prefer retaining verification results plus necessary audit evidence over full source-document copies. | Verification providers or public registries remain their own data owners. Any check or integration requires an approved purpose, minimum-field contract, and retention decision. |
| **Small-business operations** | Customer contacts, order details, bookings, and inventory may be personal or commercially sensitive. Limit staff access to the organization's assigned tasks and retain only as needed. | These are BidhaaLink-owned records only when the workflow is explicitly enabled and authorized. An organization's external CRM, payment account, or internal operations system remains external. |

## Incident handling

Treat suspected unauthorized access, disclosure, loss, alteration, or
misdirection of personal or sensitive information as a security/privacy
incident. The responsible teams must:

1. detect and triage the report, identify affected data classes, users,
   jurisdictions, systems, and processors, and assign an accountable owner;
2. contain access or disclosure without destroying evidence; revoke credentials
   or tokens and restrict affected integrations when appropriate;
3. preserve minimal, protected evidence and assess cause, scope, and likely
   impact;
4. involve security, privacy, domain, legal, and safety owners as required;
5. determine whether and how affected people, authorities, providers, or
   partners must be notified under applicable rules and approved plans;
6. recover safely, correct the underlying control, and document follow-up
   actions and a post-incident review.

Notification duties and timelines must be determined by qualified legal/privacy
owners for the affected jurisdictions. Do not claim that a breach is contained
or legally reportable/non-reportable before an evidence-based assessment.
Use the existing
[incident-response process](../security/incident-response.md); do not put live
incident secrets or identifiers into documentation or general tickets.

## Jurisdiction review checklist

No jurisdiction is launch-ready until an accountable privacy/legal owner
completes and records the applicable review. The checklist is operational and
does not itself establish compliance.

### Kenya-first review

- [ ] Identify the responsible legal entities and whether BidhaaLink acts as
      controller, processor, joint controller, or another role for each
      purpose and flow.
- [ ] Have qualified Kenya privacy counsel assess applicable privacy and
      data-protection law, regulations, regulator guidance, registration or
      representative obligations, and any required impact assessments.
- [ ] Document each processing purpose and lawful basis; confirm when consent
      is required, how it is collected/withdrawn, and what notice is needed.
- [ ] Map personal/sensitive data, vendors, hosting locations, subprocessors,
      transfers, access roles, retention, deletion, and backup behavior.
- [ ] Review data-subject rights handling, identity verification for requests,
      response processes, statutory exceptions, and complaint/escalation paths.
- [ ] Assess breach detection, evidence preservation, notification duties and
      timelines, regulator/individual communications, and incident ownership.
- [ ] Review requirements for children, health, education, finance, employment,
      public-sector information, political content, and Betting & Gaming before
      enabling each sector workflow.
- [ ] Assess marketing, analytics, cookies/device identifiers, profiling,
      sponsored content, AI retrieval/training, and cross-category matching.
- [ ] Confirm payment-provider, financial-services, consumer, accessibility,
      cybersecurity, records-management, and sector-specific approvals with
      the relevant specialists before enabling those capabilities.
- [ ] Approve localized privacy notices, consent UI, support procedures,
      processor contracts, retention schedules, and public-facing claims.

### Additional review for each international jurisdiction

- [ ] Identify local controller/processor roles, registration, representative,
      DPO, localization, or other establishment requirements.
- [ ] Map local lawful bases, sensitive/special-category rules, consent age,
      children's safeguards, data-subject rights, and complaint mechanisms.
- [ ] Assess cross-border transfer restrictions, adequacy or transfer
      mechanisms, hosting location, onward transfers, and processor contracts.
- [ ] Determine local breach notification duties, deadlines, regulator contacts,
      and individual notice requirements.
- [ ] Review local health, education, financial, employment, government,
      political, consumer, advertising, and gambling-related rules as relevant
      to the categories being launched.
- [ ] Validate language, accessibility, currency, dates, units, address and
      phone formats, cultural context, and local notice translations.
- [ ] Confirm local payment/data providers, subprocessors, retention/deletion
      rules, audit access, and incident-response responsibilities.
- [ ] Record launch conditions, excluded features, required contracts,
      unresolved legal questions, decision owners, approval evidence, and the
      next review trigger.

## Data-model and API readiness checklist

Before creating or exposing a field, event, or endpoint, its owner must answer:

1. What purpose does this data serve, and is each field necessary?
2. Who is the source and owner? Is it public, internal, personal, or sensitive?
3. Who may read, write, export, correct, or delete it, and under which
   organization, role, consent, and jurisdiction scope?
4. What legal basis and notice apply? Is consent required, and how is
   revocation enforced?
5. Is the data copied to another domain, analytics, AI, search, a provider, or
   an external institution? What exact fields and recipient are approved?
6. What retention trigger, deletion path, backup behavior, audit evidence, and
   legal-hold process apply?
7. What failure response prevents unauthorized or stale data from being
   disclosed?

An unanswered question is a design blocker for that field or flow, not
permission to use a broad default.

## Open decisions

Data-retention periods, legal bases per processing purpose, identity proofing,
localization and data-residency choices, international transfer mechanisms,
processor inventory, rights-request timelines, child age-assurance method,
incident notification thresholds, and sector-specific regulatory approvals
remain open. Record each decision with evidence, an accountable approver,
affected APIs/models, and a review trigger before launch.

No blanket legal compliance, regulator approval, or live institutional data
access is claimed by this document.

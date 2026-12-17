# BidhaaLink Internal Operations and Trust

## Purpose and status

This document defines proposed internal staff responsibilities and trust
operations for the platform. It is not evidence that staff teams, review
queues, verification providers, or internal tools are deployed. Role titles
never grant unlimited access.

The model follows the
[user and account boundaries](USERS_AND_ACCOUNT_TYPES.md),
[Security Vault requirements](SECURITY_VAULT_REQUIREMENTS.md), the
[Trust, Safety, and Privacy specification](../bidhaalink/002A-trust-safety-privacy.md),
and the [privacy baseline](PRIVACY_AND_COMPLIANCE.md).

## Operating principles

- Authenticate staff separately from organization accounts and require
  stronger authentication for privileged roles.
- Authorize every action by staff role, case, purpose, resource, and data
  classification. Default to the minimum fields needed.
- Separate request, review, approval, and execution for sensitive or
  consequential actions.
- Record access and decisions with a reason, policy version, actor, time, and
  protected evidence reference. Do not copy secrets or unnecessary sensitive
  content into ordinary logs.
- Keep verification, moderation, fraud, support, finance, and security duties
  in distinct scopes and queues. A staff member receives additional duties
  only through an explicit, reviewed grant.
- Preserve user notice, appeal, escalation, and incident-response paths where
  applicable. Uncertain or high-impact decisions require human review.

## Staff role matrix

| Staff role | Bounded responsibilities and permissions | Must not do by virtue of this role | Escalation and accountability |
|---|---|---|---|
| **Founder / Super Admin** | Approve platform direction and explicitly assigned business decisions; request access through documented, auditable workflows. | Bypass authentication, authorization, privacy, audit, separation of duties, or legal approval; browse all user or organization records by default. | Sensitive access or changes use the same case, approval, and audit process as other staff; conflicts are independently reviewed. |
| **CTO / Engineering** | Maintain application architecture, deployments, and service reliability; access technical diagnostics and synthetic/test data. | Use production access to inspect private content or change payout, verification, moderation, or user records without a separate approved case role. | Escalate security-sensitive changes to Security; use reviewed break-glass access only for a documented incident. |
| **CISO / Security** | Define security controls, investigate security events, manage incident coordination, and review privileged access. | Make domain eligibility, legal, financial, or moderation decisions solely because of security authority; access unrelated private data. | Escalate privacy, safety, and regulated-service impacts to their named owners; preserve evidence and audit security actions. |
| **Finance** | Reconcile authorized platform transactions, review finance cases, and propose approved pricing or finance controls. | Independently request and approve the same payout change; enable custody, settlement, lending, or other regulated services without approval; view unrelated health or identity evidence. | Use provider-authoritative records and a separate approver for sensitive changes; escalate discrepancies and disputes to Risk/Legal as required. |
| **Legal** | Advise on legal requests, holds, jurisdiction questions, contracts, and regulatory escalation within an assigned matter. | Use a legal role as standing access to all data or direct authority to change product records without authorization. | Record the matter, scope, decision owner, and legal basis; coordinate with Privacy and Security for disclosure or incident handling. |
| **Compliance** | Maintain compliance controls, obligation tracking, and assigned review cases. | Declare blanket legal compliance, approve a provider or license without evidence, or access data unrelated to the case. | Escalate unresolved jurisdiction or licensing decisions to accountable legal/business owners and block launch where required. |
| **Data Governance / Privacy** | Maintain data inventory, classification, purpose, retention, rights-request processes, and privacy review evidence. | Browse sensitive records for general analysis or override the data owner's access rules. | Request narrowly scoped evidence for a documented review; escalate incidents to Security and Legal/Privacy owners. |
| **Verification / KYB** | Review organization ownership, identity, professional, or licensing evidence only for assigned checks and approved criteria; set a scoped verification status. | Claim that a check guarantees quality, legal compliance, or future conduct; alter financial, moderation, or unrelated organization records. | Record evidence source, scope, result, reviewer, expiry/recheck, and appeal route; escalate conflicts or suspected fraud to authorized reviewers. |
| **Trust and Safety lead** | Own approved safety policy, moderation quality, escalation operations, and specialist case routing. | Treat a single automated classifier as final authority or grant all moderators access to child-safety and identity evidence. | Review high-impact cases, policy consistency, appeals, and specialist escalation with restricted evidence access. |
| **Content moderator** | Review assigned content reports and screening cases; apply only actions allowed by the current policy and queue. | Access identity documents, payout records, unrelated private messages, or specialist child-safety evidence without a separate explicit grant; download or circulate prohibited material for investigation. | Record reason and policy version; escalate uncertain, severe, or high-impact cases to the Trust and Safety lead and provide applicable notice/appeal. |
| **Fraud and disputes reviewer** | Triage fraud signals and review assigned disputes using minimum necessary transaction and case evidence. | Treat an automated flag as proof, decide unrelated content/verification cases, or promise a payment-provider outcome. | Escalate financial, safety, or legal issues to the respective owner; preserve provider references and record the decision and appeal status. |
| **Support Tier 1** | Help with navigation, public listing questions, and basic account guidance using approved scripts and public or low-sensitivity account status. | Request passwords or recovery codes, change ownership/payout details, access sensitive documents, or bypass account recovery. | Route identity, payment, safety, privacy-rights, and suspected-compromise issues to the appropriate restricted queue. |
| **Support Tier 2** | Handle authenticated, assigned account or organization cases with a limited set of account facts needed for resolution. | Make high-risk identity, ownership, payout, or eligibility decisions; access unrelated organization or domain records. | Escalate sensitive changes and evidence requests to specialist teams; log purpose and actions. |
| **Support Tier 3 / specialist support** | Resolve technically complex cases with case-scoped access to approved diagnostics or restricted information needed for the assigned task. | Convert technical access into general-purpose user-data access or approve their own high-risk change. | Use time-limited, reviewed access; involve Security, Privacy, Finance, or domain owners as appropriate. |
| **Platform Operations / Incident Commander** | Coordinate service operations, incident communications, recovery tasks, and operational checklists. | Read private domain content or change customer/business records without a separate authorization. | Coordinate approved responders; record timeline and decisions; hand off sensitive investigation to Security/Privacy/Legal owners. |
| **Regional Administrator** | Manage approved public information and configuration within an assigned region and delegated policy. | Access unrelated regions, private resident data, or legal/eligibility decisions outside the assigned scope. | Escalate jurisdiction ambiguity, government claims, or sensitive public issues to Legal, Data Governance, or Trust and Safety. |
| **Category Administrator** | Maintain approved category taxonomy, public content standards, and category-specific operational queues. | Change another category's policy/data or decide specialist eligibility without the relevant domain authority. | Escalate regulated, safety, verification, or financial cases to the relevant specialist owner. |

These are role templates. Actual staff assignments, identity proofing,
jurisdictional authority, and permission grants must be approved and recorded
before access is enabled.

## Internal tools versus organization-facing dashboards

Internal operations and organization administration are separate trust
boundaries:

- **Organization-facing dashboards** let an authorized organization owner or
  delegate manage only that organization's public profile, staff, offerings,
  and explicitly enabled workflows.
- **Internal staff tools** provide queues and evidence for assigned platform
  duties such as moderation, verification, fraud, support, privacy, and
  security.
- Organization administrators do not see global platform queues, other
  tenants, platform-only risk signals, or staff records.
- Platform staff do not impersonate an organization member or reuse an
  organization login. Any approved support view is purpose-limited, read-only
  where possible, redacted, and audited.
- Staff views must separate identity documents, payment data, health data,
  child-safety evidence, and routine content reports. Access in one queue does
  not imply access in another.
- Internal UI labels and authorization checks must make the active principal,
  organization, case, and scope explicit; hiding a control in the UI is not an
  authorization boundary.

## Common case lifecycle

Use an auditable lifecycle for user reports, KYB/verification reviews, fraud
flags, disputes, and content-safety cases:

1. **Intake:** create a case identifier; record source, target, category,
   jurisdiction, timestamp, and initial urgency without copying unnecessary
   sensitive content.
2. **Triage:** classify the case and risk; apply immediate protective
   restrictions only under approved policy; route severe or legally sensitive
   matters to the specialist process.
3. **Assignment:** assign a reviewer with the correct role, training, and
   least-privilege evidence access. Check conflicts of interest and separate
   requesters from approvers.
4. **Review:** gather minimum necessary evidence; record its provenance,
   relevant policy version, uncertainties, and actions taken. Automated flags
   may prioritize but do not by themselves prove a violation.
5. **Decision:** record a reasoned outcome, authorized actor, supporting
   evidence references, time, and any restrictions or required follow-up.
6. **Notice and appeal:** provide a clear reason and appropriate appeal or
   dispute route, except where a documented safety/legal restriction changes
   what may be disclosed.
7. **Closure and retention:** record closure, unresolved issues, review/appeal
   status, retention basis, and deletion trigger. Restrict access after closure
   to approved audit or legal purposes.

Common states may include **new**, **triaged**, **assigned**, **pending
information**, **held for review**, **decided**, **appealed**, **escalated**,
and **closed**. Domain-specific workflows may add states but must not silently
skip required authorization, review, or audit.

## Trust and review workflows

### KYB and verification

1. Identify the organization, representative, requested verification scope,
   evidence source, purpose, and applicable criteria.
2. Collect only evidence necessary for the check; store it in restricted
   evidence storage, not a public profile or routine support queue.
3. A trained verifier reviews evidence against the documented criteria and
   records a status, scope, source, reviewer, date, and recheck/expiry trigger.
4. Publish only the verified claim's scope and status. A badge does not imply
   licensing or quality beyond the recorded check.
5. Route conflicts, suspected impersonation, or appeals to an independent
   reviewer; keep the evidence restricted.

The verification source, exact criteria, provider, retention period, and
jurisdictional requirements remain open until approved.

### User reports and content safety

1. Accept reports and block/contact-control actions through accessible
   channels; create a case and retain only necessary content/evidence
   references.
2. Screen under an approved policy. Content may be allowed, limited, held,
   removed, or escalated; uncertain or high-impact decisions receive human
   review.
3. Protect reporter privacy and reviewer safety. Keep child-safety and other
   severe evidence in specialist channels; ordinary staff must not download,
   forward, or recirculate prohibited content to investigate it.
4. Notify the affected user with an appropriate reason and appeal route where
   allowed. Record policy version, reason, decision, and appeal status.

### Fraud flags and disputes

1. A fraud signal opens or updates a case; the signal is a lead, not proof.
2. Apply only proportionate, policy-approved temporary controls while
   investigating; notify and protect affected parties where appropriate.
3. Review transaction/provider evidence with a role-scoped reviewer. Financial
   status is confirmed by the responsible provider, not an internal assumption.
4. For disputes, record the parties, evidence, timeline, decision owner,
   escalation, and appeal. Keep category-specific legal and financial
   responsibilities with the domain and provider.
5. Close with a reasoned outcome, notification, retained evidence basis, and
   any required recovery or remediation.

### Sensitive changes and privileged access

Payout-destination changes, organization ownership transfers, recovery-factor
changes, sensitive evidence access, and privileged staff grants must follow
the [Security Vault workflow](SECURITY_VAULT_REQUIREMENTS.md). At minimum,
require fresh authentication, scope/authority checks, an independent approval
where specified, notification, auditable decision, and recovery or appeal
handling. No staff member may request and approve the same sensitive change.
The approval path must be traceable from the original request through the
authorization check, reviewer, evidence references, decision, notification,
effective state, and any appeal or reversal.

## Audit, access review, and separation of duties

Each case and privileged action records:

- actor and active staff role;
- case, organization, resource, and jurisdiction scope;
- action, reason code, policy version, and time;
- evidence references and access purpose, not unnecessary raw evidence;
- decision-maker, independent approver where required, and outcome;
- notice, escalation, appeal, and closure state; and
- retention basis and review/deletion trigger.

Review staff access on role changes, departures, and a documented recurring
schedule. Remove expired or unnecessary grants and retain the review decision.
Use separation of duties for payout changes, ownership transfers,
verification appeals, refunds, and other high-impact actions. Emergency access
must be exceptional, narrow, time-limited, justified, logged, and reviewed
afterward.

## Open operational decisions

The following must be decided by accountable owners before launch: staffing and
on-call coverage, response and appeal service targets, verification sources
and criteria, evidence retention, risk thresholds, jurisdiction escalation,
emergency-access approval, reviewer training, and regulator/provider
notification responsibilities. No response-time target or live operational
capability is claimed here.

# BidhaaLink Security Vault Requirements

## Purpose and status

This document defines security requirements for account recovery, organization
ownership, payout-destination changes, impersonation, fraud, and privileged
staff access. It is a defensive design and review record, not evidence that a
Vault, payment provider, authentication factor, or fraud-control service is
implemented or available.

The requirements follow the
[system definition](../SYSTEM_DEFINITION.md), the
[Shared Kernel identity model](../bidhaalink/002-shared-kernel.md), and the
[source security and recovery requirements](../bidhaalink/001-platform-definition.md).
Security decisions with an implementation or provider impact must be recorded
through the [architecture decision process](../decisions/README.md).

## Assets and trust boundaries

| Asset | Security need |
|---|---|
| Person and organization identities, credentials, sessions, and recovery factors | Prevent takeover, impersonation, unauthorized recovery, and privilege escalation. |
| Organization ownership, staff memberships, and delegated permissions | Keep each organization isolated and make grants reviewable, scoped, and revocable. |
| Payout destinations, payment-provider references, and financial configuration | Prevent unauthorized redirection; do not expose credentials or enable custody without separate approval. |
| Identity, business-verification, and professional-credential evidence | Minimize collection, restrict access to the relevant case, encrypt and audit access, and follow an approved retention policy. |
| Staff tools, support cases, moderation records, and audit events | Enforce purpose-limited access, separation of duties, confidentiality, and traceability. |
| User and organization notifications | Alert existing trusted channels about high-risk changes without exposing secrets or sensitive full account details. |

Trust boundaries exist between a person and their account, a person and an
organization, one organization and another, BidhaaLink and its payment or
identity providers, BidhaaLink and an external institution, and platform staff
and sensitive evidence. Authentication at one boundary does not authorize
access across another.

## Threat scenarios and controls

| Threat | Potential impact | Required prevention and detection | Response and residual risk |
|---|---|---|---|
| **Unauthorized payout redirection** by a compromised owner account, impersonator, or malicious delegate | Future payments may be directed to an account not controlled by the organization; disputes and financial loss may follow. | Require fresh authentication using an existing trusted factor independent of the changed destination; validate destination ownership through an approved provider before enabling payouts; require an independent reviewer for a payout-destination change; notify existing verified contacts; record the old/new reference and decision in restricted audit evidence. | Keep the change pending until required checks and review pass. If challenged or suspicious, hold the change, restrict related high-risk actions, investigate, and follow the approved incident and dispute process. Provider checks, review delays, and recovery thresholds remain open decisions. |
| **Account takeover through a compromised email or recovery channel** | An attacker may take over a personal or business account, reset other factors, add staff, or redirect payments. | Do not accept control of an email address or phone number as sufficient proof when that same contact is being added or changed. Require fresh authentication and a pre-existing, independently verified factor for high-risk actions. Monitor sessions and high-risk changes; notify existing trusted contacts. | Provide a safe report-and-recovery route; revoke affected sessions and recovery tokens when takeover is suspected; freeze payout, ownership, and privileged-role changes pending review; verify recovery using the approved process and audit the result. If no trusted factor remains, route to restricted manual recovery rather than lowering the proof threshold. |
| **Business or professional impersonation** | A false representative may claim an organization, credential, or public authority and publish misleading information or gain access. | Verify organization authority and relevant credentials using appropriately independent evidence before showing a verification claim or granting sensitive actions. Scope badges to the check performed and recheck when evidence expires or ownership changes. | Restrict or suspend disputed authority, preserve evidence access controls, notify affected parties where appropriate, and offer a documented review/appeal. Verification sources and qualification criteria are not selected here. |
| **Fraud and social engineering** | A person may be deceived into disclosing credentials, approving a fraudulent request, or accepting false payment or provider status. | Use clear transaction status, phishing-resistant authentication where approved, destination-change alerts, abuse reporting, rate limits, and provider-authoritative payment states. Never ask a user to send passwords or recovery codes to staff. | Preserve relevant audit evidence, restrict suspicious actions, route cases to authorized fraud staff, and provide safe user guidance. Detection can reduce risk but cannot prevent every fraud attempt. |
| **Unauthorized staff access or misuse** | Staff may view identity, child-safety, health, financial, or payout evidence outside their assigned purpose. | Enforce least privilege, purpose-scoped case access, MFA for privileged roles, separation of duties, time-bounded grants where supported, access reviews, and auditable reads and changes. Moderation or support roles do not automatically receive identity documents or child-safety evidence. | Revoke unnecessary access, contain a suspected misuse, preserve audit evidence, notify responsible security/privacy owners, and follow incident response. Emergency access must be narrow, justified, logged, time-limited, and reviewed afterward. |
| **Account or organization role escalation** | A compromised or over-privileged member may add administrators, transfer ownership, or cross organization boundaries. | Check the grantor's authority and organization scope; require fresh authentication for ownership or privileged-role changes; notify existing owners/admins; require independent review for ownership transfer and other high-risk grants. | Keep the change pending when review is required; suspend or revoke improper grants; invalidate affected sessions and tokens; audit the decision and notify impacted parties safely. |

## Required high-risk workflows

Every high-risk action must have a documented owner, required authentication,
authorization checks, notification behavior, review status, audit record, and
recovery path before implementation.

| Action | Protective workflow | Review status |
|---|---|---|
| **Add or change a business payout destination** | Re-authenticate with a pre-existing independent trusted factor; verify the destination through an approved provider; require a second authorized reviewer; notify existing verified contacts; keep the change pending until checks finish; audit the actor, organization, before/after references, evidence references, approval, and time. | Required design; no payment provider or live payout capability is approved by this document. |
| **Transfer organization ownership or change the primary trusted contact** | Re-authenticate with an existing factor; verify the requester's current authority and the proposed change independently; notify existing owners/contacts; require restricted human review; hold related payout or privilege changes until review completes. | Required design; exact verification source and hold duration remain open. |
| **Change a password, MFA factor, email, phone, or recovery method** | Require step-up using a factor already trusted before the change; the new factor cannot authorize its own addition. Notify prior verified channels, invalidate relevant sessions/recovery tokens, and restrict linked high-risk actions during recovery review. | Required design; recovery assurance, factor provider, and timing remain open. |
| **Grant ownership, administrator, payout, or sensitive-data permissions** | Confirm the grantor's authority and target organization/scope; require fresh authentication and independent approval for high-impact grants; notify existing administrators; audit grant, scope, expiry, and revocation. | Required design; the permission matrix and reviewer roles must be finalized before implementation. |
| **Read sensitive verification, child-safety, health, or financial evidence** | Require a valid case purpose, a narrowly scoped role, fresh privileged authentication where appropriate, minimum necessary fields, and access logging. Separate specialist queues and duties; use emergency access only for a documented urgent need and review it afterward. | Required design; evidence classes, retention, and specialist staffing require owner approval. |
| **Enable or change a payment, refund, payout, stored-value, or custody capability** | Confirm domain authorization, legal basis, provider contract, custody/safeguarding design, reconciliation, refund and dispute handling, and dual control for high-impact changes before enabling. | Not authorized; each capability requires separate legal, provider, security, and business approval. |

## Required scenario walkthroughs

### Unauthorized payout-destination change

1. A request arrives to replace an organization's current payout destination.
   The system treats it as high risk even if the request comes from a signed-in
   owner or administrator.
2. The requester must complete fresh authentication using an existing trusted
   factor that is independent of the destination being added. Control of a
   newly entered email, phone, or payout account is not enough.
3. The proposed destination is checked using an approved provider; an
   independent authorized reviewer checks the organization's authority and
   request context. The change remains **pending** until both checks pass.
4. Existing verified organization contacts receive a factual alert and a safe
   way to report a change they did not request. The system records the request,
   reviewer, outcome, and notification event without logging secrets.
5. If a check fails, a contact disputes the request, or risk indicators require
   investigation, the payout change is denied or held, related high-risk
   actions are restricted, and the case is escalated. No new destination is
   activated and no payment is reported as redirected.
6. If all checks pass, the authorized reviewer records approval and the system
   makes the change effective according to the policy approved before launch.
   The policy's hold duration is still an open decision; approval is not proof
   that a future payment will settle.

### Registered email is compromised

1. An attacker controls a person's registered email and attempts to reset the
   password, replace recovery factors, or redirect an organization's payout.
2. Email access alone does not satisfy step-up authentication for those
   actions. The system requires a previously trusted, independent factor; a
   new or changed email cannot validate itself.
3. If the person cannot provide that factor, recovery moves to the restricted
   manual process. High-risk account and organization actions remain held while
   the request is reviewed; no automatic fallback lowers the proof threshold.
4. The system notifies other existing verified channels where available,
   provides a safe report route, and revokes suspected compromised sessions or
   tokens when takeover is indicated.
5. The reviewer records the recovery evidence and decision. If compromise is
   confirmed, contain the account, review recent sensitive changes, restore
   access only through the approved recovery method, and follow incident
   response. The email provider or account holder may also need to secure the
   compromised mailbox.

These are required protective flows, not a guarantee that every attacker will
be detected or blocked. Tabletop and implementation tests must verify that
failure to complete an independent check never activates a payout change or
high-risk recovery.

## Step-up authentication, notifications, and recovery

### Step-up and trusted factors

- Require fresh authentication before payout-destination changes, ownership
  transfers, recovery-factor changes, privileged-role grants, and other
  sensitive account actions.
- Use a factor that was trusted before the requested change and is independent
  of the contact or destination being changed. A newly supplied email address,
  phone number, or payout account is not proof of control of the existing
  account.
- Prefer phishing-resistant authentication when an approved method is
  available. Factor selection, account-recovery assurance, provider, and
  fallback details remain open decisions; do not imply that a specific method
  is deployed.
- Apply domain authorization as well as authentication. A successful sign-in
  does not grant access to every organization or sensitive record.

### Notifications and review

- Notify existing verified contacts and active sessions about payout,
  ownership, primary-contact, recovery-factor, and privileged-role changes.
- Keep notifications factual and avoid including passwords, recovery codes,
  full identity evidence, or unnecessary payout details.
- Provide a safe route to report a change the user did not request. A
  notification must not require the user to click an untrusted link or send
  credentials to support.
- Require independent human review for payout-destination changes and
  ownership transfers. Route risk-triggered or disputed actions to a restricted
  reviewer who did not request the change. Define hold duration and escalation
  policy before launch; no duration is set here.

### Recovery

1. Establish which trusted factors and sessions may be compromised; do not
   treat access to the changed/new contact as independent proof.
2. Restrict high-risk account and organization actions while recovery is under
   review.
3. Use a previously verified factor or the separately approved manual
   re-verification process. Collect only evidence needed for that decision.
4. Revoke compromised sessions and recovery tokens; restore access using the
   approved method and notify prior trusted contacts through available safe
   channels.
5. Review recent security-sensitive changes, record the recovery basis and
   reviewer, and provide a dispute or appeal route where appropriate.

If a suitable trusted factor is unavailable, the system must not silently lower
the proof threshold or approve recovery solely because a new contact is
reachable.

## Security Vault controls

The Vault is a security boundary for secret references and privileged
operations; it is not a universal store that makes all sensitive records
available to administrators.

- Keep secrets out of source control, frontend bundles, ordinary logs, support
  tickets, and plaintext administrative views.
- Use an approved secret/key-management mechanism with encryption, narrowly
  scoped service identities, controlled rotation, and audited access. The
  provider and key-management design are not selected here.
- Store only references needed by an authorized workflow; do not pass
  passwords, recovery codes, full identity documents, or unrestricted profile
  data to domains or external partners.
- Separate business payout evidence from general support data. Grant access
  only to the reviewer and case that require it, and record access without
  copying sensitive values into audit logs.
- Apply retention and deletion rules to evidence and vault records; the
  applicable periods and legal basis remain open decisions.

## Security-review decision log

The following are historical proposals from the source material, not accepted
security controls:

| Historical proposal | Security review | Decision and status |
|---|---|---|
| **Password plus dual email/phone OTP** | Two codes do not automatically establish independent factors. Email and phone may be controlled through the same compromised device/account; phone-channel risks and recovery dependencies require assessment. | **Not approved as sufficient proof for high-risk recovery or payout changes.** Existing independently verified factors and a reviewed recovery path are required. Whether either channel can be used as an additional factor remains open. |
| **Security questions for recovery** | Reusable answers may be guessed, discovered, or reused and are not reliably phishing-resistant. | **Not approved as a primary or sole recovery factor.** Do not use answers alone to reset credentials, change trusted contacts, or redirect payouts. |
| **Phishing-resistant authenticator (for example, passkey/security key)** | Preferred candidate for step-up, subject to supported platforms, recovery design, and usability assessment. | **Recommended for evaluation; not selected or claimed as implemented.** Record the selected method, threat assumptions, fallback, and review owner in an ADR before launch. |
| **Risk-based hold and human review** | A delay and independent review can provide time to detect unauthorized changes, but exact thresholds and duration affect legitimate users and require operational capacity. | **Required for high-risk payout and ownership changes; timing and risk triggers remain open.** Do not claim a specific cooling-off period. |

## Audit, access review, and incident handling

For each sensitive request, retain a purpose-limited audit record with actor,
organization/resource, action, time, authorization basis, factor type (not
factor secret), result, reviewer, notification outcome, and a reference to
protected evidence where needed. Do not place secrets, recovery codes, or
unnecessary personal data in the audit event.

Review privileged access periodically and on role changes or departures.
Remove expired or unnecessary grants and retain the access-review decision.
Suspected compromise or staff misuse must follow the existing
[incident-response process](../security/incident-response.md), including
containment, credential rotation where applicable, evidence preservation,
notification decisions, recovery, and post-incident review.

## Residual risk and open decisions

No system can promise that account takeover, impersonation, payout fraud, or
staff misuse is impossible. These controls reduce risk, improve detection, and
bound impact; residual risk remains and must be reviewed as the architecture
and threats change.

Before implementation or production use, owners must decide and record:

- identity-proofing and account-recovery assurance, factor provider, supported
  fallbacks, and recovery review staffing;
- evidence sources for organization ownership, payout-destination validation,
  professional credentials, and relevant jurisdictional authority;
- risk triggers, hold duration, reviewer separation, appeals, and safe
  notification channels;
- secrets/key-management provider, rotation process, evidence retention, and
  deletion policy;
- legal entity, licensed payment providers, custody and safeguarding,
  reconciliation, and payment/refund permissions; and
- audit access, retention, incident notification responsibilities, and
  re-review triggers.

Until approved, these requirements are design gates rather than claims of
operational protection or authorized financial service.

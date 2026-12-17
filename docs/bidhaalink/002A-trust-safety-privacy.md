# 002A — Trust, Safety, and Privacy

> **Role:** Define shared platform protections and operational workflows used by the Feed and every domain. These controls supplement, rather than replace, jurisdiction-specific law and expert safety review.
>
> **Dependencies:** Read [001 — Full platform definition](001-platform-definition.md), [001 — Cross-platform amendments](001-platform-amendments.md), and [002 — Shared Kernel](002-shared-kernel.md). Complete this cross-cutting foundation before implementing the Social Feed and sector features. Execute the bounded prompts in [`prompts\002A-trust-safety-privacy\PROMPTS.md`](prompts/002A-trust-safety-privacy/PROMPTS.md).

## 1. Principles

Trust, Safety, and Privacy are foundational services, not a launch-day moderation add-on. Protect dignity, privacy, child safety, account security, and lawful participation. Use transparent rules and proportionate enforcement. Do not optimize the platform for compulsive engagement or revenue at the expense of safety.

Automated screening may prioritize or classify content, but it does not replace human judgment for ambiguous or high-impact decisions. Preserve context, provenance, uncertainty, appeals, and accountable review. Severe or legally reportable incidents follow an approved specialist process; staff must not circulate or download harmful material to investigate it.

## 2. Shared policy and domain ownership

The Kernel owns common primitives: policy versioning, report/case identifiers, user block and contact-control contracts, content-risk signals, moderation audit events, enforcement APIs, appeal state, safety preferences, privileged access controls, and incident-response hooks. Domains own their specific content rules, eligibility decisions, prohibited categories, evidence needs, and review queues. No global classifier result alone should automatically settle an appeal or a consequential eligibility decision.

Every enforcement event records policy version, action, reason code, actor/system identity, target, time, evidence references, appeal status, and retention basis. Minimize evidence access and keep identity documents separate from routine content-moderation queues.

## 3. Content review lifecycle

Apply consistent states such as pending, allowed, limited, held for review, removed, and escalated. The exact action depends on approved policy and context. Screening may cover text, links, images, video frames, spam, impersonation, scams, harassment, and child-safety signals. Use multiple signals and clear failure handling; uncertain cases go to review rather than silently being treated as safe.

Users need accessible reporting, blocking, contact controls, sensitive-content preferences, enforcement notices, and appropriate appeals. Moderators need least-privilege queues, secure evidence references, escalation paths, quality review, and protection from unnecessary exposure to harmful content.

## 4. Child safety and vulnerable users

Use age-appropriate experiences, privacy by default, proportionate age assurance where required, limits on unsolicited adult contact, reduced profiling/targeted advertising, and safe recommendation defaults. Do not target minors or exploit vulnerable people. For suspected child sexual abuse material, prevent further distribution and escalate through approved specialist/legal channels; ordinary staff must not download, forward, or recirculate it.

Sensitive or regulated domains—health, finance, employment, political content, and Betting & Gaming—need domain-specific restrictions. Betting promotions and recommendations must exclude minors, self-excluded users, and other restricted users according to verified eligibility and jurisdiction policy.

## 5. Privacy and data rights

Default to data minimization, purpose limitation, least privilege, encryption, consent where appropriate, retention schedules, and accessible access/correction/export/deletion processes where applicable. Provide a Safety & Privacy Centre for account security, privacy settings, contact controls, blocked accounts, sensitive content, location privacy, reports, and data rights.

Private domain activity must not be repurposed for public profiles, general feed ranking, or unrelated advertising without an approved lawful basis and transparent user control. Logs, analytics, AI retrieval, and support interfaces must redact sensitive content and credentials. Retain the minimum evidence required for safety, legal, or dispute handling, with documented access and deletion rules.

## 6. Ranking, transparency, and appeals

Do not reward harmful or prohibited content solely because it drives engagement. Reduce distribution while credible review is pending where policy allows, prevent repeat offenders from benefiting from algorithmic amplification, label sponsored content, explain recommendations where feasible, and provide meaningful controls. Child profiles must never be optimized for engagement.

Enforcement may include warning, removal, limited distribution, restrictions, suspension, or termination according to severity and approved policy. Provide reasons and appeals where appropriate, preserve reviewer accountability, and monitor for inconsistent or discriminatory outcomes.

## 7. Quality and launch KPIs

- **Access control:** 100% of moderation/admin actions are permission-scoped and audited; unauthorized staff cannot read restricted identity or safety evidence.
- **User controls:** report, block, contact restriction, privacy preference, and appeal states have tested end-to-end behavior.
- **Privacy:** zero sensitive test data in ordinary logs, public search, or unrelated analytics; each retained sensitive field has an owner and purpose.
- **Safety operations:** uncertain/high-impact cases enter a review/escalation path; no single automated classifier is the sole final decision-maker.
- **Child safety:** restricted accounts are excluded from prohibited content and targeting in API and UI tests; specialist escalation controls are documented.
- **Release:** unresolved critical safety/privacy findings block public launch; on-call, escalation, incident, and recovery procedures are exercised.

## 8. Source

Derived from the original Kernel specification and Appendix B, “Trust, Safety and Privacy as core infrastructure,” “Responsible feed ranking,” and “Governance, AI and operations” in [001 — Cross-platform amendments](001-platform-amendments.md). The full master PDF remains the source of record.

## 9. Implementation status

Prompts 1–3 have typed policy, case, and reporting/contact-control foundations with focused tests. Prompt 4 has private-by-default preference contracts, a persistence schema/migration, and a user-facing centre that clearly reports unavailable account-specific controls. Prompt 4 remains incomplete: trusted authentication, database-backed settings read/write APIs, report/block persistence, data-rights workflows, and end-to-end accessibility verification are not configured or verified. The UI disables changes rather than implying they were saved. The migration has not been applied to a live database.

Prompt 5 has fail-closed policy hooks for restricted features, targeted advertising, and unsolicited adult contact. No approved age-assurance service is configured, so these hooks are not connected to production route enforcement; restricted capabilities remain unavailable. Self-reported age alone is explicitly insufficient.

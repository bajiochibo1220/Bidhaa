# 002A — Trust, Safety, and Privacy prompts

> Read Documents 001, 002, 002A, and 003 before starting. Implement one prompt at a time. Follow approved legal and specialist guidance; if missing, implement safe disabled/unavailable states and record the blocker. Never expose or redistribute harmful evidence for routine review.

## Prompt 1 — Policy inventory and ownership

**Task:** Create a versioned cross-platform policy registry for content, account abuse, child safety, privacy, harassment, fraud, impersonation, sensitive domains, enforcement, appeals, and evidence retention. Assign an accountable owner, domain applicability, effective date, review cadence, and escalation path to each policy. Separate Kernel primitives from domain-specific rules. Do not invent legal thresholds or claim compliance.

**KPI:** 100% of policy categories have an owner and review status; every unapproved rule is explicitly marked unresolved; no enforcement action can run without a policy version/reason. **STOP.**

## Prompt 2 — Safety event and case contracts

**Task:** Define typed, privacy-minimized report, moderation case, decision, enforcement, appeal, and audit contracts. Include actor/target references, policy version, reason codes, timestamps, evidence references, access classification, and retention basis. Avoid copying sensitive media into case tables or logs. Add migration and compatibility tests using repository standards.

**KPI:** all required case transitions are validated; unauthorized case access tests return no evidence; all decisions are traceable to a policy version and actor. **STOP.**

## Prompt 3 — Reporting, blocking, and contact controls

**Task:** Implement accessible user flows to report content/accounts, block or mute accounts, manage contact controls, and review the state of a submitted report. Prevent duplicate/abusive submissions without hiding legitimate reports. Ensure blocked users cannot use ordinary contact paths to circumvent the block. Do not reveal reporter identity to the reported account unless an approved process requires it.

**KPI:** 100% of tested block/contact paths enforce server-side; report status does not expose private reporter data; keyboard and screen-reader checks pass. **STOP.**

## Prompt 4 — Safety & Privacy Centre

**Task:** Build the user-facing centre for account security, privacy and location settings, blocked accounts, sensitive-content preferences, reporting, data rights, and notification/promotion controls. Show clear current state and consequences before saving. Keep gambling activity, health data, and other sensitive domain records out of public profile settings.

**KPI:** every setting has a persisted state, clear confirmation, and tested reversion/revocation; zero sensitive account data becomes public by default; accessibility checks pass project thresholds. **STOP.**

## Prompt 5 — Child-safety and age-appropriate defaults

**Task:** Implement policy hooks and UI/API safeguards for age-appropriate content, privacy defaults, unsolicited-contact restrictions, profiling/ad exclusions, and specialist escalation. Use the approved age-assurance service; do not treat a self-entered date of birth as conclusive where stronger assurance is required. Ensure restricted users cannot reach prohibited features via direct API, old links, search, or feed recommendations.

**KPI:** all minor/restricted test personas are excluded from prohibited routes, content, and targeting across UI and API; unavailable age assurance fails closed for restricted features; no protected identifier is exposed in logs. **STOP.**

## Prompt 6 — Moderation and escalation console

**Task:** Create role-scoped moderation queues for allowed, held, limited, removed, and escalated content. Provide context needed for policy decisions without exposing unrelated identity documents or sensitive domain records. Require reasons, policy version, and audit events for actions; support human review and appeal workflows. Severe child-safety cases use only the approved specialist escalation procedure.

**KPI:** every privileged action is audited; queue roles cannot access records outside scope; automated checks never become the sole final authority for ambiguous/high-impact cases. **STOP.**

## Prompt 7 — Safe ranking and sponsored-content rules

**Task:** Add feed-ranking policy hooks to reduce harmful/prohibited distribution during credible review where approved, avoid amplification of repeat abuse, respect user preferences and restrictions, and label paid placements. Keep political, health, financial, and gambling promotions subject to their own domain/jurisdiction rules. Do not optimize child feeds for engagement.

**KPI:** ranking tests show restricted content/preferences are honored in 100% of fixtures; sponsored content is always labelled; prohibited targeting remains disabled for restricted personas. **STOP.**

## Prompt 8 — Privacy, audit, retention, and staff access

**Task:** Classify sensitive data across reports, identity verification, location, health, finance, and betting. Add redaction to logs/analytics/AI retrieval, purpose-limited staff access, retention/deletion hooks, and auditable access to restricted evidence. Document incident/breach escalation and data-rights handling; do not claim regulatory compliance without review.

**KPI:** zero sensitive fixture values appear in ordinary logs/indexes/analytics; 100% of restricted staff access is permission-checked and audited; retention and deletion tests pass for implemented states. **STOP.**

## Prompt 9 — Abuse, appeal, and launch verification

**Task:** Run end-to-end safety tests for report, block, moderation, notice, appeal, account restriction, and return from restriction. Include harassment, spam, impersonation, privacy leakage, child-safety routing, false-positive review, and admin misuse cases. Verify operational staffing, incident response, backup/recovery, and specialist escalation. Record all unresolved risks and disable features lacking approved policies or responders.

**KPI:** all critical safety journeys and negative authorization tests pass; zero unresolved critical/high findings for the intended launch scope; incident and escalation runbooks have named owners and have been exercised. **STOP.**

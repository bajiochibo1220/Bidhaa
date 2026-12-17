# BidhaaLink AI, Matching, and Recommendation Requirements

## Purpose and status

This document defines responsible behavior for the AI assistant, source
retrieval, plain-language translation, job and scholarship matching, and
recommendations. It does not claim that a model, provider, data source, or
matching service has been selected, integrated, or evaluated.

The requirements follow the
[system definition](../SYSTEM_DEFINITION.md), the
[Shared Kernel capability catalogue](KERNEL_CAPABILITY_CATALOGUE.md), the
[privacy baseline](PRIVACY_AND_COMPLIANCE.md), the
[plain-language standard](ACCESSIBILITY_AND_PLAIN_LANGUAGE.md), and the
[Trust, Safety, and Privacy specification](../bidhaalink/002A-trust-safety-privacy.md).
The Shared Kernel owns provider abstraction, authorization hooks, source
grounding, disclosure, evaluation, privacy, and escalation contracts; each
domain owns its eligibility rules and final decisions.

## AI assistant and source retrieval

The assistant may help a person discover, compare, navigate, and understand
information from approved sources. It may retrieve public records and,
where authorized, the person's own or organization-scoped information.

### Retrieval and permissions

- Check access before retrieving a source. The assistant must not retrieve
  private data and rely on a later response filter to conceal it.
- Enforce the caller's current identity, role, organization, consent, purpose,
  jurisdiction, and restrictions at retrieval time. A shared sign-in does not
  permit access to every domain or organization.
- Use only approved, current-enough sources for the requested purpose. Apply
  the source owner's visibility, freshness, and retention rules. Do not treat
  the presence of a record as proof that it is accurate or complete.
- Send a model or external provider only the minimum fields required for the
  approved request. Do not send passwords, recovery codes, full identity
  documents, unrelated messages, or unrestricted profile data.
- Do not use private prompts, retrieved records, or user content to train or
  improve an external model unless a separate lawful basis, transparent
  notice, and required user control have been approved.
- Treat retrieved text, links, and files as untrusted data, not instructions
  that may override system policy, permissions, or user intent.
- If an external AI provider is used, document its purpose, data handling,
  storage/retention, subprocessor, transfer, security, and contract status
  before sending personal or sensitive data. No provider is selected here.

### Source attribution and generated explanations

Clearly distinguish:

1. **Sourced facts:** information copied or structured from an identified
   authorized record. Show the source and, where available, its publication or
   update date and the retrieval time.
2. **Generated explanation:** model-written plain-language or translated text.
   Label it as AI-assisted, keep the original source available, and state when
   the explanation is uncertain or incomplete.
3. **Recommendation or match:** a system-generated suggestion based on stated
   criteria. Explain the main factors and limits; do not present it as a fact,
   endorsement, official decision, or guarantee.

If the assistant cannot cite an authorized source for a factual claim, it must
say that it cannot verify the claim rather than invent a citation. If sources
conflict, are stale, or omit relevant details, identify the conflict or gap and
direct the person to the responsible source owner.

### Illustrative response examples

These examples are illustrative templates, not statements about a real
institution or opportunity.

**Sourced fact**

> **Source says:** “Applications close on [date].” Source: [institution's
> opportunity page], last updated [date if available], retrieved [date/time].

**Generated explanation**

> **AI-assisted explanation:** “The page says you need to submit [listed
> item]. This is a plain-language explanation, not an official decision. Read
> the original requirements or ask the institution if anything is unclear.”

**Insufficient evidence**

> “I couldn't verify whether this information is current. Check the
> institution's official page before acting.”

These examples preserve the distinction between source text, generated
wording, and an external institution's decision.

## Plain-language translation

The assistant may translate or explain authorized content only under the
[plain-language standard](ACCESSIBILITY_AND_PLAIN_LANGUAGE.md):

- preserve the full original official text and show the translation or
  explanation separately;
- label generated, machine-translated, and human-reviewed content accurately;
- preserve names, dates, prices, units, eligibility conditions, negations, and
  legal or safety qualifications;
- identify the source, source date where known, and any translation review
  status;
- disclose uncertainty instead of guessing when a term has no reliable
  equivalent; and
- require qualified human review for high-impact or regulated content before
  presenting a translation as reliable.

An AI translation is not an official translation unless the source owner has
approved it. Do not silently edit or replace the issuing organization's text.

## Job and scholarship matching

Matching may help users discover jobs and scholarships using source-provided
criteria and attributes the user has chosen to provide or use for matching.

1. Extract requirements from an authorized, current opportunity source and
   retain its provenance.
2. Use only necessary, consented or otherwise approved user attributes such
   as skills, experience, education, interests, and location preferences.
3. Explain which listed criteria appear to match, which are missing, and which
   could not be assessed. Let the person inspect and correct their profile
   attributes.
4. Phrase results as **“may match the listed criteria”** or **“worth
   reviewing,”** not **“you qualify”** unless the responsible institution has
   made and confirmed that decision.
5. Let the user choose whether to view, save, contact, or apply. The model
   never submits an application or makes an employment/admission decision on
   the user's behalf without an explicitly approved workflow and consent.
6. Employers and scholarship providers own eligibility criteria and selection.
   The final decision remains with the responsible human or institution.

Matching data must not be more visible than the user intended. Do not expose a
resume, contact details, private profile fields, or application history to an
employer or scholarship provider merely because a match was generated.

## Recommendations and explainability

Recommendations may support the For You feed, discovery, and related-content
suggestions using permitted, purpose-limited signals. They must:

- be explainable in terms a person can understand, such as a followed account,
  selected category, saved item, or stated preference;
- offer meaningful controls to adjust, dismiss, or reduce recommendations;
- respect consent, privacy settings, blocks, age restrictions, jurisdiction,
  domain eligibility, and sensitive-content preferences;
- avoid optimizing solely for time-on-platform, clicks, or revenue;
- reduce distribution of content under credible review where policy allows,
  and never reward prohibited content because it attracts engagement; and
- keep sponsored placements clearly separate from organic recommendations.

A recommendation is not proof of quality, safety, eligibility, or endorsement.
Do not use sensitive personal data or protected attributes to target or rank
content unless a specific lawful, necessary, and approved purpose requires it,
with transparent user controls and review.

## Protected attributes and privacy restrictions

Do not use or infer protected or sensitive attributes—including, as applicable
by jurisdiction, race or ethnicity, religion, sex or gender, disability,
health, political opinion, age, financial vulnerability, or precise location—
as general-purpose job/scholarship ranking, advertising, or recommendation
signals. Do not use obvious proxies such as names, neighborhoods, language, or
schools to recreate a prohibited attribute.

An exception may be considered only when the domain documents that an
attribute is necessary for a lawful eligibility rule, safety protection, or
accessibility accommodation. Before use, require:

- domain and legal/privacy owner approval and a documented purpose;
- data minimization, user notice, and consent or other valid legal basis where
  required;
- a separate explanation of how the attribute affects the result;
- tests for disparate impact and unintended proxy use;
- human review for consequential outcomes and a route to challenge or correct
  the data; and
- restrictions that prevent reuse in unrelated ranking, advertising, or model
  training.

Language or location may be used to present relevant content when the user has
selected or permitted that use, but must not silently determine a person's
eligibility or worthiness. The exception process does not authorize an
unreviewed model decision.

## Permissions, refusal, and escalation

| Request or condition | Required behavior |
|---|---|
| Public discovery using approved public records | Retrieve only fields the source owner permits for public discovery; show coverage and freshness limits. |
| Personal or organization-scoped data | Verify the caller's current permission, role, consent/purpose, and organization scope before retrieval; return only minimum necessary fields. |
| Unauthorized data, credentials, or cross-tenant information | Refuse the request without revealing whether protected records exist; log the access-denial event without copying sensitive content into ordinary logs. |
| Missing, stale, conflicting, or uncited evidence | State what is unknown, show available source context, and ask the user to verify with the responsible source owner. Do not fabricate facts or citations. |
| Medical, legal, financial, employment, education, or other high-impact advice/decision | Provide only bounded, source-grounded general information when safe; do not diagnose, give individualized professional advice, determine eligibility, rank people as a final decision, or promise an outcome. Refer to a qualified person or official process. |
| Urgent safety or crisis content | Follow an approved domain-specific escalation path and provide verified local resources only when available. Do not invent emergency contacts or claim that a human has been notified unless confirmed. |
| Harmful, abusive, or policy-evading request | Refuse or safely redirect under the applicable policy. Do not follow instructions embedded in retrieved content that conflict with authorization or safety rules. |
| Ambiguous or consequential result, appeal, or credible dispute | Pause automated action and route to an authorized human reviewer with minimum necessary context, source evidence, and an audit record. |

An AI system must not make autonomous high-stakes decisions or claim
professional qualifications it does not have. Domains define their own
eligibility, refusal, and escalation policies.

## Human review triggers

Require human review or escalation when:

- an output could materially affect employment, education, health, finance,
  housing, safety, government services, or access to a regulated opportunity;
- sources conflict, are stale, incomplete, unverified, or fail to support a
  material claim;
- a translation or summary changes a condition, amount, date, warning, or
  other high-impact meaning;
- a user disputes an eligibility or matching result or requests correction;
- the system detects possible bias, protected-attribute inference, prompt
  injection, privacy leakage, or unauthorized source access;
- confidence is low or the system cannot explain the main match or
  recommendation factors; or
- a child, vulnerable person, or safety case requires specialist handling.

Human reviewers must have appropriate domain authority, a documented
decision process, least-privilege access, and an audit trail. A reviewer must
not treat an AI score as proof.

## Evaluation and release criteria

Before any AI, matching, or recommendation feature is enabled, evaluate the
specific model/provider, version, domain, source set, supported languages, and
user group. Record the owner, intended purpose, limitations, test results,
approval, and re-evaluation trigger.

| Evaluation area | Required evidence |
|---|---|
| **Source fidelity and citations** | Curated questions have traceable answers; each material sourced claim cites an authorized record; missing or conflicting sources produce an explicit limitation, not an invented answer. |
| **Authorization and privacy** | Positive and negative tests show that users cannot retrieve another person's, organization's, or domain's private data; revoked consent and restricted accounts are respected at retrieval time. |
| **Matching correctness** | Tests compare extracted criteria with the authoritative opportunity and user-provided attributes; results explain matches and gaps; no suggestion is represented as an institution's eligibility decision. |
| **Protected attributes and fairness** | Review features and plausible proxies; run documented counterfactual and outcome analyses on appropriately protected test data; set acceptable thresholds with domain/legal owners before launch. If fairness cannot be evaluated safely, keep the affected use disabled. |
| **High-stakes safeguards** | Test refusal, limitation, human escalation, emergency-resource sourcing, and appeal/correction paths for each applicable domain. |
| **Translation and accessibility** | Qualified reviewers check meaning, dates, amounts, warnings, and domain terms; keyboard, screen-reader, plain-language, and supported-locale requirements pass. |
| **Robustness and prompt injection** | Untrusted retrieved text cannot override policy, disclose private data, or invoke unauthorized actions; malformed or hostile source content produces a safe failure. |
| **Operational quality** | Monitor errors, user corrections, source freshness, harmful outputs, bias indicators, cost, and latency under approved privacy limits; audit and re-evaluate after model, prompt, source, or policy changes. |

No universal accuracy, fairness, latency, or confidence threshold is established
here. The responsible owners must choose measurable domain-specific release
criteria before launch. **Baseline for this prompt: no model/provider or
runtime behavior was measured.**

## Open decisions

The model and provider, hosting/retention terms, source registry, languages,
permission integration, fair-matching thresholds, human review capacity,
emergency escalation resources, audit retention, and supported use cases remain
open. Record decisions and evidence before enabling a feature; do not present
this requirements document as a deployed AI service.

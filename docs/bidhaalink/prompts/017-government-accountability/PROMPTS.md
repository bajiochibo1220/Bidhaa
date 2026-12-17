# 017 — Government and accountability prompts

> Read Documents 001, 002, 003, and 017 before starting. Use existing repository conventions. Implement exactly one prompt, run its tests, report evidence and stop. A public claim, resident submission, popularity count, or AI summary is not proof of fact.

## Prompt 1 — Jurisdiction, legal, and decision register

**Task:** Create the decision register for launch jurisdictions, government data sources, geographic boundaries, political/election content, publishing authorization, resident verification, evidence retention, public records, advertising, appeals, and legal review. Separate confirmed source facts from assumptions. Record owner, evidence, approval, decision date, re-review trigger, and no-go state. Do not code election claims or launch fees as settled requirements.

**KPI:** 100% of listed open questions have an owner and blocking status; no unverified law, official data source, candidate status, or proposed fee is represented as fact. Required checks: schema/link validation and traceability review. **STOP.**

## Prompt 2 — Versioned geographic hierarchy

**Task:** Implement the domain geography contract for country, county, constituency, ward, and affected-area sets. Reuse shared location services where appropriate, but preserve authoritative source identifiers, parent relations, effective dates, boundary revisions, and provenance. Add seed/test data clearly labelled non-production. Do not infer jurisdiction from an unverified profile field.

**Expected outputs:** typed models/API, migrations if needed, boundary validation, and fixtures.

**KPI:** 100% of stored areas have provenance, stable identifier, and valid parent/effective-date rules; invalid hierarchy and outdated-boundary tests fail closed. **STOP.**

## Prompt 3 — Offices, officeholders, and election cycles

**Task:** Model permanent public offices separately from people, dated terms, aspirant declarations, and election cycles. Preserve historical terms and agendas under the approved retention policy. Record the evidence and exact scope of any authorization to publish as an official officeholder. Self-declared aspirants must be visibly labelled as platform participants, not official candidates.

**KPI:** tests prove office identity remains stable as holders change; 100% of official-role claims require approved evidence; no unverified participant is labelled nominated, eligible, or endorsed. **STOP.**

## Prompt 4 — Public government profiles and agendas

**Task:** Build accessible public pages for offices, officeholders, leaders, and election-cycle participants. Display verification scope/date, role/term dates, agenda provenance, jurisdiction, and clearly separated user submissions. Keep public facts distinct from opinions, campaign material, and sponsored content. Provide a report/correction route and do not imply BidhaaLink is an official electoral register.

**KPI:** every public record shows its source/status; 100% of profile edit and role authorization paths are permission-checked and audited; accessibility checks meet project thresholds. **STOP.**

## Prompt 5 — Projects and evidence-aware status

**Task:** Create public project records with affected geography, responsible government level(s), status history, attributable sources, and evidence references. Support proposed, funded/approved, contracted, under construction, physically completed, operational, delayed, suspended, and cancelled states, subject to validated transitions. Keep government claims, resident feedback, documents, and independent findings distinct. Explain that physical completion does not prove a service is operational.

**KPI:** 100% of status changes retain actor, timestamp, prior/new state, and source; invalid transitions are rejected; summaries never promote feedback into verified fact without review. **STOP.**

## Prompt 6 — Resident verification and local feedback

**Task:** Implement server-side feedback eligibility for affected-area residents and a distinct evidence-submission route for other knowledgeable contributors. Enforce ward/county/cross-area rules, verified residence basis, effective dates, and anti-manipulation controls. Support “confirm,” “dispute,” and “cannot confirm” feedback with optional explanation/evidence. Treat feedback as an input and route conflicts to review; do not use a popularity threshold as proof.

**KPI:** 100% of out-of-scope write attempts are denied without persistence; residence is distinct from voter registration; repeated residence changes cannot silently rewrite historical eligibility. **STOP.**

## Prompt 7 — Jurisdiction-aware Feed, search, notifications, and AI

**Task:** Integrate approved government content with Social Feed, search, notifications, and AI summaries. Apply the same validated geographic scope to every read and publish path. Personal local content uses verified home scope, while users may deliberately browse other public jurisdictions without receiving local participation rights. AI summaries preserve source links, uncertainty, and attribution.

**KPI:** a cross-surface test matrix confirms identical scope outcomes for 100% of test cases; cross-jurisdiction notification leakage is zero; AI output includes source attribution or an explicit unsourced status. **STOP.**

## Prompt 8 — Administration, review, and appeals

**Task:** Add scoped administration for boundary records, official-role evidence, project claims, feedback conflicts, and correction requests. Separate duties for content moderation, identity-document access, and evidence review. Give affected users a reason and appropriate appeal path. Record every privileged change and preserve the original submission/evidence reference under policy.

**KPI:** all admin actions have least-privilege checks and audit events; support roles cannot change official status or erase evidence; review and appeal tests pass. **STOP.**

## Prompt 9 — Privacy, accessibility, and abuse testing

**Task:** Run focused privacy and safety review of public profile fields, location precision, resident verification, evidence uploads, harassment/report paths, scraping risk, and child-safe access. Minimize retained source documents, restrict sensitive evidence, use accessible forms and plain language, and test low-bandwidth behavior. Remediate critical findings; do not put sensitive evidence in general logs or AI prompts.

**KPI:** zero unauthorized access to resident identity/evidence fixtures; zero sensitive evidence in logs; all critical accessibility/security tests pass; unresolved high-impact risks are documented and block release. **STOP.**

## Prompt 10 — Acceptance and release gate

**Task:** Produce source-to-implementation traceability for Appendix B government and resident-feedback requirements. Exercise cross-scope browsing, official publishing, aspirant labeling, project status/evidence, eligible and ineligible feedback, review, appeal, and export/deletion journeys. Confirm data-source and legal approval state. Keep any unapproved data import, election claim, or monetization disabled.

**KPI:** 100% of source requirements map to code, a passing test, or a named blocker; all critical journey tests pass; zero unsupported official-status claims. If legal or source verification is incomplete, report “not ready for public launch.” **STOP.**

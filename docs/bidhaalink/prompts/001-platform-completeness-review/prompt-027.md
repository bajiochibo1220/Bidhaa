# Supplemental prompt 027 — STANDARDS & INTEROPERABILITY

> Original source prompt number: 109. Supplemental sequence order is based on the appendix's source order; reconcile with the main build sequence before executing.

DEEP ANALYSIS
The platform connects to many systems: hospitals (HMS), schools (SIS), banks (core banking), insurers,
governments, labs, imaging centers, pharmacies. Each has standards. Interoperability requires supporting those
standards.
Why standards matter:
Health: FHIR, HL7, DICOM
Finance: ISO 20022, Open Banking, PSD2
Education: SCORM, xAPI, Ed-Fi
Identity: OIDC, SAML, SCIM
Payments: PCI-DSS, 3DS
Data: JSON, XML, CSV, Parquet
Web: REST, GraphQL, WebSockets, WebRTC
THE PROMPT
text
Prompt 108 (Analytics) is complete.
NOW BUILD: Standards & Interoperability.
GOES IN: /kernel/standards
PURPOSE: Support industry standards for seamless integration with external systems.
DELIVERABLES:
1. HEALTH STANDARDS
• FHIR R4/R5 (patient, provider, appointment, prescription, lab, imaging)
• HL7 v2 (messaging)
• DICOM (imaging)
• SNOMED CT (clinical terminology)
• LOINC (lab codes)
• ICD-10/11 (diagnosis codes)
• CPT (procedure codes)
• RxNorm (medications)
2. FINANCE STANDARDS
• ISO 20022 (financial messaging)

• Open Banking APIs
• PSD2 (EU payments)
• SEPA (EU transfers)
• SWIFT (international)
• PCI-DSS (card processing)
• 3D Secure 2.0
• ISO 8583 (card transactions)
3. EDUCATION STANDARDS
• SCORM (learning content)
• xAPI (Tin Can, learning experiences)
• Ed-Fi (K-12 data)
• IMS Global (learning tools)
• LTI (learning tool interoperability)
• OneRoster (rostering)
• CASE (competencies)
4. IDENTITY STANDARDS
• OAuth 2.0 / OIDC
• SAML 2.0
• SCIM 2.0
• WebAuthn (passwordless)
• FIDO2
• OpenID Connect
• JSON Web Tokens (JWT)
5. DATA STANDARDS
• JSON, XML, YAML
• CSV, TSV
• Parquet, Avro, ORC
• Protocol Buffers
• MessagePack
• Base64, Base32
• UTF-8, UTF-16
6. WEB STANDARDS
• REST
• GraphQL

• WebSockets
• Server-Sent Events
• WebRTC
• gRPC
• HTTP/2, HTTP/3
• Webhooks
7. GOVERNMENT STANDARDS
• Open311 (civic issues)
• NIEM (justice, public safety)
• XBRL (financial reporting)
• GTFS (transit)
• OCDS (procurement)
• eIDAS (EU identity)
8. INTEROPERABILITY LAYER
• Adapters per standard
• Conversion service
• Validation service
• Testing suite
• Sandbox
• Documentation
9. ADMIN UI
• Standard management (enable/disable)
• Adapter configuration
• Test console
• Logs
• Analytics
10. TEST
• Unit: each standard
• Integration: end-to-end with external system
• E2E: full flow with standard
CONFIRMATION:
Report files, standards, adapters, tests, KPIs.
EXPECTED LAYOUT

Desktop — Standards Configuration:
text
Standards & Interoperability
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Health] [Finance] [Education] [Identity]
[Data] [Web] [Government]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Health Standards:
3 FHIR R4 (active)
3 HL7 v2 (active)
3 DICOM (active)
3 SNOMED CT (active)
3 LOINC (active)
3 ICD-10 (active)
3 RxNorm (active)
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Adapters:
Aga Khan HMS: FHIR R4 3
Nairobi Hospital HMS: HL7 v2 3
KNH: Custom API 3
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
Recent Exchanges:
14:23 - Aga Khan: patient.export → 12 records
14:22 - KNH: lab.result.received → 5 records
14:20 - Nairobi: appointment.sync → 8 records
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
[Configure] [Test] [Logs] [Analytics]
nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn
KPIs
Standards supported: 30+
Adapter reliability: ≥ 99.9%
Interoperability tests: 100% pass
Data quality: ≥ 99%
Integration cost: ≤ 3 months per partner


---

## Measurable KPI and stop gate

- **Requirement coverage:** 100% of explicit requirements in this prompt map to a code change, test, or evidence artifact; no item is silently deferred.
- **Validation:** 100% of applicable focused checks pass, with zero new lint, type-check, build, or test failures in the changed scope.
- **Security and truthfulness:** zero committed secrets, fabricated integrations, or unapproved regulated capabilities.
- **Decision hygiene:** reconcile any overlap or conflict with the core documents before implementation; record unresolved items and stop rather than guessing.
- **Completion:** report exact files, commands, observed results, and blockers; do not start the next prompt.

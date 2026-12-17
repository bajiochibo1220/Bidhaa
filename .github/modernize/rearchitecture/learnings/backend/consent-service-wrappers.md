# Consent Service Wrappers

Prompt 020 exact service names should extend the existing Shared Kernel ConsentStore instead of creating route-local or domain-local consent logic.

## What Happened
The existing ConsentStore already owned scope creation, expiry checks, revocation, audit, and break-glass review. Prompt 020 added explicit wrappers for grant/check/list/audit/expiry and review-queue aliases, with whatsapp/push channels and ownership checks.

## Takeaway
Do not duplicate consent state in API handlers or React hooks. Add exact method aliases to the existing owner only when they reduce integration ambiguity. Patient notification and HTTP UI remain provider/route work and must not be represented as successful until configured.

Prompt 021 view methods should return owner-scoped active scopes, audit events, and break-glass records from `ConsentStore`. Bulk revoke requires both subject and authenticated requester IDs to match. Plain-language revoke explanations belong in the Kernel contract, while rendering and localization remain presentation concerns.

## History
- 2026-12-14 (BidhaaLink/prompt020): added exact consent service wrappers and traceability boundaries.
- 2026-12-14 (BidhaaLink/prompt021): added consent-center and owner-only bulk-revoke contracts on the existing store.
- 2026-12-14 (BidhaaLink/prompt022): added the desktop filtered-row projection without creating a second consent owner.

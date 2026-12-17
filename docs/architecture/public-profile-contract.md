# Public profile contract boundary

This document reserves the cross-domain public-profile contract for institutions and businesses.

## Contract surface

- Verified-data status is an external trust signal, not a claim of verification by this repository.
- Visibility controls belong to the profile boundary and must remain false/default-deny for undisclosed data.
- Locations are an optional extension surface; no geospatial implementation is included.
- Category extensions are additive and must not redefine another domain's ownership.

## Explicit exclusions

No institution or business data model, workflow, API, persistence layer, verification integration, or Shared Kernel implementation is added by this prompt.

# Shared Kernel package boundary

The Shared Kernel owns stable, reusable contracts used across applications and domain modules.

## Prompt 001 boundary

Prompt 001 establishes a typed capability registry describing the foundational Kernel ownership model. It does not implement identity authentication, payments or external providers. Those capabilities require later bounded prompts and explicit approvals.

The registry records:

- capability owner: `shared-kernel`
- purpose and public boundary
- implementation status
- the domain-owned behavior that must not move into the Kernel

## Dependency direction

Apps and domains may depend on this package. This package must not import app or sector-domain implementations.

## Verification

- `npm.cmd run test --workspace=@bidhaalink/shared-kernel`
- `npm.cmd run typecheck --workspace=@bidhaalink/shared-kernel`

Prompt 002 adds contract-first plugin registration and namespace helpers for routes, database tables, APIs and events. It does not create sector implementations or allow domains to import one another directly.

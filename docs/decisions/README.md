# Architecture decisions

Architecture Decision Records (ADRs) document platform choices and their evidence. A confirmed technology choice must be recorded as Accepted only after it is selected and approved; proposed choices remain Proposed until evidence and an approver establish them.

## Confirmed choices

No implementation technology has been confirmed beyond the repository requirements currently recorded in the source specifications:

- Repository structure: TypeScript monorepo
- Web application: Next.js
- Database: PostgreSQL with Prisma
- Initial deployment shape: modular monolith/monorepo with strict domain boundaries
- Mobile: Android and iOS applications remain future boundaries with honest contracts/placeholders until implementation prompts define them

These entries are source-derived implementation requirements, not claims that the technology is already installed or validated.

## Open proposals

The following decisions require later evidence or explicit approval:

- Package manager and exact workspace tooling versions
- Deployment provider and region
- Authentication provider
- Payment and regulated-service providers
- AI model and provider
- Observability vendor
- Media and CDN provider
- License text and legal owner

## Workflow

1. Copy `ADR-TEMPLATE.md` to `ADR-NNN-<slug>.md`.
2. Mark the status clearly.
3. Record evidence and decision owners.
4. Link the implementing prompt or implementation artifact.
5. Revisit decisions with the stated trigger.

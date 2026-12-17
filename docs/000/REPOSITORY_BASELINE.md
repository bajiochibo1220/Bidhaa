# BidhaaLink Repository Baseline

Observed: 2026-12-16

This is a read-only inventory of the repository as found for the first repository-reconnaissance prompt. It records
existing code and documentation; it does not assert that proposed product features or external services are live.

## Repository layout

```text
.
├── apps/
│   ├── web/                 Next.js App Router application
│   ├── mobile-android/      integration contract and README only
│   └── mobile-ios/         integration contract and README only
├── packages/
│   ├── ai-engine/
│   ├── config/
│   ├── database/
│   ├── security/
│   ├── shared-kernel/
│   ├── testing/
│   └── ui/
├── domains/                 12 domain package boundaries
├── infrastructure/          Docker, CI/CD, deployment and observability documentation
├── docs/                    product, architecture, API, security and operations material
├── scripts/                 workspace and boundary validation scripts
├── .github/workflows/       GitHub Actions quality workflow
├── package.json             npm workspaces and root validation commands
├── package-lock.json        npm lockfile
├── README.md
└── LICENSE-DECISION.md      license decision remains open
```

The domain package directories are `agriculture`, `automotive-transport`, `education-training`,
`events-entertainment`, `fintech-financial-services`, `health`, `hospitality`, `real-estate`, `retail`, `service`,
`social-platform`, and `travel-leisure`. The Android and iOS folders explicitly describe themselves as contract-only;
neither contains a native application or build.

## Technology and package management

- Package manager: npm workspaces (`apps/*`, `packages/*`, `domains/*`), with `package-lock.json`.
- Required runtime: Node.js `>=20`; observed tools were Node.js `v26.13.1` and npm `11.20.0`.
- Web application: Next.js `16.5.1`, React/React DOM `19.3.1`, TypeScript `7.0.2`.
- Persistence: PostgreSQL via Prisma `7.10.1` in `packages/database`; the schema and migrations are present.
- TypeScript configuration is shared from `tsconfig.base.json`; the web app has its own `tsconfig.json`.
- Tests use Node's built-in test runner in package-level `test` directories. The root `npm test`, `npm run lint`,
  `npm run typecheck`, and `npm run build` scripts currently execute workspace/configuration/boundary validators;
  they do not themselves invoke all package tests or the Next.js production build. The web package exposes its own
  `typecheck`, `lint`, and `build` scripts.

## Deployment and runtime configuration

- `.github/workflows/ci.yml` defines a GitHub Actions workflow on pushes and pull requests. It installs with `npm ci`,
  runs `npm audit --omit=dev`, then root lint/typecheck/test/build scripts.
- `infrastructure/` contains README files for Docker, CI/CD, deployment, and observability, plus
  `infrastructure/deployment/environment.example`. These describe ownership and secret-handling expectations; they
  are not executable deployment manifests.
- No Dockerfile, Compose file, Kubernetes manifest, cloud IaC template, or configured deployment target was found in
  the inspected root/infrastructure tree.
- `.env.example` contains placeholders, not credentials. `DATABASE_URL` and `AUTH_SECRET` were not configured in
  the inspected process environment. The database client requires `DATABASE_URL`; no live database connection was
  established during this inventory.

## Product and architecture documentation

The primary working documentation is under `docs/bidhaalink/`: its README defines the document order; the folder
contains the platform definition and amendments, repository architecture, Shared Kernel, Trust/Safety/Privacy,
Social Feed, sector specifications, implementation progress, and generated prompt packs. The supplied
`BidhaaLink_Complete_Master_System_Document_Nov_2026.pdf` and
`BidhaaLink_Betting_Gaming_Module_Specification.pdf` are retained at the repository root as source documents.

Additional documentation exists under:

- `docs/architecture/` — cross-category ownership and integration contracts.
- `docs/api/` — API contract template.
- `docs/security/` — access review, audit retention, incident response, and threat model.
- `docs/operations/` — setup, deployment, migration, backup/recovery, rollback, and incident runbooks.
- `docs/decisions/` — ADR template and decision index.

The repository includes web pages and API routes, shared-kernel source/tests, database models/migrations, and domain
package boundaries. Their presence does not establish that production data, authorization, integrations, or launch
readiness are complete.

## Vision, README, architecture, and conflicts

- `docs/bidhaalink/001-platform-definition.md` is the current working platform vision and future-state description;
  `001-platform-amendments.md` records later decisions. The supplied master PDF is stated to be the source of record.
- A standalone root `SYSTEM_DEFINITION.md` is absent. `docs/SYSTEM_DEFINITION.md` is also absent.
- `docs/bidhaalink/README.md` gives the intended sequence: platform definition, repository architecture, Shared Kernel,
  Trust/Safety/Privacy, Social Feed, domains, and final review.
- `docs/bidhaalink/001-repository-architecture.md` describes an empty greenfield starting point. That is historical
  setup context, not a description of the current non-empty repository.
- The root `README.md` still labels repository bootstrap as in progress and Shared Kernel/Social Feed as not started.
  Those status lines conflict with the current source tree and later entries in `docs/bidhaalink/implementation-progress.md`;
  treat them as stale until reconciled.
- `docs/bidhaalink/prompts/001-platform-completeness-review/review-only/source-prompt-000-system-bible.md` is
  explicitly marked review-only and not to be executed as-is. It asks for a competing system-definition file and contains
  legacy stack, pricing, and security proposals. Current documents treat proposed prices as unapproved and identify that
  legacy prompt as conflicting; do not promote its proposals to approved requirements.
- The platform definition, repository architecture, prompt packs, root README, implementation-progress record, and PDFs
  serve different purposes and can differ in status or assumptions. Resolve conflicts against the ordered current
  specifications and explicit architecture/product decisions rather than copying legacy text into a new source of truth.

## Decisions, gaps, and preservation notes

- `LICENSE-DECISION.md` says no license has been selected; no license grant should be inferred.
- Mobile platforms, cloud deployment, Docker images, live provider credentials, and production database configuration
  are not established by the inspected contracts or infrastructure documentation.
- Preserve the npm workspace boundaries, domain/shared-kernel ownership separation, Prisma schema/migrations,
  package-level tests, explicit unconfigured-provider states, and existing security/privacy boundaries.
- Do not commit credentials, claim fixture data as authoritative, enable regulated capabilities without approval, or
  treat proposed pricing/provider choices as confirmed.

## Repository state and validation limits

- `docs/000/REPOSITORY_BASELINE.md` did not exist before this prompt; this file is the requested baseline.
- Both expected standalone system-definition paths above were checked and were absent.
- The repository has a `.git` directory but no commit on the current `master` branch. At inventory time, `git status
  --short` reported the repository's existing top-level content as untracked. Consequently `git diff --name-only` was
  empty and cannot prove that the pre-existing worktree contains documentation changes only. This is a repository-state
  limitation, not evidence that the whole tree is unchanged.
- This prompt makes no product-code or behavior changes. Further prompt work should preserve the existing files and use
  the ordered document list in `docs/bidhaalink/README.md`.

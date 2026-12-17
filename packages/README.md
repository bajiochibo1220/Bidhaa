# Shared packages

Cross-domain reusable code belongs here. Packages must not import app or sector-domain implementations.

## Package boundaries

- `shared-kernel` — reserved cross-platform identity and contract package; implementation starts in a later prompt.
- `security` — reserved cross-domain security package.
- `ui` — reserved cross-domain UI primitives package.
- `ai-engine` — reserved cross-domain AI package; provider integrations are not enabled here.
- `config` — reserved cross-domain configuration package.
- `testing` — reserved shared test utility package.

## Dependency direction

`apps/*` and `domains/*` may consume packages through their documented public `src/index.ts` exports. Packages may depend on other shared packages, but package dependencies must not target app or sector-domain modules. The root package-boundary validator checks manifests and source imports.

Every package in this directory has an explicit `package.json` name and export entry. There are no live provider integrations or secrets in package boundaries.

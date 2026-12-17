# Secrets and environments

## Environment templates

`.env.example` contains placeholder-only values. Secret-like variables remain empty and are supplied by an approved external secrets provider at runtime.

## Secret scanning

Before every merge and release:

- Reject committed values for names containing `SECRET`, `TOKEN`, `PASSWORD`, `PRIVATE_KEY`, or `API_KEY`.
- Reject real database URLs containing credentials.
- Reject provider credential shapes even when variable names are not secret-like.
- Validate environment assignments with `scripts/validate-config.mjs`.

## Deployment configuration

Deployment manifests reference secret names, never secret values. Production and preview environments use explicit secret-store configuration, least-privilege access, and auditable rotation.

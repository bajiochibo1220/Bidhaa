# Local setup runbook

## Purpose

Prepare a local BidhaaLink workspace without live provider credentials.

## Procedure

1. Use Node.js 20 or newer.
2. Copy `.env.example` to a local ignored `.env` file when local variables are needed.
3. Leave secret-bearing values empty unless supplied by an approved local secrets workflow.
4. Run `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run test`, and `npm.cmd run build`.

## Stop conditions

Do not start the application or claim integration readiness if validation fails or required secrets are unavailable.

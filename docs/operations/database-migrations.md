# Database migration runbook

## Purpose

Coordinate schema changes without applying unreviewed migrations.

## Procedure

1. Review the migration and its rollback implications.
2. Confirm `DATABASE_URL` points only to the intended approved environment.
3. Take or verify a backup for non-development environments.
4. Apply migrations through the repository's migration tooling in a controlled release.
5. Run focused startup, schema, and data-integrity checks.

## Stop conditions

Stop on unexpected environment names, missing backup evidence, or migration validation failure.

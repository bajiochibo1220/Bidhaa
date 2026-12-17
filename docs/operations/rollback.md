# Rollback runbook

## Purpose

Return an environment to the last approved state without hiding the cause of rollback.

## Procedure

1. Declare the rollback trigger and affected revision.
2. Confirm whether application, infrastructure, and database rollback steps are compatible.
3. Restore the previous approved artifact or configuration.
4. Roll back reversible migrations only with data-loss review.
5. Run health and integrity checks and document remaining risk.

## Stop conditions

Do not proceed if rollback could destroy data or if target configuration cannot be verified.

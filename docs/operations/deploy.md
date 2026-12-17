# Deploy runbook

## Purpose

Define a controlled release sequence for an approved environment.

## Procedure

1. Confirm source revision, quality gates, release approver, and target environment.
2. Supply secrets only from the approved secret store; never embed secret values.
3. Apply infrastructure changes and migrations in the approved order.
4. Deploy the reviewed artifact.
5. Run startup and smoke checks appropriate to the environment.

## Stop conditions

Stop on approval gaps, secret exposure, failed quality gates, or unexpected configuration drift.

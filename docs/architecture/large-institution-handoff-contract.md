# Large-institution handoff contract

This boundary defines visibility-only handoffs for large institutions such as banks, hospitals, and universities.

## Required behavior

- Handoffs expose only authorized public or profile information.
- Internal bank, hospital, or university records are never migrated or replicated.
- Destination services receive explicit handoff intent and continue under their own authorization controls.
- No live integration, success simulation, or regulated workflow is implemented here.

## Exclusions

No internal data model, credentials, integration adapter, import/export process, or migration job is included.

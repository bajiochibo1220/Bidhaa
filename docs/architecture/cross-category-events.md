# Cross-category event conventions

Cross-category communication names events using a stable namespace and semantic version:

`<domain-id>.<event-name>.v<major>`

## Conventions

- Domain IDs must match the canonical domain registry ID.
- Major versions change for breaking payload contracts.
- Minor and patch versions are not encoded in the event name.
- Every envelope must include an event name, major version, and schema identifier.
- Schema validation is required before domain handling; unrecognized or incompatible payloads are rejected.

No event bus, message broker, runtime validator, Shared Kernel implementation, or cross-domain workflow is included.

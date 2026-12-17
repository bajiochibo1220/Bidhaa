# Small-business operations contract

This boundary defines opt-in operation contracts without requiring every domain to adopt them.

## Optional surfaces

- Products: catalog and inventory layout only.
- Bookings: scheduling intent layout only.
- Customer relations: consent and communication boundary only.
- Payments: external-regulated handoff boundary only.

## Coupling rules

A domain opts in explicitly. Shared-domain imports must remain directional and must not create a global operational dependency. No data model, workflow, API, persistence, customer CRM behavior, or payment integration is implemented here.

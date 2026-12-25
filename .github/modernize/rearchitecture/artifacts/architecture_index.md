# Architecture Index

## Implementation Guide

This index is not the full contract. Do not implement from this file alone; follow the artifact paths below.

### Global artifacts
- `project-structure.md` — system modules, domains, entry points, and project type.
- `tech-stack.md` — existing framework, runtime, database, and provider facts.
- `data-model.md` — existing Prisma entity inventory and key relationships.
- `unit_graph.yaml` — unit boundaries, source anchors, signatures, dependencies, dynamic entry points, and shared refs.
- `migration_boundary.yaml` — implementation scope. This analysis has no rewrite scope.
- `shared_modules.yaml` — shared code rows; filter by `used_by_units`.
- `cross_unit_state.yaml` — implicit state flows; filter where `writer.unit` or `reader.unit` matches.
- `wire_contracts.yaml` — outward REST contracts; filter where `unit` matches.
- `seams.yaml` — inferred provider seam; filter where `cut_between` includes the unit.

### Unit: app-navigation
- external trigger: global layout and shell
- must read: `units/app-navigation/behavior.yaml`, `units/app-navigation/bindings.yaml`, `units/app-navigation/unit_decomposition.yaml`
- relevant globals: wire global rows and cross-unit state for session and assistant event.
- before DONE: list artifacts read, preserve the global navigation/session behavior, and report verification evidence.

### Unit: social-feed
- external trigger: GET / and Social APIs
- must read: `units/social-feed/behavior.yaml`, `units/social-feed/bindings.yaml`, `units/social-feed/unit_decomposition.yaml`
- relevant globals: Social feed wire contract; `social-domain` shared module; session and reaction flows.
- before DONE: preserve cursor, demo-record filtering, guest and reaction behavior, and report tests/build/browser evidence.

### Unit: auth-accounts
- external trigger: authentication and account API routes
- must read: `units/auth-accounts/behavior.yaml`, `units/auth-accounts/bindings.yaml`, `units/auth-accounts/unit_decomposition.yaml`
- relevant globals: login wire contract; `security-session` shared module; session state flow.
- before DONE: verify generic login errors, TOTP separation, no public super-admin creation, and test evidence.

### Unit: business-discovery
- external trigger: /businesses routes and category APIs
- must read: `units/business-discovery/behavior.yaml`, `units/business-discovery/bindings.yaml`, `units/business-discovery/unit_decomposition.yaml`
- relevant globals: `category-registry` shared module.
- before DONE: verify 20 category sections, Health ordering, loading/empty/error states, and no horizontal overflow.

### Unit: business-profile
- external trigger: /businesses/[category]/[businessId]
- must read: `units/business-profile/behavior.yaml`, `units/business-profile/bindings.yaml`, `units/business-profile/unit_decomposition.yaml`
- relevant globals: business profile wire contract rows tied to the unit.
- before DONE: verify category-configured sections and responsive profile layout.

### Unit: health-public
- external trigger: /health pages and public Health APIs
- must read: `units/health-public/behavior.yaml`, `units/health-public/bindings.yaml`, `units/health-public/unit_decomposition.yaml`
- relevant globals: Health facilities contract; `health-domain` shared module; consent and encryption constraints.
- before DONE: verify verified/non-demo filtering and minimum-data appointment behavior.

### Unit: health-admin
- external trigger: /health/admin and /api/health/admin/*
- must read: `units/health-admin/behavior.yaml`, `units/health-admin/bindings.yaml`, `units/health-admin/unit_decomposition.yaml`
- relevant globals: Health staff scope flow and audit/shared modules.
- before DONE: verify facility isolation, permission checks, audit entries, and encrypted personal data handling.

### Unit: directory-search
- external trigger: /api/directory and /api/search
- must read: `units/directory-search/behavior.yaml`, `units/directory-search/bindings.yaml`, `units/directory-search/unit_decomposition.yaml`
- relevant globals: directory/search wire rows and category-registry shared module.
- before DONE: verify typed results and unavailable/error states.

### Unit: ai-assistant
- external trigger: /api/ai/chat and assistant UI
- must read: `units/ai-assistant/behavior.yaml`, `units/ai-assistant/bindings.yaml`, `units/ai-assistant/unit_decomposition.yaml`
- relevant globals: AI provider seam; assistant event cross-unit state.
- before DONE: verify explicit unconfigured/provider-failure behavior and no fabricated success.

### Unit: registry-admin
- external trigger: /api/registry/* and /api/admin/categories
- must read: `units/registry-admin/behavior.yaml`, `units/registry-admin/bindings.yaml`, `units/registry-admin/unit_decomposition.yaml`
- relevant globals: category registry contract and `category-registry` shared module.
- before DONE: verify complete registry fallback and audited category changes.

### Unit: super-admin
- external trigger: /admin and /api/admin/*
- must read: `units/super-admin/behavior.yaml`, `units/super-admin/bindings.yaml`, `units/super-admin/unit_decomposition.yaml`
- relevant globals: admin auth contract and security/audit shared modules.
- before DONE: verify TOTP login, server-only seed, moderation persistence, and audit evidence.

### Unit: governance-audit
- external trigger: audit, governance, and privacy surfaces
- must read: `units/governance-audit/behavior.yaml`, `units/governance-audit/bindings.yaml`, `units/governance-audit/unit_decomposition.yaml`
- relevant globals: audit wire and `audit-runtime` shared module.
- before DONE: verify subject scope, staff access auditing, and explicit provider-unavailable states.

### Unit: inbox-jobs-notifications
- external trigger: /inbox, /jobs, /notifications
- must read: `units/inbox-jobs-notifications/behavior.yaml`, `units/inbox-jobs-notifications/bindings.yaml`, `units/inbox-jobs-notifications/unit_decomposition.yaml`
- relevant globals: session flow and app navigation contract.
- before DONE: verify guest-safe states and account-scoped loading/empty/error behavior.

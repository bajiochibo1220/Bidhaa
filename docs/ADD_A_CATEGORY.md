# Add a business category

1. Add one record to `packages/shared-kernel/src/business-category-config/index.ts`. Define a unique icon key, subtypes, ownership options, registration fields, required documents, approval policy, commerce mode, public profile sections and dashboard modules.
2. Add the database migration/seed mapping when the record requires new persisted fields. Keep category records marked as demo where they are fixtures.
3. Use the registry in registration, directory filters, public profile and dashboard code. Do not add a category-specific route when the config can drive the shared workflow.
4. Add tests for config completeness, validation, approval and permissions. Verify inaccessible modules fail closed.
5. Check responsive public and admin screens, loading/empty/error states, keyboard access, and prices/content against the category's data rules.

Health is the first complete-shape example. Other categories must not copy Health's sensitive appointment fields or workflows unless their own data policy requires them.

The currently implemented registry is a shared foundation. New categories are not launch-ready until their actual business workflow, dashboard, data rules, operational integrations and browser evidence are verified.

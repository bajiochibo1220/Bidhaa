# Testing package boundary

Shared test utilities for fixtures, factories, mocks, and integration helpers.

- `src/fixtures/index.ts` marks all fixture values with `TEST_ONLY`.
- `src/factories/index.ts` creates typed factories with overrides.
- `src/mocks/index.ts` provides deferred promise controls.
- `src/integration/index.ts` rejects use outside `NODE_ENV=test`.
- `src/index.ts` exports the public testing boundaries.

The package must remain independent of apps and domain implementations.

## Validation

```sh
npm.cmd --workspace @bidhaalink/testing test
npm.cmd lint
npm.cmd typecheck
npm.cmd test
npm.cmd build
```

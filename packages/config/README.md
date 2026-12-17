# Config package boundary

Provides typed server environment access and false-by-default feature flags.

- `src/environment/index.ts` exposes typed server environment values and rejects client-code access.
- `src/feature-flags/index.ts` reads feature flags only as explicit `true` values and disables both flags in client code.
- `src/category-admin-mapping.ts` remains a configuration boundary only.
- `src/index.ts` exports the public configuration API.

Secret-bearing environment values are never committed or exposed by package defaults.

## Validation

```sh
npm.cmd --workspace @bidhaalink/config test
npm.cmd lint
npm.cmd typecheck
npm.cmd test
npm.cmd build
```

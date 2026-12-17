# Applications

The `apps` workspace contains deployable user-facing products. Application code consumes shared packages and domain APIs; it must not own Shared Kernel or sector business rules.

| Application | Status | Build target | Ownership |
|---|---|---|---|
| `web` | Not implemented | Next.js web application | Web platform team |
| `mobile-android` | Contract boundary only | Android application | Mobile team |
| `mobile-ios` | Contract boundary only | iOS application | Mobile team |

## Dependency direction

- Applications may import shared packages and call versioned domain APIs.
- Applications must not import another application's private implementation.
- Mobile applications may share API contracts and UI specifications but remain separate build targets.
- Implementation occurs only in later bounded prompts.

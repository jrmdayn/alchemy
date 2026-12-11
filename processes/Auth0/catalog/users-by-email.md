# Auth0 catalog: Users by email

Management API tag `users-by-email`. Distilled: `@distilled.cloud/auth0` (GA). Cross-cutting decisions (ownership, singletons, safety, errors, bindings) are in [README.md](README.md).

End-user data: these operations act on users and their sessions, tokens and devices, which apps create at runtime. They are bindings; there is no resource (out of scope as a resource, see README).

## Resources

None. Every operation here is a binding or internal.

## Bindings

| Binding | Operation | Bound to | Scopes (any of) | Status |
| --- | --- | --- | --- | --- |
| `Auth0.GetUsersByEmail` | `getUsersByEmail` | tenant | read:users | missing |

## Event sources

None.

## Testability

yes (binding).

## Priority

P2, wave W6a.

## Operations

<!-- operations:start -->
| Operation | EA | Method and path | Scopes | Category | Target | Role or reason |
| --- | --- | --- | --- | --- | --- | --- |
| `getUsersByEmail` |  | `GET /users-by-email` | read:users | binding | GetUsersByEmail |  |
<!-- operations:end -->
